import { AuthContext, Client, Room, ServerError, updateLobby } from 'colyseus';
import { ReconnectToken } from '../models/ReconnectToken';
import { ArraySchema, Schema } from '@colyseus/schema';
import {
    PlayerState,
    RoomOptionState,
    RoomState,
    SpectateState,
} from '../models/RoomStata';
import { RoomJoinData, RoomMetedata, RoomOption } from '../core/types';
import { generateRoomId } from '../utils/GenerateRoomId';
import { ServerCode } from '../core/enums';
import { GameRoom as _GameRoom } from '../core/room/room';
import { Message } from '../core/message/message';
import { GamePlayer } from '../core/player/player';
import { ChatMessage } from '../core/room/room.types';
import { UserManager } from '../UserManager';
import { UserService } from '../db/services/UserService';
import { GeneralStatsService } from '../db/services/GeneralStateServices';
import { ReputationService } from '../db/services/ReputationService';
import { choosePracticeAction } from '../practice';
import { keleId, wars2019, warsId, warsKele } from '../wars2019';
import { diyId, diyOptions, prepareDiyDraft } from '../diy-room';
import { PackAction, readLayout, updateLayout } from '../extensions/diy/packs';

export class GameRoom extends Room<RoomState, RoomMetedata> {
    private userService = new UserService();
    private generalService = new GeneralStatsService();
    private reputationService = new ReputationService();
    private reconnectTokens: ReconnectToken[] = [];
    private jubaos: { [key: string]: string[] } = {};
    private pingbis: { [key: string]: string[] } = {};

    private timeout: NodeJS.Timeout;

    private robotid = 0;
    private readonly robots = new Set<string>();

    private chatMessages: any[] = [];
    private updatingPacks = false;

    async onCreate(options: RoomJoinData) {
        if (options.options?.settings?.datamode === warsId) {
            options.options = wars2019(options.options.name, options.options.password);
        } else if (options.options?.settings?.datamode === keleId) {
            options.options = warsKele(options.options.name, options.options.password);
        } else if (options.options?.settings?.datamode === diyId) {
            options.options = diyOptions(options.options.name, options.options.password);
        } else if (options.options?.generals?.some(id => id.startsWith('diy.'))) {
            throw new Error('自制武将仅在自制测试房启用');
        }
        this.roomId = generateRoomId();
        this.state = new RoomState();
        this.setSeatReservationTime(60);
        await this.setMetadata({
            options: options.options,
            playerCount: 0,
            spectaterCount: 0,
            state: 'wait',
        });
        updateLobby(this);
        await this.updateOptions(options.options);
        this.autoDispose = true;
        this.patchRate = 50;

        this.onMessage('ready', this.handleReady.bind(this));
        this.onMessage('start', this.handleStart.bind(this));
        this.onMessage('getMessage', this.getMessage.bind(this));
        this.onMessage('response', (client, message) => {
            if (this.state.game) {
                const request = this.state.game.requests.find(r => r.id === message?.id);
                if (!request || request.complete) return;
                const seat = this.state.players.values().find(p => p.client === client);
                if (seat && (request.player.controlId || request.player.playerId) === seat.playerId)
                    this.state.game.response(message);
            }
        });
        this.onMessage('response_luckcard', (client, message) => {
            if (this.state.game) {
                const player = this.state.players
                    .values()
                    .find((v) => v.client === client);
                if (player) {
                    const game_player = this.state.game.players.find(
                        (v) => v.playerId === player.playerId
                    );
                    if (game_player) {
                        this.state.game.response_luckycard(
                            game_player,
                            message.exec
                        );
                    }
                }
            }
        });
        this.onMessage('tick', this.handleTick.bind(this));
        this.onMessage('chat', this.chat.bind(this));
        this.onMessage('prechoose', this.prechoose.bind(this));
        this.onMessage('addai', this.addai.bind(this));
        this.onMessage('kele_packs', this.changePacks.bind(this));
        this.onMessage('game_surrender', this.surrender.bind(this));
        this.onMessage('game_tuoguan', this.tuoguan.bind(this));
        this.onMessage('skill_preshow', this.preshow.bind(this));
        this.onMessage('skip_wuxie', this.skip_wuxie.bind(this));
        this.onMessage('jubao', this.jubao.bind(this));
        this.onMessage('pingbi', this.pingbi.bind(this));
        this.onMessage('join_game', (client, message) => {
            this.joinGame(client, message);
        });
        this.onMessage('join_spectate', (client, message) => {
            this.joinSpectate(client, message);
        });
        this.onMessage('change_seat', (client, message) => {
            this.joinGame(client, message);
        });
        // console.log(`[RoomCreated] RoomId=${this.roomId}`);
    }

