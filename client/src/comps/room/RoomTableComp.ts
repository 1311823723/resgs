import { ServerConfig, testPlayers } from '../../config';
import { Message } from '../../core/message/message';
import { ChatMessage, RoomReconnectData } from '../../core/room/room.types';
import { ScenesEnum } from '../../enums';
import { S } from '../../singleton';
import { UIRoom } from '../../ui/UIRoom';
import { UITablePlayer } from '../../ui/UITablePlayer';
import { TablePlayerComp } from '../player/TablePlayerComp';
import { RoomGameComp } from './RoomGameComp';
import { readLayout } from '../../extensions/diy/packs';

const { regClass, property } = Laya;

@regClass()
export class RoomTableComp extends Laya.Script {
    declare owner: UIRoom;

    public get room() {
        return this.owner.room;
    }
    public get state() {
        return this.owner.state;
    }
    public get $() {
        return this.owner.$;
    }
    public listens: (() => void)[] = [];

    public game: RoomGameComp;
    /** 帧数 */
    public _frame = 0;
    /** 游戏消息 */
    public _message = new Map<number, Message>();

    public players: TablePlayerComp[] = [];

    private reconnectAttempts = 0;
    private maxReconnectAttempts = 5;
    private reconnectDelay = 1000; // 1秒初始重连延迟

    private surrender_time = 0;

    public _players: string[] = [];
    public _spectates: string[] = [];

    public currentUserName: string;

    private showKelePacks(settings: any, generals: string[], refresh = false) {
        if (settings.datamode !== 'wars_kele') return false;
        const layout = readLayout(settings.keleLayout);
        if (!layout) return false;
        const host = [...this.state.players.values()].some(p =>
            p.playerId === this.owner.selfId && p.isOwner);
        S.ui.generals_pool_dialog.content.showKele(layout, generals, host ?
            action => this.room.send('kele_packs', action) : undefined, refresh);
        return true;
    }

    onAwake(): void {
        this.owner.getController('state').selectedPage = 'wait';
        this.owner.stands.itemRenderer = this.refreshListItem.bind(this);
        if (this.owner.video_data) {
            this.on_video_message(this.owner.video_data.messages);
            this.on_reconnect_data({
                data: this.owner.video_data.snapshots.at(0),
                selfId: this.owner.video_data.self,
                spectate: false,
            });
        } else if (this.owner.selfId === 'alone') {
            //alone server
            this.state.game.broadCastMethod = (msgs: Message[]) => {
                this.on_game_message(msgs);
            };
            this.on_confirm_start();
            this.state.game.initStart(
                testPlayers.slice(0, this.state.game.options.playerCountMax)
            );
            this.state.game.startGame([]);
        } else {
            this.bindRoom();
        }

        this.owner.btn_start.on(Laya.Event.CLICK, this, this.onStartClick);
        this.owner.btn_ready.on(Laya.Event.CLICK, this, this.onReadyClick);
        this.owner.btn_cancle.on(Laya.Event.CLICK, this, this.onReadyClick);
        this.owner.btn_exit.on(Laya.Event.CLICK, this, this.onLeaveClick);
        this.owner.btn_look.on(Laya.Event.CLICK, this, this.onBtnLookClick);

        this.owner.chat.on('send', this, this.sendChat);

        this.owner.roomname.text = `[${this.room.roomId}]`;

        this.owner.game_sets_close.on(
            Laya.Event.CLICK,
            this,
            this.onSettingShow
        );

        this.owner.bgm_slider.on(Laya.Event.CHANGED, this, () => {
            const value = this.owner.bgm_slider.value / 100;
            S.ui.settings.bgmVolume = value;
            Laya.SoundManager.setSoundVolume(value, S.ui.currentBgm);
            Laya.LocalStorage.setJSON('settings', S.ui.settings);
        });

        this.owner.audio_slider.on(Laya.Event.CHANGED, this, () => {
            const value = this.owner.audio_slider.value / 100;
            S.ui.settings.audioVolume = value;
            Laya.LocalStorage.setJSON('settings', S.ui.settings);
        });

        this.owner.eggaudio.on(Laya.Event.CHANGED, this, () => {
            const value = this.owner.eggaudio.selected;
            S.ui.settings.eggaudio = !value;
            Laya.LocalStorage.setJSON('settings', S.ui.settings);
            console.log(value);
        });

        this.owner.btn_generals_pool.on(Laya.Event.CLICK, () => {
            const generals: string[] =
                JSON.parse(this.room.state.options.generals) ?? [];
            const settings = JSON.parse(this.room.state.options.settings);
            if (!this.showKelePacks(settings, generals)) {
                S.ui.generals_pool_dialog.content.init([], 'preview', generals);
            }
            S.ui.generals_pool_dialog.show();
        });

        this.owner.btn_cards_pool.on(Laya.Event.CLICK, () => {
            const cards: string[] =
                JSON.parse(this.room.state.options.extensions) ?? [];
            S.ui.cards_pool_dialog.content.init(cards, 'preview');
            S.ui.cards_pool_dialog.show();
        });

        this.owner.leave.on(Laya.Event.CLICK, this, this.onLeaveClick);

        this.owner.popupadmin_fenghao.on(Laya.Event.CLICK, () => {
            if (this.currentUserName) {
                S.client.ban(this.currentUserName, {
                    type: 'ban',
                    reason: '',
                    times: 1 * 60 * 60 * 1000,
                });
            }
        });
        this.owner.popupadmin_jinyan.on(Laya.Event.CLICK, () => {
            if (this.currentUserName) {
                S.client.ban(this.currentUserName, {
                    type: 'muted',
                    reason: '',
                    times: 1 * 60 * 60 * 1000,
                });
            }
        });
        this.owner.kadun.on(Laya.Event.CLICK, () => {
            if (this.game) {
                this.game.switchSelf(this.game.selfId);
            }
        });
    }

