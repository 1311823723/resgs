import { Room } from 'colyseus.js';
import { CustomString } from '../../core/custom/custom.type';
import { Message } from '../../core/message/message';
import { GameRoom } from '../../core/room/room';
import type { General } from '../../core/general/general';
import { UIGameRoom } from '../../ui/UIGameRoom';
import { PlayerComp } from '../player/PlayerComp';
import { GameMessageComp } from './GameMessageComp';
import { RoomTableComp } from './RoomTableComp';
import { equipPos, SelfSeatComp } from '../player/SelfSeatComp';
import { FaceAni, GlobalAni } from '../../core/ani.config';
import { UIBanCountry } from '../../ui/UIBanCountry';
import { UICard } from '../../ui/UICard';
import {
    CardAttr,
    CardColor,
    CardSubType,
    CardSuit,
    SourceData,
    VirtualCardData,
} from '../../core/card/card.types';
import { GameCard } from '../../core/card/card';
import { VirtualCard } from '../../core/card/vcard';
import { S } from '../../singleton';
import { UIOptionButton } from '../../ui/UIOptionButton';
import { GameWindowComp } from './GameWindowComp';
import { GameRequest } from '../../core/choose/choose.types';
import { GameChooseComp } from '../choose/GameChooseComp';
import { GameCardComp } from './GameCardComp';
import { GameAniComp } from './GameAniComp';
import { UISkillButton } from '../../ui/UISkillButton';
import { AssetsUrlMapping } from '../../urlmap';
import { fastAudio, ServerConfig } from '../../config';
import { PlayerState, RoomState } from '../../models/RoomStata';
import { ChatMessage, RoomReconnectData } from '../../core/room/room.types';
import { SetMark } from '../../core/custom/custom';
import { MsgPlayCardMoveAni } from '../../core/message/message.ani';
import { AreaType } from '../../core/area/area.type';
import { EntityTypeEnum } from '../../enums';
import { GamePlayer } from '../../core/player/player';
import { UIInfoItem } from '../../ui/UIInfoItem';
import { SeatComp } from '../player/SeatComp';
import { UISeat } from '../../ui/UISeat';
import { UIEquip } from '../../ui/UIEquip';
import { StateEffectType } from '../../core/skill/skill.types';
import { TablePlayerComp } from '../player/TablePlayerComp';
import { UIGeneralAvatar } from '../../ui/UIGeneralAvatar';

const { regClass, property } = Laya;

@regClass()
export class RoomGameComp extends Laya.Script {
    declare owner: UIGameRoom;

    public room: Room<RoomState>;
    public table: RoomTableComp;
    public game: GameRoom;

    protected currentPlayerInfo: GamePlayer;
    public isLockLog: boolean = false;

    public currentUserName: string;

    /** 创建时间 */
    createTime: number = Date.now();
    /** 起始回放信息坐标 */
    initReplayMsgId: number = 0;
    /** 回放时间流速 */
    playbackSpeed: number = 1;
    /** 回放总时长 */
    replayAllTime: number = 0;

    /** 开始时间 */
    startTime: number;
    /** 已处理的消息 */
    public _messaged: Message[] = [];
    /** 快照 */
    public snapshots: RoomReconnectData[] = [];
    /** 所有聊天信息 */
    public chats: ChatMessage[] = [];
    /** 生成快照时间 */
    snapshots_time = 0;
    /** 按顺序处理消息 */
    public _msgId: number = -1;
    public _initMsgId: number = 0;
    /** 暂停处理 */
    public _pause: boolean = false;
    /** 记录重连数据 */
    public _reconnecting_data: {
        data: RoomReconnectData;
        selfId: string;
        spectate: boolean;
    };
    /** 所有玩家 */
    public players: Map<string, PlayerComp> = new Map();
    /** 可标记身份列表 */
    public _roleList: string[] = [];
    /** 记录玩家信息 */
    public playerInfos: Map<string, PlayerState> = new Map();

    /** 额外快捷语音 */
    public extraFastAudios: { generalId: string; url: string; text: string }[] =
        [];

    public jubaos: { [key: string]: boolean } = {};
    public pingbis: { [key: string]: boolean } = {};

    public _spectate: boolean = false;

    public set spectate(value: boolean) {
        this._spectate = value;
        this.owner.selfseat.looking.visible = value;
    }

    public get spectate() {
        return this._spectate;
    }

    public message: GameMessageComp;
    public window: GameWindowComp;
    public card: GameCardComp;
    public ani: GameAniComp;

    //技能按钮
    public skills: (UISkillButton | UIEquip | UICard)[] = [];

    public get self() {
        return this.selfComp?.player;
    }

    public _selfId: string;
    public get selfId() {
        return this._selfId ?? this.room.sessionId;
    }

    public mainId: string;

    public get selfComp() {
        return this.players.get(this.selfId) as SelfSeatComp;
    }

    init(room: Room<RoomState>, table: RoomTableComp, table_chat: string) {
        this.room = room;
        this.table = table;
        if (table_chat) {
            this.owner.chatLabel.text =
                table_chat + '\n----------------------------';
        }
    }

    // 游戏循环状态
    private _lastRenderTime = Date.now();
    private tableDirty = false;
    private lastTableRefresh = 0;
    private lastClockSecond = -1;
    private seatViews = new WeakMap<PlayerComp, string>();