    async onAuth(client: Client, options: RoomJoinData, context: AuthContext) {
        const { username, token, needData } = options;
        const user = UserManager.inst.onlinePlayers[username];
        if (!user) {
            throw new ServerError(ServerCode.AuthError);
        }
        if (user.token !== token) {
            throw new ServerError(ServerCode.AuthError);
        }
        if (user.rooms[this.roomId] && user.rooms[this.roomId].reconnectToken) {
            const rtoken = this.reconnectTokens.find(
                (v) =>
                    v.token === user.rooms[this.roomId].reconnectToken &&
                    v.username === user.userdata.username
            );
            if (rtoken) {
                return true;
            }
            return false;
        }
        const roomoptions = this.metadata.options;
        if (!roomoptions) return options.create;
        //测试房禁止没有测试资格的人进入
        if (roomoptions.settings.test && !user.userdata.privileges.betaTester) {
            throw new ServerError(ServerCode.NotTester);
        }
        //密码错误(管理员可进)
        if (
            roomoptions.password &&
            options.password !== roomoptions.password &&
            !user.userdata.privileges.admin
        ) {
            throw new ServerError(ServerCode.PasswordError);
        }
        //禁止旁观(管理员可进)
        if (
            options.spectate &&
            roomoptions.settings.prohibitSpectate &&
            !user.userdata.privileges.admin
        ) {
            throw new ServerError(ServerCode.ProhibitStand);
        }
        const player = this.state.players
            .values()
            .find((v) => v.username === username);
        const spectate = this.state.spectates
            .values()
            .find((v) => v.username === username);
        //已经在房间里
        if (player || spectate) {
            throw new ServerError(ServerCode.AlreadyJoined);
        }
        //旁观直接进
        if (options.spectate) {
            return true;
        }
        //禁止游戏状态
        if (user.userdata.status.isGameBanned) {
            if (
                !user.userdata.status.gameBanExpires ||
                user.userdata.status.gameBanExpires > new Date()
            ) {
                throw new ServerError(ServerCode.AccountIsBanGame);
            } else {
                await this.userService.unBanGame(username);
            }
        }
        //非等待
        if (this.metadata.state !== 'wait') {
            if (
                this.state.game &&
                this.state.game.players.find((v) => v.username === username)
            ) {
                //房间内有同名玩家
            } else {
                throw new ServerError(ServerCode.RoomIsStarted);
            }
        }
        //玩家人数达到上限
        if (this.state.players.size >= roomoptions.playerCountMax) {
            throw new ServerError(ServerCode.PlayerCountMax);
        }
        return true;
    }