    bindRoom() {
        this.listens.length = 0;
        this.listens.push(
            this.$(this.state).players.onAdd((item, index) => {
                const ui =
                    this.players.find(
                        (v) => v.state?.playerId === item.playerId
                    ) ??
                    this.players.find((v) => v.owner.seattag === item.seattag);
                if (ui) {
                    ui.bindState(item, this);
                }
                if (!this._players.includes(item.username)) {
                    this._players.push(item.username);
                    this.owner.stands.numItems =
                        this._players.length + this._spectates.length;
                    if (this.game) {
                        this.game.owner.stands.numItems =
                            this._players.length + this._spectates.length;
                    }
                }

                if (
                    this.players.find(
                        (v) => v.state?.playerId === this.owner.selfId
                    )
                ) {
                    this.owner.btn_look.title = `进入旁观`;
                }
            })
        );
        this.listens.push(
            this.$(this.state).players.onRemove((item, index) => {
                const ui = this.players.find(
                    (v) => v.state?.playerId === item.playerId
                );
                if (ui) {
                    ui.unBindState();
                    ui.state = undefined;
                }
                if (this._players.includes(item.username)) {
                    lodash.remove(this._players, (v) => v === item.username);
                    this.owner.stands.numItems =
                        this._players.length + this._spectates.length;
                    if (this.game) {
                        this.game.owner.stands.numItems =
                            this._players.length + this._spectates.length;
                    }
                }
            })
        );
        this.listens.push(
            this.$(this.state).spectates.onAdd((item, index) => {
                if (!this._spectates.includes(item.username)) {
                    this._spectates.push(item.username);
                    this.owner.stands.numItems =
                        this._players.length + this._spectates.length;
                    if (this.game) {
                        this.game.owner.stands.numItems =
                            this._players.length + this._spectates.length;
                    }
                }

                if (item.playerId === this.owner.selfId) {
                    this.owner.btn_look.title = `进入游戏`;
                }
            })
        );
        this.listens.push(
            this.$(this.state).spectates.onRemove((item, index) => {
                if (this._spectates.includes(item.username)) {
                    lodash.remove(this._spectates, (v) => v === item.username);
                    this.owner.stands.numItems =
                        this._players.length + this._spectates.length;
                    if (this.game) {
                        this.game.owner.stands.numItems =
                            this._players.length + this._spectates.length;
                    }
                }
            })
        );
        this.listens.push(
            this.$(this.state).listen('options', (value) => {
                console.log(value);
                const settings = JSON.parse(value.settings);
                const generals = JSON.parse(value.generals);
                this.showKelePacks(settings, generals, true);
                const cardpkgs = JSON.parse(value.extensions) as string[];
                const cardCount = cardpkgs.reduce<number>((total, pkg) => {
                    return total + (sgs.getPackage(pkg)?.cards?.length ?? 0);
                }, 0);
                this.owner.roomname.text = `${value.name}`;
                this.owner.roominfo_txt
                    .setVar('roomId', this.room.roomId)
                    .setVar('deputy', settings.deputy ? '是' : '否')
                    .setVar('chat', settings.prohibitChat ? '禁止' : '开启')
                    .setVar('playerCount', value.playerCountMax)
                    .setVar('responsetime', value.responseTime)
                    .setVar('choosetime', value.chooseGeneralTIme)
                    .setVar('choosecount', value.chooseGeneralCount)
                    .setVar('luckycount', value.luckyCardCount)
                    .setVar('generals', generals?.length ?? 0)
                    .setVar('cards', cardCount);
                const randomSeat = settings.randomSeat ? '随机' : '固定';
                if (value.mode === 'wars') {
                    this.owner.roominfo_txt.setVar(
                        'mode',
                        '国战 ' + randomSeat
                    );
                } else if (value.mode === 'role') {
                    this.owner.roominfo_txt.setVar(
                        'mode',
                        '身份 ' + randomSeat
                    );
                } else if (value.mode === 'doudizhu') {
                    this.owner.roominfo_txt.setVar(
                        'mode',
                        '斗地主 ' + settings.dizhu === 'score' ? '叫分' : '随机'
                    );
                } else if (value.mode === '1v1') {
                    this.owner.roominfo_txt.setVar('mode', '1V1 ' + randomSeat);
                } else if (value.mode === '2v2') {
                    this.owner.roominfo_txt.setVar('mode', '2V2 ' + randomSeat);
                } else if (value.mode === '3v3') {
                    this.owner.roominfo_txt.setVar('mode', '3V3 ' + randomSeat);
                } else if (value.mode === '4v4') {
                    this.owner.roominfo_txt.setVar('mode', '4V4 ' + randomSeat);
                }
                const tags = (settings.seattag as string)?.split(',') ?? [
                    '1',
                    '2',
                    '3',
                    '4',
                    '5',
                    '6',
                    '7',
                    '8',
                    '9',
                    '10',
                ];
                this.players = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
                    .map((v, i) => {
                        const node = (this.owner as any)[
                            `table_player_${v}`
                        ] as UITablePlayer;
                        node.seattag = tags[i];
                        if (i >= value.playerCountMax) {
                            node.img.loadImage(
                                'resources/room/texture/table/hall_seat_bg_closed.png'
                            );
                            node.visible = false;
                            return undefined;
                        } else {
                            node.visible = true;
                            node.img.loadImage(
                                'resources/room/texture/table/hall_seat_bg.png'
                            );
                            const role = node.seattag.replace(/\d+$/, '');
                            node.role.visible = !!role;
                            if (role) node.role.loadImage(
                                `resources/room/texture/game/figure/${role}.png`
                            );
                            const comp = node.getComponent(TablePlayerComp);
                            comp.room = this;
                            return comp;
                        }
                    })
                    .filter((v) => v);
            })
        );

        this.owner.room.onMessage('*', (type, message) => {
            const func = (this as any)[`on_${type}`];
            if (func && typeof func === 'function') {
                func.call(this, message);
            }
        });

        this.owner.room.onError((code: number, message?: string) => {
            console.log(code, message);
        });

        this.owner.room.onLeave(this.onLeave.bind(this));
    }