    onAwake(): void {
        this.owner.stands.itemRenderer = this.refreshListItem.bind(this);
        this.owner.stands.numItems =
            this.table._players.length + this.table._spectates.length;

        this.message = this.owner.addComponent(GameMessageComp);
        this.window = this.owner.addComponent(GameWindowComp);
        this.card = this.owner.addComponent(GameCardComp);
        this.ani = this.owner.addComponent(GameAniComp);

        this.owner.round.on(Laya.Event.CLICK, this, () => {
            this.showMenu();
            this.owner.log.getController('page').selectedIndex = 0;
        });
        this.owner.liaotian.on(Laya.Event.CLICK, this, () => {
            this.showMenu();
            this.owner.log.getController('page').selectedIndex = 1;
        });

        this.owner.tuoguan.on(Laya.Event.CLICK, this, this.onTuoguan);

        this.owner.touxiang.on(Laya.Event.CLICK, this, this.onTouxiang);

        this.owner.bg.on(Laya.Event.CLICK, this, () => {
            this.owner.playerinfo.visible = false;
            this.currentPlayerInfo = undefined;
        });

        this.owner.shezhi.on(
            Laya.Event.CLICK,
            this.table,
            this.table.onSettingShow
        );

        this.owner.popup_jubao.on(Laya.Event.CLICK, () => {
            if (this.currentUserName) {
                this.jubao(this.currentUserName);
            }
        });
        this.owner.popup_pingbi.on(Laya.Event.CLICK, () => {
            if (this.currentUserName) {
                this.pingbi(this.currentUserName);
            }
        });

        this.owner.logbtn_game.on(Laya.Event.CLICK, () => {
            this.owner.log.getController('page').selectedIndex = 0;
        });
        this.owner.logbtn_chat.on(Laya.Event.CLICK, () => {
            this.owner.log.getController('page').selectedIndex = 1;
        });
        this.owner.logbtn_room.on(Laya.Event.CLICK, () => {
            this.owner.log.getController('page').selectedIndex = 2;
        });
        this.owner.logbtn_debug.on(Laya.Event.CLICK, () => {
            this.owner.log.getController('page').selectedIndex = 3;
        });
        this.owner.log_white.on(Laya.Event.CLICK, () => {
            this.hideMenu();
        });
        //聊天部分
        //发送骰子
        this.owner.btn_random.on(Laya.Event.CLICK, () => {
            this.table.owner.chat.onBtnRandom();
        });
        //展开表情
        this.owner.btn_face.on(Laya.Event.CLICK, () => {
            this.owner.chat_box.visible = !this.owner.chat_box.visible;
        });
        //聊天发送
        this.owner.btn_send.on(Laya.Event.CLICK, this, this.onBtnSend);
        this.owner.inputChat.on(Laya.Event.KEY_DOWN, this, (e: any) => {
            if (e['keyCode'] === 13) {
                // this.owner.inputChat.text = this.owner.inputChat.text.slice(
                //     0,
                //     -1
                // );
                this.onBtnSend();
            }
        });
        this.owner.btn_clear.on(Laya.Event.CLICK, () => {
            this.owner.chatLabel.text = ``;
        });
        //小表情点击
        for (let i = 0; i < 56; i++) {
            ((this.owner as any)[`img_${i}`] as Laya.Image).on(
                Laya.Event.CLICK,
                () => {
                    this.owner.inputChat.text += `[face#${i + 1}]`;
                    this.owner.chat_box.visible = false;
                }
            );
        }
        //快捷语音
        this.owner.fast.on(Laya.Event.CHANGED, this, this.onFastSelected);
        this.fillFast();

        this.owner.aozhan_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.owner.aozhan_tip_txt,
                this.owner.aozhan_tip
            );
        });

        //玩家信息
        this.owner.player_info.getComponent(TablePlayerComp)?.destroy();
        this.owner.playerinfo_bg.on(Laya.Event.CLICK, () => {
            this.owner.playerinfo.visible = false;
        });
        //预创建装备
        this.info_equips.push(
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)],
            [UIEquip.create(undefined), UIEquip.create(undefined)]
        );
        this.info_equips.forEach((array, index) => {
            array.forEach((equip, index_e) => {
                const pos = equipPos[index][index_e];
                equip.pos(pos[0], pos[1]);
                (equip as any)['__sourceX'] = pos[0];
                this.owner.equips.addChild(equip);
                equip.on(Laya.Event.CLICK, () => {
                    console.log(array, index, index_e);
                });
            });
        });

        //回放
        if (this.table.owner.video_data) {
            this.owner.video.visible = true;
            const video = this.table.owner.video_data;
            const messages = video.messages as Message[];
            //计算总时长
            const time = messages.at(-1).time - messages.at(0).time;
            const hours = Math.floor(time / (1000 * 60 * 60));
            const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((time % (1000 * 60)) / 1000);
            this.owner.replay_time.setVar(
                'max',
                `${hours < 10 ? '0' + hours : hours}:${
                    minutes < 10 ? '0' + minutes : minutes
                }:${seconds < 10 ? '0' + seconds : seconds}`
            );
            this.replayAllTime = time;
            this.owner.replay_slider.max = time;
        }

        this.owner.replay_back.on(Laya.Event.CLICK, () => {
            if (this.playbackSpeed > 0.5) {
                this.setPlaybackSpeed(this.playbackSpeed - 0.5);
                this.owner.replay_scale.text = `${this.playbackSpeed}倍速`;
            }
        });
        this.owner.replay_for.on(Laya.Event.CLICK, () => {
            if (this.playbackSpeed < 4) {
                this.setPlaybackSpeed(this.playbackSpeed + 0.5);
                this.owner.replay_scale.text = `${this.playbackSpeed}倍速`;
            }
        });
        this.owner.replay_pause.on(Laya.Event.CLICK, () => {
            this._pause = true;
            this.owner.replay_play.visible = true;
            this.owner.replay_pause.visible = false;
        });
        this.owner.replay_play.on(Laya.Event.CLICK, () => {
            this.createTime =
                Date.now() - this.getCurrentTimeOffset() / this.playbackSpeed;
            this._pause = false;
            this.owner.replay_play.visible = false;
            this.owner.replay_pause.visible = true;
        });
        this.owner.replay_slider.on(Laya.Event.CHANGED, this, () => {
            this._pause = true;
            const value = this.owner.replay_slider.value;
            const video = this.table.owner.video_data;
            const messages = video.messages as Message[];
            const msg = messages.find((v) => {
                return v.time - messages.at(0).time - value > 0;
            });
            //根据msg找到最近的快照
            if (msg) {
                const shot = video.snapshots.findLast(
                    (v: RoomReconnectData) => {
                        return v.msgId < msg.msgId;
                    }
                );

                if (shot) {
                    this.table.on_reconnect_data({
                        data: shot,
                        selfId: this._selfId,
                        spectate: false,
                    });
                }
            }
        });
    }

    protected refreshListItem(index: number, item: Laya.GTextField) {
        let username: string;
        if (index >= this.table._players.length) {
            username =
                this.table._spectates[index - this.table._players.length];
            item.text = `(旁观)${username}`;
        } else {
            username = this.table._players[index];
            item.text = username;
        }
        item.offAll(Laya.Event.CLICK);
        item.on(Laya.Event.CLICK, this, () => {
            if (S.client.isAdmin) {
                Laya.GRoot.inst.showPopup(this.table.owner.popup_admin);
                this.table.currentUserName = username;
            } else {
                Laya.GRoot.inst.showPopup(this.owner.popup);
                this.currentUserName = username;
            }
        });
    }

    onUpdate(): void {
        this.gameLoop();
    }

    // 游戏主循环
    private gameLoop(): void {
        this.renderTime();
        if (this._reconnecting_data && !this._pause) {
            this.handleReconnect();
            return;
        }
        // 牌堆和标记在同批消息结束后合并刷新。空闲时不重复加载头像。
        if (this.tableDirty && this.game && Date.now() - this.lastTableRefresh >= 120) {
            this.tableDirty = false;
            this.lastTableRefresh = Date.now();
            this.renderCardText();
        }
        if (this._pause) return;
        const now = Date.now();
        const delta = now - this._lastRenderTime;
        this.snapshots_time += delta;

        if (this.table.owner.video_data) {
            const video = this.table.owner.video_data;
            const currentReplayTime =
                (now - this.createTime) * this.playbackSpeed;
            const messages = video.messages as Message[];

            // 处理所有“到期”的消息
            while (this._msgId < messages.length) {
                const nextMsg = messages[this._msgId];
                if (
                    nextMsg.time - messages[this.initReplayMsgId].time <=
                    currentReplayTime
                ) {
                    this.execMessage(nextMsg);
                    this._msgId++;
                } else {
                    break; // 后面的消息还没到时间
                }
            }
        } else {
            // 正常流量逐条按序执行，积压时每帧多处理几条，避免切回标签页时卡顿。
            const pending = this.table._message.size - (this._msgId - this._initMsgId);
            const messagesToProcessThisFrame = Math.min(12, Math.max(
                1, Math.ceil(delta / (1000 / 30)), Math.ceil(pending / 4)
            ));
            const deadline = performance.now() + 4;

            for (let i = 0; i < messagesToProcessThisFrame; i++) {
                this._msgId++;
                try {
                    const ret = this.handleMessage();
                    if (ret || this._pause || performance.now() >= deadline) break;
                } catch (e) {
                    console.log(e);
                }
            }
        }

        if (this.snapshots_time > 30000) {
            // console.log('生成快照');
            this.snapshots_time = 0;
            if (!this.table.owner.video_data) {
                this.snapshots.push(this.game.getReconnectData());
            }
        }

        this._lastRenderTime = Date.now();
    }

    protected handleMessage() {
        // console.log(
        //     `当前id:${this._msgId};初始id:${this._initMsgId};(${
        //         this._msgId - this._initMsgId
        //     });已记录的id数:${this.table?._message.size}`
        // );
        if (this.table?._message.size < this._msgId - this._initMsgId) {
            this._msgId--;
            // console.log('message size = 0');
            this._pause = true;
            return true;
        }
        const msg = this.table?._message.get(this._msgId);
        if (!msg) {
            // console.log(`messageId=${this._msgId} is undefined`);
            this._msgId--;
            this._pause = true;
            this.getMessage(this._msgId);
        } else {
            // console.log(`messageId=${this._msgId} is executed`);
            this.execMessage(msg);
        }
    }

    protected execMessage(msg: Message) {
        // console.log(`messageId=${this._msgId} is handle`, msg);
        const isExcept = msg.except && msg.except.includes(this.selfId);
        let { audio, log, propertyChanges, markChanges } = msg.data;
        if (propertyChanges?.length || markChanges?.length || msg.data.type !== 'None')
            this.tableDirty = true;
        this._messaged.push(lodash.cloneDeep(msg));
        if (this.game) {
            this.game.messages.push(msg);
        }
        if (audio) {
            this.message.onAudio(audio);
        }
        if (markChanges) {
            this.message.onMarkChange(markChanges);
        }
        if (propertyChanges) {
            this.message.onPropertyChange(propertyChanges);
        }
        if (log && !isExcept) {
            this.message.onLog(log);
        }
        if (!isExcept) {
            const func = (this.message as any)[`on${msg.data.type}`];
            if (func && typeof func === 'function') {
                func.call(this.message, msg.data, msg);
            }
        }
        // this.table._message.delete(msg.msgId);
    }

    public handleReconnect() {
        const data = this._reconnecting_data;
        this._pause = true;
        this.snapshots.push(data.data);
        this._selfId = data.selfId;
        this.initReplayMsgId = Math.max(0, data.data.msgId - 1);
        this._msgId = Math.max(0, data.data.msgId - 1);
        this._initMsgId = this._msgId;
        this.spectate = data.spectate;
        // S.ui.playBgm(`${ServerConfig.res_url}/audio/system/background.mp3`);
        const {
            roomId,
            options,
            players,
            cards,
            generals,
            skills,
            effects,
            _mark,
        } = data.data;
        this.message.onMsgGameStart(
            {
                type: 'MsgGameStart',
                options,
                players,
                spectate: [],
            },
            undefined
        );
        this.game.startMessage = data.data.startMessage;
        this.startTime = this.game.startMessage.time;
        this.game.messages.length = 0;
        //卡牌部分
        (() => {
            const marks: SetMark[] = [];
            const move: MsgPlayCardMoveAni = {
                type: 'MsgPlayCardMoveAni',
                data: [],
            };
            cards.forEach((v) => {
                const card = this.game.getCard(v.id);
                if (!card) {
                    this.message.onMsgBuildGameCard({
                        type: 'MsgBuildGameCard',
                        data: v.sourceData,
                        initArea: this.game.granaryArea.areaId,
                    });
                }
                move.data.push({
                    cards: [v.id],
                    fromArea: this.game.getCard(v.id).area.areaId,
                    toArea: v.area,
                    movetype: v.put,
                    puttype: v.put,
                    animation: v.area.includes(AreaType.Hand.toString())
                        ? true
                        : false,
                    moveVisibles: [],
                    cardVisibles: v.visibles,
                    isMove: true,
                });
                //marks
                if (v._mark) {
                    Object.keys(v._mark).forEach((key) => {
                        const value = v._mark[key];
                        marks.push({
                            objType: 'card',
                            objId: v.id,
                            key: key,
                            value: value.value,
                            options: value.options,
                        });
                    });
                }
            });
            this.message.onMarkChange(marks);
            this.message.onMsgPlayCardMoveAni(move, undefined);
        })();
        //武将牌
        (() => {
            const marks: SetMark[] = [];
            generals.forEach((v) => {
                const general = this.game.getGeneral(v.id);
                if (general) {
                    const area = this.game.areas.get(v.area);
                    if (area) area.add([general]);
                    general.put = v.put;
                    general.visibles = v.visibles;
                }
                //marks
                if (v._mark) {
                    Object.keys(v._mark).forEach((key) => {
                        const value = v._mark[key];
                        marks.push({
                            objType: 'general',
                            objId: v.id,
                            key: key,
                            value: value.value,
                            options: value.options,
                        });
                    });
                }
            });
            this.message.onMarkChange(marks);
        })();
        //玩家部分
        (() => {
            const marks: SetMark[] = [];
            const datas: [string, string | number | undefined, string, any][] =
                [
                    ['room', roomId, 'turnCount', data.data.turnCount],
                    ['room', roomId, 'circleCount', data.data.circleCount],
                    ['room', roomId, 'shuffleCount', data.data.shuffleCount],
                ];
            if (data.data.roleList && data.data.roleList !== '') {
                datas.push(['room', roomId, 'roleList', data.data.roleList]);
            }
            players.forEach((v) => {
                datas.push(['player', v.playerId, 'controlId', v.controlId]);
                datas.push(['player', v.playerId, 'skipWuxie', v.skipWuxie]);
                datas.push(['player', v.playerId, 'seat', v.seat]);
                datas.push(['player', v.playerId, 'phase', v.phase]);
                datas.push(['player', v.playerId, 'camp_mode', v.camp_mode]);
                datas.push([
                    'player',
                    v.playerId,
                    'general_mode',
                    v.general_mode,
                ]);
                datas.push(['player', v.playerId, 'role', v.role]);
                datas.push(['player', v.playerId, 'rolePut', v.rolePut]);
                datas.push(['player', v.playerId, 'kingdom', v.kingdom]);
                datas.push(['player', v.playerId, '_gender', v._gender]);
                datas.push(['player', v.playerId, 'chained', v.chained]);
                datas.push(['player', v.playerId, 'skip', v.skip]);
                datas.push(['player', v.playerId, 'death', v.death]);
                datas.push(['player', v.playerId, 'rest', v.rest]);
                datas.push(['player', v.playerId, 'inturn', v.inturn]);
                datas.push([
                    'player',
                    v.playerId,
                    'inplayphase',
                    v.inplayphase,
                ]);
                datas.push(['player', v.playerId, 'inresponse', v.inresponse]);
                datas.push([
                    'player',
                    v.playerId,
                    'insubtarget',
                    v.insubtarget,
                ]);
                if (v._indying.length) {
                    datas.push([
                        'player',
                        v.playerId,
                        'indying',
                        lodash.max(v._indying),
                    ]);
                }
                datas.push(['player', v.playerId, 'maxhp', v.maxhp]);
                datas.push(['player', v.playerId, 'inthp', v.inthp]);
                datas.push(['player', v.playerId, 'hp', v.hp]);
                datas.push(['player', v.playerId, 'shield', v.shield]);
                datas.push(['player', v.playerId, '_head', v._head]);
                datas.push(['player', v.playerId, '_deputy', v._deputy]);
                datas.push(['player', v.playerId, 'headOpen', v.headOpen]);
                datas.push(['player', v.playerId, 'deputyOpen', v.deputyOpen]);
                v.judgeCards.forEach((j) => {
                    datas.push(['player', v.playerId, 'setDelayedScroll', j]);
                });
                v.equipCards.forEach((j) => {
                    datas.push(['player', v.playerId, 'setEquip', j]);
                });
                //marks
                if (v._mark) {
                    Object.keys(v._mark).forEach((key) => {
                        const value = v._mark[key];
                        marks.push({
                            objType: 'player',
                            objId: v.playerId,
                            key: key,
                            value: value.value,
                            options: value.options,
                        });
                    });
                }
            });
            this.message.onPropertyChange(datas);
            this.message.onMarkChange(marks);

            this.owner.frameOnce(60, this, () => {
                this.players.forEach((v) => {
                    if (
                        v.player.chained &&
                        this.players.get(v.player.playerId)
                    ) {
                        this.players.get(
                            v.player.playerId
                        ).owner.tiesuo.visible = true;
                    }
                });
            });
        })();
        //技能
        (() => {
            const marks: SetMark[] = [];
            skills.forEach((v) => {
                this.message.onMsgAddSkill(
                    {
                        type: 'MsgAddSkill',
                        id: v.id,
                        skill: v.name,
                        player: v.player,
                        options: v.options,
                    },
                    undefined
                );
                //marks
                if (v._mark) {
                    Object.keys(v._mark).forEach((key) => {
                        const value = v._mark[key];
                        marks.push({
                            objType: 'skill',
                            objId: v.id,
                            key: key,
                            value: value.value,
                            options: value.options,
                        });
                    });
                }
                const skill = this.game.getSkill(v.id);
                if (skill) {
                    skill._invalids.push(...v._invalids);
                }
            });
            this.message.onMarkChange(marks);
        })();
        //效果
        (() => {
            const marks: SetMark[] = [];
            effects.forEach((v) => {
                this.message.onMsgAddEffect(
                    {
                        type: 'MsgAddEffect',
                        id: v.id,
                        player: v.player,
                        effect_name: v.name,
                        skill: v.skill,
                    },
                    undefined
                );
                //marks
                if (v._mark) {
                    Object.keys(v._mark).forEach((key) => {
                        const value = v._mark[key];
                        marks.push({
                            objType: 'effect',
                            objId: v.id,
                            key: key,
                            value: value.value,
                            options: value.options,
                        });
                    });
                }
                const effect = this.game.getEffect(v.id);
                if (effect) {
                    effect._invalids.push(...v._invalids);
                }
            });
            this.message.onMarkChange(marks);
        })();
        //房间
        const marks: SetMark[] = [];
        if (_mark) {
            Object.keys(_mark).forEach((key) => {
                const value = _mark[key];
                marks.push({
                    objType: 'room',
                    objId: roomId,
                    key: key,
                    value: value.value,
                    options: value.options,
                });
            });
        }
        this.message.onMarkChange(marks);
        this.seatViews = new WeakMap();
        this.tableDirty = true;
        this.players.forEach((v) => (v.refreshMark = true));
        this._reconnecting_data = undefined;
        this._pause = false;
    }

    /** 开始询问 */
    startChoose(req: GameRequest) {
        this.message.choose.start(req);
    }

    /** 刷新时间 */
    protected renderTime() {
        if (this._messaged.length === 0) return;
        if (this.table.owner.video_data) {
            if (this._pause) return;
            const video = this.table.owner.video_data;
            const messages = video.messages as Message[];
            const start = messages.at(0).time;
            const now = messages.at(this._msgId)?.time;
            if (now) {
                const timeDiff = Math.abs(start - now);
                // 计算差值的小时、分钟和秒数
                const hours = Math.floor(timeDiff / (1000 * 60 * 60));
                const minutes = Math.floor(
                    (timeDiff % (1000 * 60 * 60)) / (1000 * 60)
                );
                const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
                const diff = `${hours < 10 ? '0' + hours : hours}:${
                    minutes < 10 ? '0' + minutes : minutes
                }:${seconds < 10 ? '0' + seconds : seconds}`;
                this.owner.replay_time.setVar('current', diff);
                this.owner.replay_slider.value = timeDiff;
                this.owner.time.text = diff;
            }
        } else {
            const start = this.startTime;
            const now = Date.now();
            const timeDiff = Math.abs(start - now);
            const second = Math.floor(timeDiff / 1000);
            if (second === this.lastClockSecond) return;
            this.lastClockSecond = second;
            // 计算差值的小时、分钟和秒数
            const hours = Math.floor(timeDiff / (1000 * 60 * 60));
            const minutes = Math.floor(
                (timeDiff % (1000 * 60 * 60)) / (1000 * 60)
            );
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
            const diff = `${hours < 10 ? '0' + hours : hours}:${
                minutes < 10 ? '0' + minutes : minutes
            }:${seconds < 10 ? '0' + seconds : seconds}`;
            this.owner.time.text = diff;
        }
    }

    /** 刷新牌数显示 */
    public renderCardText() {
        if (!this.game) return;
        this.owner.cardcount.text = `${this.game.drawArea.count}`;
        this.owner.game_info
            .setVar('draw', this.game.drawArea.count)
            .setVar('drop', this.game.discardArea.count)
            .setVar('shuffle', this.game.shuffleCount)
            .setVar('circle', this.game.circleCount);
        this.owner.btn_discard.title = `弃牌堆：[b][color=#ffff00]${this.game.discardArea.count}[/color][/b]`;
        this.owner.houbeiqu_up.text = `${
            this.game.getReserveUpCards().length
        }/${Math.min(8, this.game.playerCount)}`;
        this.owner.houbeiqu_down.text = `${
            this.game.getReserveDownCards().length
        }`;
        this.owner.houbeiqu.visible = this.game.reserveArea.count > 0;
        const watched = this.game.getData<Set<General>>('watch_generals');
        this.players.forEach((v) => {
            // 包含其他席位变化引起的大势力、潜伏及已看过的暗将变化。
            const p = v.player;
            const view = [p._head, p._deputy, p.headOpen, p.deputyOpen, p.kingdom,
                p.general_mode, p.camp_mode, p.death, p.isBigKingdom(),
                watched?.has(p.head), watched?.has(p.deputy),
                v.isSelf && p.head && this.game.kingdomIsGreaterThenHalf(p.head.kingdom, true)
            ].join('|');
            if (this.seatViews.get(v) !== view) {
                this.seatViews.set(v, view);
                v._dirtyFlags.head = v._dirtyFlags.deputy = v._dirtyFlags.kingdom = true;
            }
            v.refreshMark = true;
            const maxhand = v.player.maxhand;
            if (maxhand !== v.player.inthp) {
                v.owner.handlabel.text = `${v.player.handArea.count}/${maxhand}`;
            } else {
                v.owner.handlabel.text = `${v.player.handArea.count}`;
            }
            //锁将
            v.owner.general_head.lock.visible =
                v.player.hasHead() &&
                !v.headOpen &&
                this.game
                    .getStates(StateEffectType.Prohibit_Open, [
                        v.player,
                        [v.head],
                        '',
                    ])
                    .some((v) => v);
            v.owner.general_deputy.lock.visible =
                v.player.hasDeputy() &&
                !v.deputyOpen &&
                this.game
                    .getStates(StateEffectType.Prohibit_Open, [
                        v.player,
                        [v.deputy],
                        '',
                    ])
                    .some((v) => v);
            if (v instanceof SeatComp) {
                v.owner.general_single.lock.visible =
                    v.owner.general_head.lock.visible;

                const visibles = v.player.handArea.cards.filter((c) =>
                    c.canVisible(this.self)
                );
                if (visibles.length > 0) {
                    v.owner.handbg.visible = true;
                    v.owner.hand_label.text = visibles
                        .map((v) => sgs.getTranslation(`@acronym:${v.name}`))
                        .join('');
                } else {
                    v.owner.handbg.visible = false;
                }
            }
        });
    }

    /** 刷新按钮 */
    public renderSkill() {
        const isSingle =
            this.owner.selfseat.getController('gmode').selectedPage ===
            'single';
        let mark = false;
        this.skills.slice().forEach((v) => {
            if (v instanceof UIEquip) return;
            if (v instanceof UICard) {
                this.owner.cards.addChild(v);
                v.visible = false;
                if (v.skill && v.skill.player === this.self) {
                    mark = true;
                }
                return;
            }
            if (!v.skill) {
                v.destroy();
                return;
            }
            const skill = v.skill;
            if (!skill) return;
            if (skill.options.showui === 'none') {
                v.visible = false;
                return;
            }
            v.visible = true;
            const isOwnedSkill = skill.player === this.self;
            const source = skill.options.source;

            if (skill.options.showui === 'default') {
                if (isOwnedSkill) {
                    // 当前玩家拥有的技能，showui为default
                    if (source === 'head_general') {
                        this.owner.selfseat.general_head.skills.addChild(v);
                    } else if (source === 'deputy_general') {
                        this.owner.selfseat.general_deputy.skills.addChild(v);
                    } else {
                        if (isSingle) {
                            this.owner.selfseat.general_head.skills.addChild(v);
                        } else {
                            this.owner.selfseat.general_deputy.skills.addChild(
                                v
                            );
                        }
                    }
                    v.visible = skill.visible();
                } else if (
                    !isOwnedSkill &&
                    skill.isOpen() &&
                    skill.global(this.self)
                ) {
                    // 非当前玩家拥有的技能，showui为default且global为true
                    this.owner.selfseat.skills.addChild(v);
                    v.visible = true;
                } else {
                    // 其他情况添加到other区域但不显示
                    this.owner.selfseat.none_skills.addChild(v);
                    v.visible = false;
                }
            } else if (skill.options.showui === 'other') {
                this.owner.selfseat.skills.addChild(v);
                v.visible = isOwnedSkill
                    ? skill.visible()
                    : skill.isOpen && skill.global(this.self);
            } else {
                // 其他情况添加到other区域但不显示
                this.owner.selfseat.none_skills.addChild(v);
                v.visible = false;
            }

            if (skill.sourceEffect && !skill.check()) {
                v.visible = false;
            }
        });
        // 分别处理主将和副将区域
        const skillsAreas = [
            this.owner.selfseat.general_head.skills,
            this.owner.selfseat.general_deputy.skills,
        ] as const;

        skillsAreas.forEach((area) => {
            // 获取当前区域所有可见技能按钮
            const buttons = Array.from(area.children)
                .filter(
                    (child): child is UISkillButton =>
                        child instanceof UISkillButton && child.visible
                )
                .filter((v) => {
                    if (!v.skill) {
                        area.removeChild(v);
                        return false;
                    }
                    v.setPreShow(v.skill.preshow);
                    if (!v.skill.isOpen() && v.skill.canPreshow()) {
                        v.item.onClick(() => {
                            this.setPreshow(v, !v.skill.preshow);
                        });
                        v.item.setCanClick(true);
                    }
                    return true;
                });

            // 设置所有按钮为默认模式1
            buttons.forEach((button) => {
                button.set(button.skill, 1);
            });

            // 判断按钮数量是否为奇数
            const isOdd = buttons.length % 2 === 1;

            // 数量为奇数时设置第一个按钮为模式2
            if (isOdd && buttons.length > 0) {
                buttons[0].set(buttons[0].skill, 2);
            }
        });

        Array.from(this.owner.selfseat.skills.children).forEach((child) => {
            if (child instanceof UISkillButton) {
                if (!child.skill) {
                    this.owner.selfseat.skills.removeChild(child);
                    return;
                }

                // 设置所有按钮为默认模式1
                child.set(child.skill, 1);
            }
        });

        if (mark) {
            this.owner.markbg.visible = true;
        } else {
            this.owner.markbg.visible = false;
        }

        this.skills = this.skills.filter((v) => !!v.skill);
    }

    /** 询问返回 */
    public response(request: GameRequest) {
        if (this.spectate) return;
        if (this.table.owner.video_data) return;
        request.complete = true;
        this.room.send('response', {
            id: request.id,
            timeout: request.timeout,
            cancle: request.result.cancle,
            use_or_play_card: request.result.use_or_play_card,
            selected_skill: request.result.selected_skill,
            playphase: request.result.playphase,
            results: this.game.toJson_SelectorResult(request.selectors),
            sort_result: request.result.sort_result,
        });
        this.message.choose.clearAllChild();
    }

    /** 获取丢失的包 */
    public getMessage(msgId: number) {
        if (this.table.state.game) {
            const msg = this.table.state.game.messages.find(
                (v) => v.msgId === msgId
            );
            if (msg) {
                this.table.on_game_message([msg]);
            }
        } else {
            this.room.send('getMessage', { id: msgId + 1 });
        }
    }

    public setPreshow(skill_ui: UISkillButton, value: boolean) {
        if (!(skill_ui instanceof UISkillButton)) return;
        if (!skill_ui.skill) return;
        const orgin = skill_ui.skill.preshow;
        skill_ui.skill.preshow = value;
        skill_ui.setPreShow(skill_ui.skill.preshow);
        if (value !== orgin) {
            this.room.send('skill_preshow', {
                skillId: skill_ui.skill.id,
                value,
            });
        }
    }

    /** 举报玩家 */
    public jubao(username: string) {
        if (this.jubaos[username]) return;
        this.room.send('jubao', { username });
        this.jubaos[username] = true;
        S.ui.toast('已记录该玩家的恶意行为');
    }

    public pingbi(username: string) {
        if (this.pingbis[username]) {
            delete this.pingbis[username];
        } else {
            this.room.send('pingbi', { username });
            this.pingbis[username] = true;
        }
    }

    /** 获取翻译 */
    public getTranslation(value: CustomString): string {
        if (!value) return '';
        if (typeof value === 'string') {
            return sgs.getTranslation(value);
        }
        const translation = sgs.getTranslation(value.text);
        // if (translation === value.text) return value.text;
        return translation.replace(/\{\d+\}/g, (match) => {
            const index = Number(match[1]);
            if (!lodash.isNumber(index)) return;
            let cv = value.values.at(index);
            if (!cv) return;
            switch (cv.type) {
                case 'player':
                    return (
                        this.game.getPlayer(cv.value)?.gameName ?? '未知玩家'
                    );
                case 'card':
                    return `【${
                        this.game.getCard(cv.value)?.name ?? '未知卡牌'
                    }】`;
                case '[player]':
                    return this.game
                        .getPlayers(cv.value)
                        .map((v) => v.gameName)
                        .join('');
                case '[card]':
                    return this.game
                        .getCards(cv.value)
                        .map((v) => `【${v.name}】`)
                        .join('');
                case 'number':
                    return cv.value.toString();
                case 'string':
                    return this.getTranslation(cv.value);
                case '[string]':
                    return cv.value.map((v) => this.getTranslation(v)).join('');
                case 'carddata':
                    return this.cardParseString(this.game.getCard(cv.value));
                case '[carddata]':
                    return this.game
                        .getCards(cv.value)
                        .map((v) => this.cardParseString(v))
                        .join('');
                case 'vcard':
                    return this.cardParseString(cv.value);
                case '[vcard]':
                    return cv.value
                        .map((v) => this.cardParseString(v))
                        .join('');
                case 'area':
                    const area1 = this.game.areas.get(cv.value);
                    return area1
                        ? sgs.getTranslation(`string:area${area1.type}`)
                        : '未知区域';
                case 'area_pro':
                    const area = this.game.areas.get(cv.value);
                    let v = area
                        ? sgs.getTranslation(`string:area${area.type}`)
                        : '未知区域';
                    if (area?.player) {
                        v = `${area.player.gameName ?? '未知玩家'}` + v;
                    }
                    return v;
                default:
                    return '';
            }
        });
    }

    /** 将卡牌转化成文本 */
    public cardParseString(card: GameCard | VirtualCard | VirtualCardData) {
        if (!card) return '';
        let data, subcards: GameCard[];
        if (card instanceof GameCard) {
            if (!card.canVisible(this.selfComp.player)) {
                return '';
            }
            data = card.sourceData;
        } else if (card instanceof VirtualCard) {
            data = card.sourceData;
            subcards = card.subcards;
        } else {
            data = card;
            subcards = this.game.getCards(card.subcards);
        }
        if (data) {
            let attr = '';
            let value = '';
            if (data.name === 'sha') {
                if (data.attr.includes(CardAttr.Thunder)) {
                    attr = '雷';
                } else if (data.attr.includes(CardAttr.Fire)) {
                    attr = '火';
                }
            } else if (card.name === 'wuxiekeji') {
                if (data.attr.includes(CardAttr.Country)) {
                    attr = '国';
                }
            }
            value = `[color=#ffff00]${attr}【${sgs.getTranslation(
                data.name
            )}[img]${
                AssetsUrlMapping.logsuit[data.suit]
            }[/img]${sgs.getTranslation(
                `string:number${data.number}`
            )}】[/color]`;
            // if (subcards) {
            //     value += `(来源：${subcards
            //         .map((v) => this.cardParseString(v))
            //         .join('')})`;
            // }
            return value;
        }
        return '';
    }

    /** 播放动画 */
    public playGlobalAni(ani: string, data?: any) {
        if (ani === 'aozhan_bg') {
            this.owner.aozhan.visible = !!data.show;
            if (data.tip) {
                this.owner.aozhan_tip_txt.text = data.tip;
            }
            return;
        }
        if (ani === 'bancountry') {
            this.ani.banCountry(data.result ?? 'qun');
            this.players.forEach((v) => {
                if (v.owner instanceof UISeat) {
                    const node = v.owner as any;
                    if (node[`s_${data.result}`]) {
                        node[`s_${data.result}`].grayed = true;
                    }
                    if (node[`b_${data.result}`]) {
                        node[`b_${data.result}`].grayed = true;
                    }
                }
            });
            return;
        }
        if (ani === 'awake' || ani === 'limit') {
            this.ani.jxxd(ani, data);
        }
        const config = GlobalAni[ani];
        if (!config) {
            this.ani.skills(ani, data);
            return;
        }
        if (config.type === 'spine') {
            Laya.loader.load(config.url, Laya.Loader.SPINE).then(() => {
                const sprite = Laya.Pool.getItemByClass('spine', Laya.Sprite);
                const node = config.node ?? [0, 0, 0.5, 0.5, 1, 1];
                sprite.size(100, 100);
                sprite.anchor(node[2], node[3]);
                sprite.scale(node[4], node[5]);
                sprite.pos(node[0], node[1]);
                this.owner.addChild?.(sprite);
                const spine =
                    sprite.getComponent(Laya.Spine2DRenderNode) ||
                    sprite.addComponent(Laya.Spine2DRenderNode);
                spine.source = config.url;
                spine.skinName = config.skinName ?? 'default';
                spine.animationName = config.animName ?? 'play';
                spine.useFastRender = config.useFastRender ?? true;
                sprite.once(Laya.Event.STOPPED, () => {
                    sprite.removeSelf();
                    Laya.Pool.recover('spine', sprite);
                });
                spine.play(config.animName ?? 'play', false);
            });
        }
        if (config.type === 'sk') {
            Laya.loader.load(config.url).then((templet: Laya.Templet) => {
                //创建模式为1，可以启用换装
                const sk = templet.buildArmature(0);
                const node = config.node ?? [0, 0, 0.5, 0.5, 1, 1];
                sk.size(100, 100);
                sk.anchor(node[2], node[3]);
                sk.scale(node[4], node[5]);
                sk.pos(node[0], node[1]);
                this.owner.addChild?.(sk);
                sk.on(Laya.Event.STOPPED, () => {
                    sk.removeSelf();
                });
                sk.skinName = config.animName ?? 'default';
                sk.play(config.animName ?? 'play', false);
                return sk;
            });
        }
        if (config.type === 'frame') {
            Laya.loader.load(config.url).then(() => {
                const sprite = Laya.Pool.getItemByClass(
                    'frameani',
                    Laya.Animation
                );
                const node = config.node ?? [0, 0, 0.5, 0.5, 1, 1];
                sprite.size(100, 100);
                sprite.anchor(node[2], node[3]);
                sprite.scale(node[4], node[5]);
                sprite.pos(node[0], node[1]);
                sprite.source = config.url;
                sprite.interval = config.frame ?? 60;
                sprite.autoPlay = true;
                sprite.loop = false;
                sprite.wrapMode = 0;
                sprite.once(Laya.Event.COMPLETE, () => {
                    sprite.removeSelf();
                    Laya.Pool.recover('frameani', sprite);
                });
                this.owner.addChild?.(sprite);
                return sprite;
            });
        }
    }

    //propertys
    /** 轮数 */
    public set circleCount(value: number) {
        this.game.circleCount = value;
        this.owner.circle.text = value.toString();
        this.owner.game_info.setVar('circle', this.game.circleCount);
    }
    public get circleCount() {
        return this.game.circleCount;
    }

    public set shuffleCount(value: number) {
        this.game.shuffleCount = value;
        this.owner.game_info.setVar('shuffle', this.game.shuffleCount);
    }
    public get shuffleCount() {
        return this.game.shuffleCount;
    }

    /** 清空处理区 */
    public set clearUiProcessArea(value: number) {
        this.game.clearUiProcessArea = value;
        this.card.removeProcessCards(this.card.process_cards.slice());
    }
    public get clearUiProcessArea() {
        return this.game.clearUiProcessArea;
    }

    /** 刷新座次 */
    public set updateSeat(value: number) {
        this.game.updateSeat = value;
        this.players.forEach((v) => {
            v.bind(v.player, this);
        });
    }
    public get updateSeat() {
        return this.game.updateSeat;
    }

    /** 可标记身份列表 */
    public set roleList(value: string) {
        this.game.roleList = value;
        this._roleList = JSON.parse(value);
    }

    public get roleList() {
        return this.game.roleList;
    }

    /** 可标记身份列表 */
    public set ui_1v1(value: number) {
        this.game.ui_1v1 = value;
        this.owner.ui1v1.visible = true;
        const selfGenerals = this.game.getGenerals(
            this.self.getMark<string[]>('1v1_generals') ?? []
        );
        this.owner.list_1v1_self.children.forEach((v) => v.destroy());
        this.owner.list_1v1_self.removeChildren();
        selfGenerals.forEach((v) => {
            const ui = UIGeneralAvatar.create(v);
            ui.selected.visible = false;
            // ui.setEnable(v.getMark<boolean>('1v1.staged') ?? false);
            this.owner.list_1v1_self.addChild(ui);
            ui.bindTapAvatar(() => {
                S.ui.general_dialog.content.set(v);
                S.ui.general_dialog.show();
            });
            ui.img.grayed =
                v !== this.self.head &&
                (v.getMark('1v1.staged') || v.getMark('1v1.liufang'));
            ui.dead.visible = v !== this.self.head && v.getMark('1v1.staged');
        });
        const other = this.game.players.find((v) => v !== this.self);
        const otherGenerals = this.game.getGenerals(
            other.getMark<string[]>('1v1_generals') ?? []
        );
        this.owner.list_1v1_other.children.forEach((v) => v.destroy());
        this.owner.list_1v1_other.removeChildren();
        otherGenerals.forEach((v) => {
            const ui = UIGeneralAvatar.create(v);
            ui.selected.visible = false;
            // ui.setEnable(v.getMark<boolean>('1v1.staged') ?? false);
            this.owner.list_1v1_other.addChild(ui);
            ui.bindTapAvatar(() => {
                S.ui.general_dialog.content.set(v);
                S.ui.general_dialog.show();
            });
            ui.img.grayed =
                v !== other.head &&
                (v.getMark('1v1.staged') || v.getMark('1v1.liufang'));
            ui.dead.visible = v !== other.head && v.getMark('1v1.staged');
        });
    }

    public get ui_1v1() {
        return this.game.ui_1v1;
    }

    protected danmu_y = 185;

    onChat(chat: ChatMessage) {
        if (this.pingbis[chat.username]) {
            return;
        }
        const msg = chat.message;
        let text = ``;
        let chat_message: string;
        if (msg.includes('$fast')) {
            const index = parseInt(msg.split(':')[1]);
            S.ui.playAudio(
                `${ServerConfig.res_url}/audio/fast/female/${index + 1}.mp3`
            );
            text = fastAudio[index];
            chat_message = `[b]${chat.username}[/b]：${text}`;
        } else if (msg.includes('$audio')) {
            const data = JSON.parse(msg.slice(7));
            const txt = data.text?.split(']')[1] ?? '[未知语音]';
            const url = data.url;
            S.ui.playAudio(`${ServerConfig.res_url}/${url}.mp3`);
            text = txt;
            chat_message = `[b]${chat.username}[/b]：${txt}`;
        } else if (msg.includes('$throw')) {
        } else if (msg.includes('$random')) {
            const num = parseInt(msg.split(':')[1]);
            chat_message = `[color=#00ff00][b]${chat.username}[/b]骰出了[b]${num}[/b]点[/color]`;
        } else {
            text = msg;
            text = text.replaceAll(
                /\[face#(\d+)\]/g,
                '<img src="resources/chat/texture/face/$1.png" width="36" height="36" />'
            );
            chat_message = `[b]${chat.username}[/b]：${text}`;
        }
        if (chat_message) {
            if (chat.spectate) {
                chat_message = '(旁观)' + chat_message;
            }
            if (this.owner.chatLabel.text === '') {
                this.owner.chatLabel.text = chat_message;
            } else {
                this.owner.chatLabel.text += '\n' + chat_message;
            }
            this.owner.callLater(() => {
                this.owner.chats.scroller.scrollBottom(true);
            });
        }

        if (!text || text === '') return;
        const player = this.players
            .values()
            .find((v) => v.player && v.player.username === chat.username);
        this.chats.push(chat);
        if (player) {
            player.onChat(text);
        } else {
            const txt = Laya.Pool.getItemByClass('danmu', Laya.GTextField);
            txt.fitContent = Laya.TextFitContent.Both;
            txt.fontSize = 35;
            txt.html = true;
            txt.ubb = true;
            txt.color = '#ffffff';
            txt.stroke = 4;
            txt.wordWrap = false;
            txt.visible = false;
            txt.x = 1920;
            txt.y = this.danmu_y;
            this.danmu_y += 50;
            if (this.danmu_y > 385) this.danmu_y = 185;
            this.owner.addChild(txt);
            txt.text = `${chat.username}：${text}`;
            this.owner.frameOnce(10, this, () => {
                txt.visible = true;
                Laya.Tween.create(txt)
                    .duration(5000)
                    .to('x', -txt.width)
                    .then((v) => {
                        Laya.Pool.recover('danmu', txt);
                        txt.removeSelf();
                    });
            });
        }
    }

    public onThrow(data: string) {
        const _data = JSON.parse(data.slice(7));
        const from = this.players.get(_data.from);
        const to = this.players.get(_data.to);
        const type = _data.type;
        if (!from || !to) return;
        const sourcePos = from.isSelf
            ? { x: 1777, y: 961 }
            : { x: from.owner.x, y: from.owner.y };
        const targetPos = to.isSelf
            ? { x: 1777, y: 961 }
            : { x: to.owner.x, y: to.owner.y };
        if (sourcePos.x === targetPos.x && sourcePos.y === targetPos.y) return;
        const sprite = Laya.Pool.getItemByClass('daoju', Laya.GImage);
        Laya.Tween.killAll(sprite);
        if (type === 'flower') {
            sprite.loadImage(`resources/room/texture/daoju/flower0.png`);
        } else {
            sprite.loadImage(`resources/room/texture/daoju/egg0.png`);
        }
        sprite.pos(sourcePos.x, sourcePos.y);
        this.owner.cards.addChild(sprite);
        Laya.Tween.create(sprite)
            .duration(500)
            .go('x', sourcePos.x, targetPos.x)
            .go('y', sourcePos.y, targetPos.y)
            .delay(300)
            .then(() => {
                to.playFaceAni(type);
                if (S.ui.settings.eggaudio) {
                    if (type === 'flower') {
                        S.ui.playAudio(
                            `resources/room/texture/daoju/flower1.mp3`
                        );
                    } else {
                        S.ui.playAudio(`resources/room/texture/daoju/egg1.mp3`);
                    }
                }
                sprite.removeSelf();
                Laya.Pool.recover('daoju', sprite);
            });
    }

    protected onTuoguan() {
        // this.playGlobalAni('caomao_skill');
        // return;
        if (!this.spectate) {
            const toState = !this.selfComp.tuoguan;
            this.room.send('game_tuoguan', { toState });
            this.selfComp.tuoguan = toState;
            this.owner.tuoguan.title = toState ? '取消' : '托管';
            if (toState) {
                const req = this.message._requests.find(
                    (v) => v.player === this.self
                );
                if (req) {
                    req.timeout = true;
                    this.response(req);
                }
            }
        }
    }

    protected onTouxiang() {
        if (this.spectate) return;
        if (this.game.checkSurrender(this.self)) {
            this.room.send('game_surrender', {});
        } else {
            S.ui.toast('不满足投降条件');
        }
    }

    public info_equips: UIEquip[][] = [];

    public showPlayerInfo(player: GamePlayer) {
        this.currentPlayerInfo = player;
        this.owner.playerinfo.visible = true;
        //填充玩家信息
        const info = this.playerInfos.get(player.playerId);
        this.owner.player_info.playername.text = player.username;
        if (info) {
            this.owner.player_info.avatar.loadImage(info.avatar);
            this.owner.player_info.infotxt.visible = true;
            const total = info.total ?? 0,
                win = info.win ?? 0,
                escape = info.escape ?? 0;
            this.owner.player_info.infotxt
                .setVar('total', total)
                .setVar('win', win === 0 ? 0 : ((win / total) * 100).toFixed(2))
                .setVar('escape', escape);
        } else {
            this.owner.player_info.avatar.loadImage(
                `resources/card/texture/general/sb2.png`
            );
            this.owner.player_info.infotxt.visible = false;
        }
        //填充武将信息
        if (this.self && this.self === player) {
            this.owner.player_head.visible = this.self.hasHead();
            this.owner.player_deputy.visible = this.self.hasDeputy();
            if (this.owner.player_head.visible) {
                this.owner.player_head.setGeneral(this.self.head);
            }
            if (this.owner.player_deputy.visible) {
                this.owner.player_deputy.setGeneral(this.self.deputy);
            }
        } else if (player) {
            this.owner.player_head.visible =
                player.hasHead() && player.headOpen;
            this.owner.player_deputy.visible =
                player.hasDeputy() && player.deputyOpen;
            if (this.owner.player_head.visible) {
                this.owner.player_head.setGeneral(player.head);
            }
            if (this.owner.player_deputy.visible) {
                this.owner.player_deputy.setGeneral(player.deputy);
            }
        }
        this.owner.player_head.item.onLongClick(() => {
            this.card.showGeneralInfo([this.owner.player_head.general]);
        });
        this.owner.player_deputy.item.onLongClick(() => {
            this.card.showGeneralInfo([this.owner.player_deputy.general]);
        });

        //判定区
        this.owner.judges.children.forEach((v) => v.destroy());
        this.owner.judges.removeChildren();
        player.judgeCards.forEach((card) => {
            const ui = UICard.createCard(card);
            this.owner.judges.addChild(ui);
        });

        //装备区
        const equips = player.equipCards.sort((a, b) => a.subtype - b.subtype);
        this.info_equips.forEach((slot) =>
            slot.forEach((v) => v.set(undefined))
        );
        //武器和防具
        const weapons = equips.filter((v) => v.subtype === CardSubType.Weapon);
        const armors = equips.filter((v) => v.subtype === CardSubType.Armor);
        const weaponCount = weapons.length;
        const armorCount = armors.length;
        // 根据装备数量进行分配
        if (weaponCount === 0 && armorCount === 0) {
            // 已经清空，无需操作
        } else if (weaponCount === 1 && armorCount === 0) {
            this.setEquipSlot(0, 0, weapons[0], 0);
        } else if (armorCount === 1 && weaponCount === 0) {
            this.setEquipSlot(1, 0, armors[0], 0);
        } else if (weaponCount > 1 && armorCount === 0) {
            this.setEquipSlot(0, 0, weapons[0], 0);
            this.setEquipSlot(1, 0, weapons[1], 0);
        } else if (armorCount > 1 && weaponCount === 0) {
            this.setEquipSlot(0, 0, armors[0], 0);
            this.setEquipSlot(1, 0, armors[1], 0);
        } else if (weaponCount > 0 && armorCount > 0) {
            // 两种装备都存在的情况
            if (weaponCount === 1) {
                this.setEquipSlot(0, 0, weapons[0], 0);
            } else if (weaponCount > 1) {
                this.setEquipSlot(0, 0, weapons[0], 1);
                this.setEquipSlot(0, 1, weapons[1], 1);
            }

            if (armorCount === 1) {
                this.setEquipSlot(1, 0, armors[0], 0);
            } else if (armorCount > 1) {
                this.setEquipSlot(1, 0, armors[0], 1);
                this.setEquipSlot(1, 1, armors[1], 1);
            }
        }

        //坐骑和宝物
        const horses = equips.filter((v) => v.isHorse());
        const treasures = equips.filter(
            (v) => v.subtype === CardSubType.Treasure
        );
        const horsesCount = horses.length;
        const treasureCount = treasures.length;
        // 根据装备数量进行分配
        if (horsesCount === 0 && treasureCount === 0) {
            // 已经清空，无需操作
        } else if (horsesCount === 1 && treasureCount === 0) {
            this.setEquipSlot(2, 0, horses[0], 0);
        } else if (treasureCount === 1 && horsesCount === 0) {
            this.setEquipSlot(4, 0, treasures[0], 0);
        } else if (horsesCount > 1 && treasureCount === 0) {
            this.setEquipSlot(2, 0, horses[0], 0);
            this.setEquipSlot(3, 0, horses[1], 0);
            this.setEquipSlot(4, 0, horses[2], 0);
        } else if (treasureCount > 1 && horsesCount === 0) {
            this.setEquipSlot(4, 0, treasures[0], 0);
            this.setEquipSlot(3, 0, treasures[1], 0);
            this.setEquipSlot(2, 0, treasures[2], 0);
        } else if (horsesCount > 0 && treasureCount > 0) {
            if (treasureCount >= 2) {
                if (treasureCount === 2) {
                    this.setEquipSlot(3, 0, treasures[0], 0);
                    this.setEquipSlot(4, 0, treasures[1], 0);
                } else if (treasureCount === 3) {
                    this.setEquipSlot(3, 0, treasures[0], 1);
                    this.setEquipSlot(3, 1, treasures[1], 1);
                    this.setEquipSlot(4, 0, treasures[2], 0);
                } else {
                    this.setEquipSlot(3, 0, treasures[0], 1);
                    this.setEquipSlot(3, 1, treasures[1], 1);
                    this.setEquipSlot(4, 0, treasures[2], 1);
                    this.setEquipSlot(4, 1, treasures[3], 1);
                }

                // 坐骑占用槽位 2
                if (horsesCount === 1) {
                    this.setEquipSlot(2, 0, horses[0], 0);
                } else if (horsesCount > 1) {
                    this.setEquipSlot(2, 0, horses[0], 1);
                    this.setEquipSlot(2, 1, horses[1], 1);
                }
            } else if (treasureCount === 1) {
                this.setEquipSlot(4, 0, treasures[0], 0);

                // 坐骑占用槽位 2 3
                if (horsesCount === 1) {
                    this.setEquipSlot(2, 0, horses[0], 0);
                } else if (horsesCount === 2) {
                    this.setEquipSlot(2, 0, horses[0], 0);
                    this.setEquipSlot(3, 0, horses[1], 0);
                } else if (horsesCount === 3) {
                    this.setEquipSlot(2, 0, horses[0], 1);
                    this.setEquipSlot(2, 1, horses[1], 1);
                    this.setEquipSlot(3, 0, horses[2], 0);
                } else {
                    this.setEquipSlot(2, 0, horses[0], 1);
                    this.setEquipSlot(2, 1, horses[1], 1);
                    this.setEquipSlot(3, 0, horses[2], 1);
                    this.setEquipSlot(3, 1, horses[3], 1);
                }
            }
        }
        //技能
        this.owner.info_list.children.forEach((v) => v.destroy());
        this.owner.info_list.removeChildren();
        // 武将技能
        const skills = this.game.skills.filter(
            (v) =>
                v.player === player &&
                !v.data.attached_equip &&
                (v.isOpen() || player === this.self)
        );
        skills.forEach((v) => {
            if (v.options.source === 'mark.huashen') return;
            let name = v.name;
            const txt = Laya.Pool.getItemByClass(
                'ui.general.info.pool',
                Laya.GTextField
            );
            txt.fontSize = 30;
            txt.color = '#ffffff';
            txt.bold = true;
            txt.ubb = true;
            txt.size(1250, 30);
            txt.fitContent = Laya.TextFitContent.Height;
            txt.ubb = true;
            txt.wordWrap = true;
            txt.text = `[b]${sgs.getTranslation(name)}[/b]${
                v.check() ? '' : '(已失效)'
            }\n${sgs.getTranslation(`@desc:${name}`)}\n`;
            txt.text = sgs.utils.replaceKeywordsWithLinksRegex(txt.text);
            txt.offAll(Laya.Event.LINK);
            txt.on(Laya.Event.LINK, (e: any) => {
                this.card.showInfo(`${e}\n${sgs.getConcept(e)}`);
            });
            this.owner.info_list.addChild(txt);
        });
        const equip_skills = this.game.skills.filter(
            (v) => v.player === player && v.data.attached_equip
        );
        equip_skills.forEach((v) => {
            let name = v.name;
            if (v.sourceEquip) {
                this.owner.info_list.addChild(UIEquip.create(v.sourceEquip));
            }
            const txt = Laya.Pool.getItemByClass(
                'ui.general.info.pool',
                Laya.GTextField
            );
            txt.fontSize = 30;
            txt.color = '#ffffff';
            txt.bold = true;
            txt.ubb = true;
            txt.size(1250, 30);
            txt.fitContent = Laya.TextFitContent.Height;
            txt.wordWrap = true;
            txt.text = `[b]${sgs.getTranslation(name)}[/b]${
                v.check() ? '' : '(已失效)'
            }\n${sgs.getTranslation(`@desc:${name}`)}\n`;
            txt.text = sgs.utils.replaceKeywordsWithLinksRegex(txt.text);
            txt.offAll(Laya.Event.LINK);
            txt.on(Laya.Event.LINK, (e: any) => {
                this.card.showInfo(`${e}\n${sgs.getConcept(e)}`);
            });
            this.owner.info_list.addChild(txt);
        });
    }

    public setEquipSlot(
        slotIndex: number,
        equipIndex: number,
        equip: GameCard,
        type: 0 | 1 = 0
    ) {
        this.info_equips[slotIndex][equipIndex].set(equip, type);
    }

    public hideMenu() {
        if (this.owner.log.visible) {
            Laya.Tween.create(this.owner.log)
                .duration(800)
                .to('x', -490)
                .ease(Laya.Ease.expoOut)
                .onStart(() => {
                    this.owner.log.x = 0;
                })
                .then(() => {
                    this.owner.log.visible = false;
                });
        }
    }

    public showMenu() {
        if (!this.owner.log.visible) {
            Laya.Tween.create(this.owner.log)
                .duration(800)
                .to('x', 0)
                .ease(Laya.Ease.expoOut)
                .onStart(() => {
                    this.owner.log.x = -490;
                    this.owner.log.visible = true;
                });
        }
    }

    public onBtnSend() {
        if (this.owner.inputChat.text === '') {
            return S.ui.toast('不能发送空内容');
        }
        this.table.sendChat(this.owner.inputChat.text);
        this.owner.inputChat.text = ``;
    }

    public handleGeneralFast(old_general_id: string, general_id: string) {
        this.extraFastAudios = this.extraFastAudios.filter(
            (v) => v.generalId !== old_general_id
        );
        const general = sgs.generals.get(general_id);
        if (general) {
            general.skills.forEach((v) => {
                let name = v;
                if (v.at(0) === '#') name = v.slice(1);
                const skill_name = sgs.getTranslation(name);
                const audio = sgs.skillAssets[name]?.audios ?? [];
                audio?.forEach((a, i) => {
                    const key = `@audio${i}:${name}`;
                    const lang = sgs.getTranslation(key);
                    const text = `[${skill_name}${i}]${lang}`;
                    const url = a;
                    this.extraFastAudios.push({
                        generalId: general_id,
                        url,
                        text,
                    });
                });
            });
        }
        this.fillFast();
    }

    //填充快捷语音
    public fillFast() {
        this.owner.fast.items = fastAudio.slice();
        this.owner.fast.values = fastAudio.slice();
        this.extraFastAudios.reverse().forEach((v) => {
            this.owner.fast.items.unshift(v.text);
            this.owner.fast.values.unshift(v.url);
        });
        this.owner.fast.text = `快捷语音`;
    }

    /** 选中快捷语音 */
    protected onFastSelected() {
        if (this.owner.fast.selectedIndex !== -1) {
            const text = this.owner.fast.value;
            const index = fastAudio.findIndex((v) => v === text);
            if (index !== -1) {
                //快捷语音
                this.table.sendChat(`$fast:${index}`);
            } else {
                this.table.sendChat(
                    `$audio:${JSON.stringify({
                        text: this.owner.fast.text,
                        url: this.owner.fast.value,
                    })}`
                );
            }
            this.owner.fast.text = `快捷语音`;
            this.owner.chat_box.visible = false;
        }
    }

    public setPlaybackSpeed(speed: number) {
        // 记录切换速度前已经播放的时间
        const currentTimeBeforeChange = this.getCurrentTimeOffset();
        this.playbackSpeed = speed;
        // 调整回放基准时间，以实现无缝变速
        this.createTime =
            Date.now() - currentTimeBeforeChange / this.playbackSpeed;
    }

    private getCurrentTimeOffset(): number {
        if (this._msgId === 0) return 0;
        const video = this.table.owner.video_data;
        const messages = video.messages as Message[];
        return messages[this._msgId - 1].time - messages[0].time;
    }

    public switchSelf(selfId: string) {
        this._pause = true;
        const shot = this.game.getReconnectData();
        shot.msgId = Math.max(0, shot.msgId - 1);
        this.table.on_reconnect_data(
            {
                data: shot,
                selfId,
                spectate: this.spectate,
            },
            false
        );
        this.table.game._messaged = this._messaged.slice();
        this.table.game.snapshots = this.snapshots.slice();
        this.table.game.owner.chatLabel.text = this.owner.chatLabel.text;
        if (!this.spectate && !this.table.owner.video_data) {
            this.table.game.mainId = this.mainId;
        }
    }
}