    async onJoin(client: Client, options?: RoomJoinData): Promise<any> {
        const { username, token, spectate, needData } = options;
        const user = UserManager.inst.onlinePlayers[username];
        const roomoptions = this.state.options;
        let playerId: string;
        if (!spectate) {
            const reconnectToken =
                user.rooms[this.roomId] &&
                user.rooms[this.roomId].reconnectToken;

            const rtoken = this.reconnectTokens.find(
                (v) =>
                    v.token === reconnectToken &&
                    v.username === user.userdata.username
            );
            if (reconnectToken) {
                if (this.state.game) {
                    const player = this.state.game.getPlayer(rtoken.playerId);
                    if (player) {
                        player.removeMark('__offline');
                        player.removeMark('__offline__escape');
                        if (needData) {
                            this.sendReconnectData(client, player.playerId);
                        }
                        playerId = rtoken.playerId;
                    }
                }
                lodash.remove(this.reconnectTokens, rtoken);
                if (user.rooms[this.roomId]) {
                    user.rooms[this.roomId].reconnectToken = null;
                }
            }

            if (!reconnectToken) {
                if (this.state.game) {
                    const player = this.state.game.players.find(
                        (v) => v.username === username
                    );
                    if (player) {
                        player.removeMark('__offline');
                        player.removeMark('__escape');
                        player.removeMark('__offline__escape');
                        this.sendReconnectData(client, player.playerId);
                        playerId = player.playerId;
                    }
                }
                lodash.remove(this.reconnectTokens, rtoken);
                if (user.rooms[this.roomId]) {
                    user.rooms[this.roomId].reconnectToken = null;
                }
            }
        }

        if (!user.rooms[this.roomId]) {
            UserManager.inst.joinRoom(username, this, client);
        }
        const datamode = this.metadata.options.settings.datamode as string;

        if (spectate) {
            const spectater = this.joinSpectate(client, { username, token });
            // console.log(
            //     `[SpectaterJoined] RoomId=${this.roomId} SessionId=${client.sessionId} User=${user.username}`
            // );
            this.sendReconnectData(client, spectater.spectateBy, true);
            await this.setMetadata({
                spectaterCount: this.state.spectates.size,
            });
            updateLobby(this);
            return;
        }

        const player = this.joinGame(client, {
            username,
            token,
            playerId: playerId ?? client.sessionId,
        });
        if (options.create || !this.state.players.values().find(v => v.isOwner)) {
            player.ready = true;
            player.isOwner = true;
        }
        await this.setMetadata({
            playerCount: this.state.players.size,
        });
        // console.log(
        //     `[PlayerJoined] RoomId=${this.roomId} SessionId=${client.sessionId} User=${user.username}`
        // );
        updateLobby(this);
    }

    async onLeave(client: Client, consented?: boolean): Promise<any> {
        let username: string;
        let reconnectToken: string;
        const spectater = this.state.spectates
            .values()
            .find((v) => v.client === client);
        if (spectater) {
            username = spectater.username;
            this.state.spectates.delete(spectater.key);
        } else {
            const player = this.state.players
                .values()
                .find((v) => v.client === client);
            if (player) {
                username = player.username;
                this.state.players.delete(player.key);
                if (this.state.game) {
                    const game_player = this.state.game.players.find(
                        (v) => v.playerId === player.playerId
                    );
                    if (consented) {
                        if (game_player) {
                            if (game_player.alive) {
                                game_player.setMark('__escape', true, {
                                    visible: true,
                                });
                                // 给玩家增加一个逃跑(游戏结束后增加)
                                //扣除玩家10点信誉分
                                await this.reputationService.deductReputationScore(
                                    game_player.username,
                                    10
                                );
                            } else {
                                game_player.setMark('__leave', true, {
                                    visible: true,
                                });
                            }
                            this.state.game.broadcast({ type: 'None' });
                        }
                    } else {
                        const token = this.generateReconnectToken(
                            player.playerId,
                            player.username
                        );
                        reconnectToken = token.token;
                        this.reconnectTokens.push(token);
                        if (game_player) {
                            game_player.setMark('__offline', true, {
                                visible: true,
                            });
                            if (game_player.alive) {
                                game_player.setMark('__offline__escape', true);
                            }
                            this.state.game.broadcast({ type: 'None' });
                        }
                    }
                }

                if (player.isOwner) {
                    const newOnwer = this.state.players
                        .values()
                        .find((v) => !!v.client);
                    if (newOnwer) {
                        newOnwer.isOwner = true;
                        newOnwer.ready = true;
                    }
                }
            }
        }
        if (username) {
            Object.keys(this.jubaos).forEach((key) => {
                const value = this.jubaos[key];
                lodash.remove(value, (v) => v == username);
            });
            Object.keys(this.pingbis).forEach((key) => {
                const value = this.pingbis[key];
                lodash.remove(value, (v) => v == username);
            });
        }
        UserManager.inst.leaveRoom(username, this.roomId, reconnectToken);
        if (this.state.players.size === 0) {
            this.disconnect();
            return;
        }
        await this.setMetadata({
            playerCount: this.state.players.size,
            spectaterCount: this.state.spectates.size,
        });
        updateLobby(this);
        // console.log(
        //     `[PlayerLeaved] RoomId=${this.roomId} SessionId=${client.sessionId}`
        // );
    }