    protected refreshListItem(index: number, item: Laya.GTextField) {
        let username: string;
        if (index >= this._players.length) {
            username = this._spectates[index - this._players.length];
            item.text = `(旁观)${username}`;
        } else {
            username = this._players[index];
            item.text = username;
        }
        item.offAll(Laya.Event.CLICK);
        item.on(Laya.Event.CLICK, this, () => {
            if (S.client.isAdmin) {
                Laya.GRoot.inst.showPopup(this.owner.popup_admin);
                this.currentUserName = username;
            }
        });
    }

    onUpdate(): void {
        this._frame++;
    }

    changeButtonSkin(type: 'start' | 'ready' | 'cancle') {
        [
            this.owner.btn_start,
            this.owner.btn_cancle,
            this.owner.btn_ready,
        ].forEach((v) => {
            v.visible = v.name.includes(type);
        });
    }

    onStartClick() {
        this.owner.room.send('start', { token: S.client.token });
    }

    onReadyClick() {
        this.owner.room.send('ready', { token: S.client.token });
    }

    onLeaveClick() {
        if (this.owner.video_data || this.room.roomId === 'alone_server') {
            S.ui.openScene(ScenesEnum.Lobby);
            S.ui.closeScene(ScenesEnum.Room);
        } else {
            this.owner.room.leave(true);
            S.ui.openScene(ScenesEnum.Lobby);
            S.ui.closeScene(ScenesEnum.Room);
        }
    }