    private generateReconnectToken(
        playerId: string,
        username: string
    ): ReconnectToken {
        const token = {
            token: Math.random().toString(36).substring(2, 15),
            roomId: this.roomId,
            playerId,
            username,
            createdAt: Date.now(),
            expiresAt: null,
        };
        return token;
    }

    private async chat(client: Client, message: string) {
        let msg: ChatMessage;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (player) {
            //禁止发言
            const user = UserManager.inst.onlinePlayers[player.username];
            if (user.userdata.status.isMuted) {
                if (
                    !user.userdata.status.muteExpires ||
                    user.userdata.status.muteExpires > new Date()
                ) {
                    return;
                } else {
                    this.userService.unBanMuted(player.username);
                }
            }
            msg = {
                username: player.username,
                message,
                spectate: false,
            } as any;
        }
        const spectater = this.state.spectates
            .values()
            .find((v) => v.client === client);
        if (spectater) {
            //禁止发言
            const user = UserManager.inst.onlinePlayers[spectater.username];
            if (user.userdata.status.isMuted) {
                if (
                    !user.userdata.status.muteExpires ||
                    user.userdata.status.muteExpires > new Date()
                ) {
                    return;
                } else {
                    this.userService.unBanMuted(spectater.username);
                }
            }
            msg = {
                username: spectater.username,
                message,
                spectate: true,
            } as any;
        }
        msg.date = Date.now();
        this.chatMessages.push(msg);

        if (msg) this.broadcast('chat', msg);
    }

    private async changePacks(client: Client, action: PackAction) {
        if (this.metadata.state !== 'wait' || this.state.game || this.updatingPacks) return;
        if (!this.state.players.values().find(p => p.client === client && p.isOwner)) return;
        const room = this.metadata.options;
        if (room.settings.datamode !== keleId) return;
        const current = readLayout(room.settings.keleLayout);
        const next = current && updateLayout(current, action);
        if (!next || JSON.stringify(next) === room.settings.keleLayout) return;
        this.updatingPacks = true;
        try {
            await this.updateOptions(warsKele(room.name, room.password, next));
        } finally {
            this.updatingPacks = false;
        }
    }

    private prechoose(client: Client, message: any) {
        const { token, generals } = message;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (player) {
            player.prechooses = generals;
        }
    }

    private joinSpectate(
        client: Client,
        message: {
            username: string;
            token: string;
        }
    ) {
        const user = UserManager.inst.onlinePlayers[message.username];
        if (!user) return;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (player) {
            this.state.players.delete(player.key);
            if (player.isOwner) {
                const newOnwer = this.state.players.values().find((v) => !!v.client);
                if (newOnwer) {
                    newOnwer.isOwner = true;
                    newOnwer.ready = true;
                } else {
                    this.disconnect();
                }
            }
        }
        const datamode = this.metadata.options.settings.datamode as string;
        const spectater = new SpectateState();
        const token = message.token;
        spectater.token = token;
        spectater.client = client;
        spectater.playerId = client.sessionId;
        spectater.key = spectater.playerId;
        spectater.username = user.userdata.username;
        spectater.avatar = user.userdata.profile.avatar;
        const data = user.userdata.statsByMode?.[datamode] ?? {
            matches: 0,
            wins: 0,
            escapes: 0,
            score: 0,
        };
        if (data) {
            spectater.total = data.matches;
            spectater.win = data.wins;
            spectater.escape = data.escapes;
            spectater.score = data.score ?? 0;
        }
        spectater.spectateBy = this.state.players
            .values()
            .find((v) => !!v)?.playerId;
        this.state.spectates.set(spectater.key, spectater);
        return spectater;
    }

    private joinGame(
        client: Client,
        message: {
            username: string;
            seat?: string;
            token: string;
            playerId?: string;
        }
    ) {
        if (this.state.players.size >= this.state.options.playerCountMax)
            return;
        const user = UserManager.inst.onlinePlayers[message.username];
        if (!user) return;
        const spectater = this.state.spectates
            .values()
            .find((v) => v.client === client);
        if (spectater) {
            this.state.spectates.delete(spectater.key);
        }
        const seat = message.seat;
        const oldplayer = this.state.players
            .values()
            .find((v) => v.client === client);
        if (oldplayer) {
            // console.log(seat);
            if (this.state.players.values().find((v) => v.seattag === seat)) {
                return;
            }
            this.state.players.delete(oldplayer.key);
        }
        const player = new PlayerState();
        const datamode = this.metadata.options.settings.datamode as string;
        const tags =
            (this.metadata.options.settings.seattag as string)?.split(',') ??
            Array.from(
                { length: this.state.options.playerCountMax },
                (_, index) => (index + 1).toString()
            );
        if (
            seat &&
            tags.includes(seat) &&
            !this.state.players.values().find((v) => v.seattag === seat)
        ) {
            player.seattag = seat;
        } else {
            player.seattag = tags.find(
                (v) => !this.state.players.values().find((p) => p.seattag === v)
            );
        }
        const token = message.token;
        player.token = token;
        player.client = client;
        player.playerId = message.playerId ?? client.sessionId;
        player.key = player.playerId;
        player.username = user.userdata.username;
        player.avatar = user.userdata.profile.avatar;
        const data = user.userdata.statsByMode?.[datamode] ?? {
            matches: 0,
            wins: 0,
            escapes: 0,
            score: 0,
        };
        if (data) {
            player.total = data.matches;
            player.win = data.wins;
            player.escape = data.escapes;
            player.score = data.score ?? 0;
        }
        if (oldplayer && oldplayer.isOwner) {
            player.isOwner = true;
            player.ready = true;
        }
        this.state.players.set(player.key, player);
        return player;
    }

    private addai(client: Client, message: any) {
        if (this.metadata.state !== 'wait') return;
        if (!this.state.players.values().find(p => p.client === client && p.isOwner)) return;
        if (this.state.players.size < this.state.options.playerCountMax) {
            const player = new PlayerState();
            const tags =
                (this.metadata.options.settings.seattag as string)?.split(
                    ','
                ) ??
                Array.from(
                    { length: this.state.options.playerCountMax },
                    (_, index) => (index + 1).toString()
                );
            player.seattag = tags.find(
                (v) => !this.state.players.values().find((p) => p.seattag === v)
            );
            player.token = `robot${this.robotid++}`;
            player.playerId = player.token;
            this.robots.add(player.playerId);
            player.username = player.token;
            player.avatar = 'http://res.resgs.com/generals/shibingn/image.png';
            player.total = 0;
            player.score = 0;
            player.win = 0;
            player.escape = 0;
            player.ready = true;
            player.isOwner = false;
            this.state.players.set(player.playerId, player);
            this.setMetadata({
                playerCount: this.state.players.size,
            }).then(() => {
                updateLobby(this);
            });
            // console.log(
            //     `[PlayerJoined] RoomId=${this.roomId} SessionId=${client.sessionId} User=${user.username}`
            // );
        }
    }

    private surrender(client: Client, message: any) {
        if (this.metadata.state !== 'game') return;
        const _player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (!_player) return;
        const playerId = _player.playerId;
        if (this.state.game) {
            const room = this.state.game;
            const player = room.getPlayer(playerId);
            room.handleSurrender(player);
        }
    }