    onBtnLookClick() {
        if (this.owner.btn_look.title === '进入旁观') {
            if (this.state.players.size === 1) return;
            this.owner.room.send('join_spectate', {
                username: S.client.username,
                token: S.client.token,
            });
        }
        // if (this.owner.btn_look.title === '进入游戏') {
        //     this.owner.room.send('join_game', {
        //         username: S.client.username,
        //         token: S.client.token,
        //         playerId: this.owner.selfId,
        //     });
        // }
    }

    onDestroy(): void {
        this.listens.forEach((v) => v());
        this.listens.length = 0;
        this.owner.btn_start.off(Laya.Event.CLICK, this, this.onStartClick);
        this.owner.btn_ready.off(Laya.Event.CLICK, this, this.onReadyClick);
        this.owner.btn_cancle.off(Laya.Event.CLICK, this, this.onReadyClick);
        this.owner.btn_exit.off(Laya.Event.CLICK, this, this.onLeaveClick);
    }

    on_confirm_start(sw: boolean = true) {
        S.ui.generals_pool_dialog.hide();
        this.backThis();
        this._frame = 0;
        if (sw) {
            this._message = new Map();
            S.ui.playBgm(`${ServerConfig.res_url}/audio/system/background.mp3`);
        }
        const game = (
            Laya.loader.getRes(
                'resources/room/room_game.lh'
            ) as Laya.HierarchyResource
        ).create();
        this.owner.game.addChild(game);
        const comp = game.getComponent(RoomGameComp);
        this.players.forEach((v) => {
            if (v?.state) {
                comp.playerInfos.set(v.state.playerId, v.state);
            }
        });
        comp.init(this.owner.room, this, this.owner.chat.txt.text);
        comp.mainId = this.room.sessionId;
        this.owner.getController('state').selectedPage = 'game';
        this.game = comp;
        this.owner.popupadmin_jubao.on(Laya.Event.CLICK, () => {
            if (this.currentUserName) {
                this.game.jubao(this.currentUserName);
            }
        });
        this.owner.popupadmin_pingbi.on(Laya.Event.CLICK, () => {
            if (this.currentUserName) {
                this.game.pingbi(this.currentUserName);
            }
        });
        //chat
    }

    on_jubao_response(message: { username: string }) {
        S.ui.toast(`${message.username}被多名玩家举报，已接受处罚`);
    }

    on_pingbi_response(message: { username: string }) {
        S.ui.toast(`${message.username}被多名玩家屏蔽，已接受处罚`);
    }

    backThis() {
        if (this.game) {
            this.game.message.destroy();
            this.game.window.destroy();
            this.game.card.destroy();
            this.game.owner.removeSelf();
            // this.game.owner.destroy();
            this.game = undefined;
            this.owner.getController('state').selectedPage = 'wait';
            this.owner.popupadmin_jubao.offAll(Laya.Event.CLICK);
            this.owner.popupadmin_pingbi.offAll(Laya.Event.CLICK);
        }
    }

    on_video_message(messages: Message[]) {
        messages.forEach((v) => {
            this._message.set(v.msgId, v);
        });
    }

    on_game_message(message: Message[]) {
        message.forEach((v) => {
            if (
                v.roomId === this.owner.room.roomId &&
                !this._message.has(v.msgId)
            ) {
                this._message.set(v.msgId, v);
            }
        });
        if (this.game && !this.game._reconnecting_data)
            this.game._pause = false;
    }

    on_reconnect_data(
        data: {
            data: RoomReconnectData;
            selfId: string;
            spectate: boolean;
        },
        sw: boolean = true
    ) {
        this.on_confirm_start(sw);
        this.game._reconnecting_data = data;
        this.game.mainId = data.selfId;
    }

    on_owner_timeout() {
        S.ui.toast('房主长时间未开始游戏，将在5秒后踢出房主');
    }