    private async jubao(client: Client, message: any) {
        const { username } = message;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        const spectater = this.state.spectates
            .values()
            .find((v) => v.client === client);
        if (player || spectater) {
            if (!this.jubaos[username]) {
                this.jubaos[username] = [];
            }
            const owner = player?.username ?? spectater.username;
            if (owner && owner !== username) {
                this.jubaos[username].push(owner);
                const count = this.jubaos[username].length;
                const max = this.clients.length / 2 + 1;
                if (count >= max) {
                    this.broadcast('jubao_response', { username });
                    this.jubaos[username].length = 0;
                    await this.reputationService.deductReputationScore(
                        username,
                        3
                    );
                }
            }
        }
    }

    private async pingbi(client: Client, message: any) {
        const { username } = message;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        const spectater = this.state.spectates
            .values()
            .find((v) => v.client === client);
        if (player || spectater) {
            if (!this.pingbis[username]) {
                this.pingbis[username] = [];
            }
            const owner = player?.username ?? spectater.username;
            if (owner && owner !== username) {
                this.pingbis[username].push(owner);
                const count = this.pingbis[username].length;
                const max = this.clients.length / 2 + 1;
                if (count >= max) {
                    this.broadcast('pingbi_response', { username });
                    this.pingbis[username].length = 0;
                    await this.reputationService.deductReputationScore(
                        username,
                        6
                    );
                }
            }
        }
    }

    private tuoguan(client: Client, message: any) {
        if (this.metadata.state !== 'game') return;
        const _player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (!_player) return;
        const playerId = _player.playerId;
        if (this.state.game) {
            const room = this.state.game;
            const player = room.getPlayer(playerId);
            if (player) {
                if (message.toState) {
                    player.setMark('__trustship', true, { visible: true });
                } else {
                    player.removeMark('__trustship');
                }
                this.state.game.broadcast({ type: 'None' });
            }
        }
    }

    private preshow(client: Client, message: any) {
        if (this.metadata.state !== 'game') return;
        const _player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (!_player) return;
        if (!this.state.game) return;
        const skill = this.state.game.skills.find(
            (v) => v.id === message.skillId
        );
        if (skill) {
            skill.preshow = message.value;
        }
    }

    private skip_wuxie(client: Client, message: any) {
        if (this.metadata.state !== 'game') return;
        const _player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (!_player) return;
        const playerId = _player.playerId;
        if (this.state.game) {
            const room = this.state.game;
            const player = room.getPlayer(playerId);
            if (player) {
                player.skipWuxie = true;
            }
        }
    }

    private handleReady(client: Client, message: any) {
        if (this.metadata.state === 'game') return;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (player && !player.isOwner) {
            player.ready = !player.ready;
            // console.log(
            //     `[PlayerReady] RoomId=${this.roomId} SessionId=${client.sessionId} State=${player.ready}`
            // );
            if (
                [...this.state.players.values()].every((v) =>
                    v.isOwner ? true : v.ready
                )
            ) {
                this.timeout = setTimeout(() => {
                    this.broadcast('owner_timeout', {});
                    this.timeout = setTimeout(() => {
                        if (!this.state.game) {
                            const c = this.state.players
                                .values()
                                .find((v) => v.isOwner);
                            if (c) c.client.leave(3001, 'timeout');
                        }
                        if (this.timeout) clearTimeout(this.timeout);
                    }, 10000);
                }, 5000);
            } else {
                if (this.timeout) clearTimeout(this.timeout);
            }
        }
    }

    private handleStart(client: Client, message: any) {
        if (this.metadata.state !== 'wait' || this.updatingPacks) return;
        const player = this.state.players
            .values()
            .find((v) => v.client === client);
        if (player && player.isOwner) {
            const p = [...this.state.players.values()].filter(
                (v) => !v.isOwner
            );
            if (p.length && p.every((v) => v.ready)) {
                if (this.timeout) clearTimeout(this.timeout);
                this.state.spectates.forEach((v) => {
                    v.spectateBy = this.state.players
                        .values()
                        .find((v) => !!v)?.playerId;
                });
                this.setMetadata({
                    state: 'game',
                }).then(() => {
                    updateLobby(this);
                    this.jubaos = {};
                    this.pingbis = {};
                    this.state.game = new _GameRoom(
                        this.roomId,
                        this.metadata.options,
                        this.broadcastMethod.bind(this),
                        this.handleGameOver.bind(this),
                        this.sendMessage.bind(this)
                    );
                    if (this.robots.size && ['wars', 'doudizhu'].includes(this.metadata.options.mode)) {
                        this.state.game.practice = {
                            seats: new Set(this.robots),
                            choose: choosePracticeAction,
                        };
                    }
                    this.broadcast('confirm_start', {});
                    setTimeout(() => {
                        this.state.game.initStart([
                            ...this.state.players.values(),
                        ]);
                        prepareDiyDraft(this.state.game, player.playerId);
                        this.state.game.startGame([
                            ...this.state.spectates.values(),
                        ]);
                    }, 1000);
                    // console.log(
                    //     `[PlayerStarted] RoomId=${this.roomId} SessionId=${client.sessionId} `
                    // );
                });
            }
        }
    }

    public handleTick(client: Client, message: any) {
        if (this.metadata.state !== 'wait') return;
        const handler = this.state.players
            .values()
            .find((v) => v.client === client);
        if (handler && handler.isOwner) {
            const player = this.state.players
                .values()
                .find((v) => v.playerId === message.player);
            if (player && player !== handler) {
                if (player.playerId.includes('robot')) {
                    this.robots.delete(player.playerId);
                    this.state.players.delete(player.playerId);
                } else {
                    player.client.leave(3001, 'owner handle');
                }
            }
        }
    }

    private broadcastMethod(message: Message[]) {
        //排除已离线的玩家
        const except = [];
        this.state.game.players.forEach((v) => {
            if (v.hasMark('__offline')) {
                except.push(
                    this.state.players
                        .values()
                        .find((c) => c.playerId === v.playerId)
                );
            }
        });
        this.broadcast('game_message', message, { except });
    }

    private sendMessage(players: GamePlayer[], type: string, data: any) {
        players.forEach((v) => {
            const to = this.state.players
                .values()
                .find((seat) => seat.playerId === v.playerId);
            if (to && to.client) {
                to.client.send(type, data);
            }
        });
    }

    private async handleGameOver(wins: GamePlayer[], reason: string) {
        const game = this.state.game;
        if (reason !== 'disponse') {
            //记录玩家数据
            const datamode = this.metadata.options.settings.datamode as string;
            this.userService.recordGameResult({
                mode: datamode,
                players: game.players
                    .map((v) => {
                        let score =
                            datamode === 'role_rank'
                                ? v.mvp_score.role_rank_score ?? 0
                                : 0;
                        //房间本地更新数据
                        const isWin = wins.includes(v);
                        const escaped =
                            v.hasMark('__escape') ||
                            v.hasMark('__offline__escape');
                        const state = this.state.players
                            .values()
                            .find((s) => s.playerId === v.playerId);
                        if (state) {
                            state.total++;
                            state.win += isWin ? 1 : 0;
                            state.escape += escaped ? 1 : 0;
                            state.score += score;
                        }

                        //内存数据更新
                        const user = UserManager.inst.onlinePlayers[v.username];
                        if (user && user.userdata) {
                            const userdata = user.userdata.statsByMode?.[
                                datamode
                            ] ?? {
                                matches: 0,
                                wins: 0,
                                escapes: 0,
                                score: 0,
                            };
                            userdata.matches++;
                            userdata.wins += isWin ? 1 : 0;
                            userdata.escapes += escaped ? 1 : 0;
                            userdata.score += score;
                            if (!user.userdata.statsByMode) {
                                user.userdata.statsByMode = {};
                            }
                            user.userdata.statsByMode[datamode] = userdata;
                        } else {
                            return;
                        }
                        return {
                            username: v.username,
                            score,
                            role: v.role,
                            kingdom: v.kingdom,
                            isWinner: wins.includes(v),
                            escaped:
                                v.hasMark('__escape') ||
                                (v.alive && v.hasMark('__offline')),
                        };
                    })
                    .filter((v) => v),
            });
            this.generalService.processGameResult(
                {
                    mode: datamode,
                    generals: Object.values(game.generalsRecords),
                },
                wins.map((v) => v.playerId)
            );
            for (const player of this.state.game.players) {
                if (player.playerId.includes('robot')) continue;
                if (player.hasMark('__offline__escape')) {
                    //扣除玩家10点信誉分
                    await this.reputationService.deductReputationScore(
                        player.username,
                        10
                    );
                } else if (!player.hasMark('__escape')) {
                    //恢复玩家2点信誉分
                    await this.reputationService.restoreReputationScore(
                        player.username,
                        1
                    );
                }
            }
        }
        this.state.game = undefined;
        for (const v of [...this.state.players.values()]) {
            if (!this.robots.has(v.playerId)) {
                // 重连后的会话 ID 只在结算时切换，下一局的席位键也要同步。
                if (v.key !== v.client.sessionId) {
                    this.state.players.delete(v.key);
                    v.key = v.playerId = v.client.sessionId;
                    this.state.players.set(v.key, v);
                }
                v.prechooses = undefined;
                if (v.isOwner) v.ready = true;
                else v.ready = false;
            } else {
                v.ready = true;
            }
        }
        this.setMetadata({ state: 'wait' }).then(() => updateLobby(this));
        Object.keys(UserManager.inst.onlinePlayers).forEach((v) => {
            const player = UserManager.inst.onlinePlayers[v];
            if (player && player.rooms[this.roomId]) {
                player.rooms[this.roomId].reconnectToken = null;
            }
        });
    }