    on_surrender_result(data: {
        text?: string;
        start?: boolean;
        timeout?: boolean;
    }) {
        if (this.game) {
            if (data.start) {
                this.game.owner.touxiang_item.visible = true;
                this.surrender_time = 15;
                this.game.owner.touxiang_item.setVar(
                    'time',
                    this.surrender_time
                );
                this.owner.timerLoop(1000, this, this.onSurrenderTime);
            }
            if (data.timeout) {
                this.game.owner.touxiang_item.visible = false;
                this.owner.clearTimer(this, this.onSurrenderTime);
            }
            if (data.text) {
                this.game.owner.touxiang_item.setVar('text', data.text);
            }
        }
    }

    protected onSurrenderTime() {
        this.surrender_time--;
        this.game?.owner.touxiang_item.setVar('time', this.surrender_time);
        if (this.surrender_time === -1 && this.game) {
            this.game.owner.touxiang_item.visible = false;
            this.owner.clearTimer(this, this.onSurrenderTime);
        }
    }

    on_chat(chat: ChatMessage) {
        if (chat.message.includes('@throw')) {
            if (this.game) {
                this.game.onThrow(chat.message);
            }
            return;
        }
        if (this.game) {
            this.game.onChat(chat);
        } else {
            const text = this.owner.chat.onChat(chat.username, chat);
            if (text === '') return;

            const player = this.players.find(
                (v) => v.state && v.state.username === chat.username
            );
            if (player) player.onChat(text);
        }
    }

    sendChat(message: string) {
        if (message.includes('@broadcast:')) {
            const gstring = message.split(':')[1];
            if (gstring) {
                S.client.broadcast(gstring);
            }
            return;
        }
        if (message.includes('@prechoose:')) {
            const gstring = message.split(':')[1];
            if (gstring) {
                const generals = gstring.split(',');
                this.owner.room.send('prechoose', {
                    generals,
                    token: S.client.token,
                });
            }
            return;
        }
        if (message === '@robot:add') {
            const gstring = message.split(':')[1];
            this.owner.room.send('addai', {});
            return;
        }
        this.owner.room.send('chat', message);
    }

    onLeave(code: number, reason?: string) {
        if (code === 3001) {
            S.ui.toast(`你被踢出了房间（${reason}）`);
            S.ui.openScene(ScenesEnum.Lobby);
            S.ui.closeScene(ScenesEnum.Room);
        }
        if (code === 3005) {
            S.ui.toast(`你的账号被封禁了（${reason}）`);
            S.ui.openScene(ScenesEnum.Entry);
            S.ui.closeScene(ScenesEnum.Room);
            return;
        }
        if (this.game) {
            this.game._selfId = this.game.selfId;
            this.game._pause = true;
            Laya.stage.on('onReconnectToken', this, this.attempReconnect);
        } else {
            S.ui.openScene(ScenesEnum.Lobby);
            S.ui.closeScene(ScenesEnum.Room);
        }
    }

    private attempReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            S.ui.toast('网络异常，请刷新重试');
            return;
        }
        S.ui.openModelLoad();
        if (this.reconnectAttempts === 0) {
            Laya.stage.off('onReconnectToken', this, this.attempReconnect);
        }
        this.reconnectAttempts++;
        const delay =
            this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
        setTimeout(async () => {
            try {
                if (S.client.lobbyRoom && S.client.reconnectToken) {
                    const room = await S.client.joinRoom(
                        this.owner.room.roomId,
                        {
                            username: S.client.username,
                            create: false,
                            spectate: false,
                            token: S.client.token,
                            needData: false,
                        }
                    );
                    if (room) {
                        S.client.reconnectToken = undefined;
                        this.reconnectAttempts = 0;
                        this.owner.bindRoom(room);
                        this.bindRoom();
                        if (this.game) {
                            this.game.room = this.owner.room;
                            // 重置消息处理状态
                            this.game._pause = false;
                            // 确保从下一条未处理的消息开始
                            if (this.game._messaged.length > 0) {
                                this.game._msgId =
                                    this.game._messaged.at(-1).msgId;
                                this.game.getMessage(this.game._msgId + 1);
                            } else {
                                this.game.getMessage(0); // 如果没有历史消息，从第一条开始
                            }
                        }
                    } else {
                        this.attempReconnect();
                    }
                } else {
                    this.attempReconnect();
                }
            } catch {}
        }, delay);
    }

    onSettingShow() {
        this.owner.game_settings.visible = !this.owner.game_settings.visible;
        this.owner.bgm_slider.value = S.ui.settings.bgmVolume * 100;
        this.owner.audio_slider.value = S.ui.settings.audioVolume * 100;
        this.owner.eggaudio.selected = !S.ui.settings.eggaudio;
    }
}