    /** 获取丢失的包 */
    private getMessage(client: Client, message: { id: number }) {
        if (!this.state.game) return;
        const msg = this.state.game.messages.find(
            (v) => v.msgId === message.id
        );
        if (msg) {
            client.send('game_message', [msg]);
        }
    }

    public sendReconnectData(
        client: Client,
        selfId: string,
        spectate: boolean = false
    ) {
        if (this.state.game) {
            client.send('reconnect_data', {
                data: this.state.game.getReconnectData(),
                selfId: selfId,
                spectate,
            });
        }
    }

    public async updateOptions(option: RoomOption) {
        const options = new RoomOptionState();
        options.name = option.name;
        options.password = option.password;
        options.mode = option.mode;
        options.playerCountMax = option.playerCountMax;
        options.responseTime = option.responseTime;
        options.chooseGeneralTIme = option.chooseGeneralTIme ?? option.responseTime;
        options.chooseGeneralCount = option.chooseGeneralCount;
        options.luckyCardCount = option.luckyCardCount;
        options.extensions = JSON.stringify(option.extensions);
        options.generals = JSON.stringify(option.generals);

        //给房间增加席位
        if (option.mode === '3v3') {
            option.settings.seattag = (
                option.playerCountMax === 6
                    ? [
                          'cool_zhushuai0',
                          'cool_qianfeng1',
                          'cool_qianfeng2',
                          'warm_zhushuai0',
                          'warm_qianfeng1',
                          'warm_qianfeng2',
                      ]
                    : ['cool_zhushuai0', 'warm_zhushuai0']
            ).join(',');
        } else if (option.mode === '1v1') {
            option.settings.seattag = ['xianshou0', 'houshou1'].join(',');
        } else {
            option.settings.seattag = Array.from(
                { length: option.playerCountMax },
                (_, index) => index + 1
            ).join(',');
        }
        options.settings = JSON.stringify(option.settings);
        this.state.options = options;
        await this.setMetadata({
            options: option,
        });
        updateLobby(this);
    }

    async onDispose() {
        Object.keys(UserManager.inst.onlinePlayers).forEach((v) => {
            const player = UserManager.inst.onlinePlayers[v];
            if (player && player.rooms[this.roomId]) {
                delete player.rooms[this.roomId];
            }
        });
        await this.state.game?.gameOver([], 'disponse');
    }
}
