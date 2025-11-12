const { regClass } = Laya;
import { Room, RoomAvailable } from 'colyseus.js';
import { S } from '../singleton';
import { UILobbyBase } from './UILobby.generated';
import { UILobbyItem } from './UILobbyItem';
import { RoomMetedata, RoomOption } from '../core/types';
import { ScenesEnum } from '../enums';
import { GameWindow } from '../comps/window';
import { UIGeneralAvatar } from './UIGeneralAvatar';
import { UICard } from './UICard';
import { CardColor, CardSuit } from '../core/card/card.types';
import { ShareCode } from '../core/room/ShareCode';
import { AloneServerRoom } from '../server/server_table';
import { GameRoom } from '../core/room/room';

@regClass()
export class UILobby extends UILobbyBase {
    protected room: Room;
    protected reConnectTimes = 0;

    protected rooms: RoomAvailable<RoomMetedata>[] = [];

    protected modeController: Laya.Controller;

    protected window_create_dialog: GameWindow<any>;

    protected roomtempdata: {
        [key: string]: { templete_name: string; code: string };
    };

    onAwake(): void {
        this.list.itemRenderer = this.refreshListItem.bind(this);
        Laya.stage.on('refreshRoomList', this, this.refreshList);

        this.mode.selectedIndex = 0;
        this.switchCreateMode('wars');

        this.btn_create.on(Laya.Event.CLICK, this, this.onCreateClick);
        this.btn_general.on(Laya.Event.CLICK, this, this.onGeneralClick);
        this.btn_card.on(Laya.Event.CLICK, this, this.onCardClick);
        this.btn_option.on(Laya.Event.CLICK, this, this.onOptionClick);
        this.btn_exit.on(Laya.Event.CLICK, this, this.onExitClick);
        this.btn_user.on(Laya.Event.CLICK, this, this.onUserClick);
        this.btn_video.on(Laya.Event.CLICK, this, this.onVideoClick);
        this.btn_create_confirm.on(
            Laya.Event.CLICK,
            this,
            this.onCreateConfirmClick
        );
        this.btn_create_alone.on(
            Laya.Event.CLICK,
            this,
            this.onCreateAloneClick.bind(this)
        );
        this.btn_create_cancle.on(
            Laya.Event.CLICK,
            this,
            this.onCreateCancleClick
        );

        Laya.stage.on('refreshPlayerCount', () => {
            this.onlinecount.setVar(
                'playerCount',
                S.client.lobbyRoom.state.playerCount
            );
        });

        Laya.stage.on('onReconnectToken', this, this.reconnectGame);

        if (S.client.lobbyRoom) {
            Laya.stage.event('refreshPlayerCount');
        }

        this.input_serch.on(Laya.Event.KEY_DOWN, this, (e: any) => {
            if (e['keyCode'] === 13) {
                this.refreshList();
            }
        });

        this.modeController = this.createnode.getController('mode');
        this.modeController.on(Laya.Event.CHANGED, () => {
            S.ui.generals_pool_dialog.hide();
            this.switchCreateMode(this.modeController.selectedPage);
        });

        this.randomseat_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.randomseat_tip_txt,
                this.randomseat_tip
            );
        });
        this.zuobi_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.zuobi_tip_txt, this.zuobi_tip);
        });
        this.deputy_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.deputy_tip_txt, this.deputy_tip);
        });
        this.chat_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.chat_tip_txt, this.chat_tip);
        });
        this.dianjiang_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.dianjiang_tip_txt,
                this.dianjiang_tip
            );
        });
        this.lord_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.lord_tip_txt, this.lord_tip);
        });
        this.lordequip_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.lordequip_tip_txt,
                this.lordequip_tip
            );
        });
        this.watchnext_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.watchnext_tip_txt,
                this.watchnext_tip
            );
        });
        this.bancountry_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.bancountry_tip_txt,
                this.bancountry_tip
            );
        });
        this.aozhan_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.aozhan_tip_txt, this.aozhan_tip);
        });
        this.aozhan2_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.aozhan2_tip_txt, this.aozhan2_tip);
        });
        this.qiangyi_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.qiangyi_tip_txt, this.qiangyi_tip);
        });
        this.shoupai_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(this.shoupai_tip_txt, this.shoupai_tip);
        });
        this.aozhan_role_tip.on(Laya.Event.CLICK, () => {
            Laya.GRoot.inst.showPopup(
                this.aozhan_role_tip_txt,
                this.aozhan_role_tip
            );
        });

        this.btn_generals.on(Laya.Event.CLICK, () => {
            S.ui.generals_pool_dialog.show();
            S.ui.generals_pool_dialog.content.renderGeneralsPoolCount();
        });

        this.btn_cards.on(Laya.Event.CLICK, () => {
            S.ui.cards_pool_dialog.show();
            S.ui.cards_pool_dialog.content.onCardRender();
        });

        this.create_miyu.on(Laya.Event.CLICK, this, () => {
            const code = ShareCode.encode(this.createModeSetting());
            if (navigator?.clipboard) {
                navigator.clipboard.writeText(code).then((v) => {
                    S.ui.toast('配置方案已复制到剪切板');
                });
            } else {
                this.inputMiyu.text = code;
                S.ui.toast('方案密语已生成到密语输入框，请手动复制');
            }
        });

        this.btn_createAtMiyu.on(Laya.Event.CLICK, this, this.createAtMiYu);
        this.btn_clearMiyu.on(Laya.Event.CLICK, this, () => {
            this.inputMiyu.text = '';
        });

        Laya.loader
            .load('./configs/roomoptions.json', Laya.Loader.JSON)
            .then((res) => {
                const data = res.data;
                console.log(data);
                this.roomtempdata = data;
                const values = Object.keys(this.roomtempdata).map((v) => v);
                const items = Object.keys(this.roomtempdata).map(
                    (v) => this.roomtempdata[v].templete_name
                );
                this.fast_mode.items = items;
                this.fast_mode.values = values;
                this.fast_mode.text = `请选择模板`;
            });

        this.window_create_dialog = new GameWindow(this.create_dialog);

        this.btn_create_fast_zidingyi.on(Laya.Event.CLICK, () => {
            this.list.visible = false;
            this.createnode.visible = true;
            this.window_create_dialog.hide();
        });

        this.btn_create_fast_confirm.on(
            Laya.Event.CLICK,
            this,
            this.onCreateFastComfirmClick
        );
        this.btn_create_fast_taoyong.on(
            Laya.Event.CLICK,
            this,
            this.onTaoyongFastClick
        );
    }

    switchCreateMode(mode: string) {
        S.ui.cards_pool_dialog.content.init(
            [...sgs.packages.values()].map((v) => {
                if (v.cards.length) {
                    return v.name;
                }
            })
        );
        if (mode === 'wars') {
            this.maxplayer.items = ['4', '5', '6', '7', '8', '9', '10'];
            this.maxplayer.selectedIndex = 6;
            this.choosecount.items = ['5', '6', '7', '8', '9'];
            this.choosecount.selectedIndex = 0;
            this.xianqu.value =
                this.yinyangyu.value =
                this.zhulianbihe.value =
                    'mark';
            //将池筛选只有开头为Wars的包
            S.ui.generals_pool_dialog.content.init(
                [...sgs.packages.values()].map((v) => {
                    if (
                        v.name.substring(0, 4) === 'Wars' &&
                        v.generals.length &&
                        !v.generals.every((g) => g.hidden)
                    ) {
                        return v.name;
                    }
                })
            );
            return;
        }
        if (mode === '1v1') {
            this.maxplayer.items = ['2'];
            this.maxplayer.selectedIndex = 0;
            this.choosecount.items = ['6'];
            this.choosecount.selectedIndex = 0;
            //将池筛选只有开头为1v1的包
            S.ui.generals_pool_dialog.content.init(
                [...sgs.packages.values()].map((v) => {
                    if (
                        v.name.substring(0, 11) === '1v1generals' &&
                        v.generals.length &&
                        !v.generals.every((g) => g.hidden)
                    ) {
                        return v.name;
                    }
                })
            );
            return;
        }
        if (mode === '3v3') {
            this.maxplayer.items = ['6', '2'];
            this.maxplayer.selectedIndex = 0;
            this.choosecount.items = ['0'];
            this.choosecount.selectedIndex = 0;
            //将池筛选只有开头为3v3的包
            S.ui.generals_pool_dialog.content.init(
                [...sgs.packages.values()].map((v) => {
                    if (
                        v.name.substring(0, 11) === '3v3generals' &&
                        v.generals.length &&
                        !v.generals.every((g) => g.hidden)
                    ) {
                        return v.name;
                    }
                })
            );
            return;
        }
        //将池筛选只有开头不为Wars的包
        S.ui.generals_pool_dialog.content.init(
            [...sgs.packages.values()].map((v) => {
                if (
                    v.name.substring(0, 4) !== 'Wars' &&
                    v.name.substring(0, 11) !== '1v1generals' &&
                    v.name.substring(0, 11) !== '3v3generals' &&
                    v.generals.length &&
                    !v.generals.every((g) => g.hidden)
                ) {
                    return v.name;
                }
            })
        );
        if (mode === 'role') {
            this.maxplayer.items = [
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
            this.maxplayer.selectedIndex = 6;
            this.choosecount.items = ['4', '5', '6', '7', '8', '9', '10'];
            this.choosecount.selectedIndex = 1;
        }
        if (mode === 'doudizhu') {
            this.maxplayer.items = ['3'];
            this.maxplayer.selectedIndex = 0;
            this.choosecount.items = ['3', '4', '5', '6', '7', '8', '9', '10'];
            this.choosecount.selectedIndex = 0;
            this.dizhu.value = 'score';
            this.nongmin.value = 'rule';
        }
    }

    createModeSetting(): RoomOption {
        const settings: { [key: string]: string | boolean } = {
            randomSeat: this.randomseat.selected,
            //通用
            dianjiang: this.dianjiang.selected,
            zuobi: this.zuobi.selected,
            deputy: this.deputy.selected,
            prohibitChat: this.chat.selected,
            datamode: this.Input_DataMode.text,
        };
        if (this.mode.value === 'wars') {
            Object.assign(settings, {
                lord: this.lord.selected,
                lordEquip: this.lordequip.selected,
                watchNext: this.watchnext.selected,
                banCountry: this.bancountry.selected,
                aozhan: this.aozhan.selected,
                aozhan2: this.aozhan2.selected,
                xianqu: this.xianqu.value,
                yinyangyu: this.yinyangyu.value,
                zhulianbihe: this.zhulianbihe.value,
            });
        }
        if (this.mode.value === 'role') {
            Object.assign(settings, {
                sixiang: this.sixiang.selected,
                aozhan: this.aozhan_role.selected,
            });
        }
        if (this.mode.value === 'doudizhu') {
            Object.assign(settings, {
                dizhu: this.dizhu.value,
                nongmin: this.nongmin.value,
                qiangyi: this.qiangyi.selected,
                shoupai: this.shoupai.selected,
            });
        }
        return {
            name: this.Input_Account.text,
            password: this.Input_Password.text,
            mode: this.mode.value,
            playerCountMax: Number(this.maxplayer.text),
            responseTime: Number(this.response.text),
            chooseGeneralTIme: Number(this.choose.text),
            extensions: S.ui.cards_pool_dialog.content.cards_pool.slice(),
            generals: S.ui.generals_pool_dialog.content.generals_pool.slice(),
            chooseGeneralCount: Number(this.choosecount.text),
            luckyCardCount: Number(this.luckcount.text),
            settings,
        };
    }

    createAtMiYu() {
        if (!this.inputMiyu.text) return;
        const data = ShareCode.decode(this.inputMiyu.text);
        if (!data) return;
        this.Input_Account.text = data.name;
        this.Input_DataMode.text = data.settings.datamode?.toString() ?? '';
        this.mode.value = data.mode;
        this.randomseat.selected = !!data.settings.randomSeat;
        this.dianjiang.selected = !!data.settings.dianjiang;
        this.zuobi.selected = !!data.settings.zuobi;
        this.deputy.selected = !!data.settings.deputy;
        this.chat.selected = !!data.settings.prohibitChat;
        if (this.mode.value === 'wars') {
            this.lord.selected = !!data.settings.lord;
            this.lordequip.selected = !!data.settings.lordEquip;
            this.watchnext.selected = !!data.settings.watchNext;
            this.bancountry.selected = !!data.settings.banCountry;
            this.aozhan.selected = !!data.settings.aozhan;
            this.aozhan2.selected = !!data.settings.aozhan2;
            this.xianqu.value = data.settings.xianqu.toString();
            this.yinyangyu.value = data.settings.yinyangyu.toString();
            this.zhulianbihe.value = data.settings.zhulianbihe.toString();
        }
        if (this.mode.value === 'role') {
            this.sixiang.selected = !!data.settings.sixiang;
            this.aozhan_role.selected = !!data.settings.aozhan;
        }
        if (this.mode.value === 'doudizhu') {
            this.dizhu.value = data.settings.dizhu.toString();
            this.nongmin.value = data.settings.nongmin.toString();
            this.qiangyi.selected = !!data.settings.qiangyi;
            this.shoupai.selected = !!data.settings.shoupai;
        }
        this.Input_Password.text = data.password ?? '';
        this.maxplayer.text = data.playerCountMax.toString();
        this.response.text = data.responseTime.toString();
        this.choose.text = data.chooseGeneralTIme.toString();
        this.choosecount.text = data.chooseGeneralCount.toString();
        this.luckcount.text = data.luckyCardCount.toString();
        S.ui.cards_pool_dialog.content.cards_pool = data.extensions.slice();
        S.ui.generals_pool_dialog.content.generals_pool = data.generals.slice();
        S.ui.toast('密语套用成功');
    }

    reconnectGame() {
        Laya.stage.off('onReconnectToken', this, this.reconnectGame);
        if (S.client.reconnectToken) {
            S.ui.openModelLoad();
            S.ui.toast(`正在断线重连，房间ID:${S.client.reconnectToken}`);
            Laya.timer.once(1000, this, () => {
                console.log(S.client.reconnectToken);
                S.ui.closeModelLoad();
                S.client
                    .joinRoom(S.client.reconnectToken, {
                        username: S.client.username,
                        create: false,
                        spectate: false,
                        token: S.client.token,
                        needData: true,
                    })
                    .then((room) => {
                        S.client.reconnectToken = undefined;
                        S.ui.closeModelLoad();
                        if (room) {
                            S.ui.toast('重连成功，游戏愉快');
                            S.ui.openScene(ScenesEnum.Room, [room]);
                            S.ui.closeScene(ScenesEnum.Lobby);
                        }
                    });
            });
        }
    }

    protected refreshList() {
        //查看只等待
        if (this.onlywait.selected) {
            this.rooms = S.client.allRooms.filter(
                (v) =>
                    v.metadata.state === 'wait' &&
                    !v.metadata.options.settings.xl_test
            );
            this.list.numItems = this.rooms.length;
            return;
        }
        //搜索房间
        if (this.input_serch.text) {
            this.rooms = S.client.allRooms.filter(
                (v) => v.roomId === this.input_serch.text
            );
            this.list.numItems = this.rooms.length;
            return;
        }
        this.rooms = S.client.allRooms.filter(
            (v) => !v.metadata.options.settings.xl_test
        );
        this.list.numItems = this.rooms.length;
    }

    protected refreshListItem(index: number, item: UILobbyItem) {
        item.set(this.rooms[index]);
    }

    onCreateClick() {
        this.window_create_dialog.show();
    }

    onCreateFastComfirmClick() {
        const code = this.roomtempdata[this.fast_mode.value].code;
        if (code) {
            const data = ShareCode.decode(code) as RoomOption;
            if (data) {
                if (this.Input_Fast_Account.text !== '') {
                    data.name = this.Input_Fast_Account.text;
                }
                data.password = this.Input_Fast_Password.text;
                S.client
                    .createRoom(data)
                    .then((room) => {
                        if (room) {
                            S.ui.openScene(ScenesEnum.Room, [room]);
                            S.ui.closeScene(ScenesEnum.Lobby);
                        }
                    })
                    .finally(() => {
                        this.onCreateCancleClick();
                    });
            }
        }
        this.window_create_dialog.hide();
    }

    onTaoyongFastClick() {
        if (this.fast_mode.value.includes('wars')) {
            return S.ui.toast('该模板不支持套用');
        }
        this.inputMiyu.text = this.roomtempdata[this.fast_mode.value].code;
        this.createAtMiYu();
        this.list.visible = false;
        this.createnode.visible = true;
        this.window_create_dialog.hide();
    }

    onCreateConfirmClick() {
        const options = this.createModeSetting();
        if (options.mode === 'wars' && !options.settings.datamode) {
            return S.ui.toast('国战模式不支持自定义房间，请联系管理员');
        }
        S.client
            .createRoom(options)
            .then((room) => {
                if (room) {
                    S.ui.openScene(ScenesEnum.Room, [room]);
                    S.ui.closeScene(ScenesEnum.Lobby);
                }
            })
            .finally(() => {
                this.onCreateCancleClick();
            });
    }

    onCreateAloneClick() {
        const options = this.createModeSetting();
        const server = new AloneServerRoom();
        const room = new GameRoom('alone_server', options);
        server.state.game = room;
        S.ui.openScene(ScenesEnum.Room, [server]);
    }

    onCreateCancleClick() {
        this.list.visible = true;
        this.createnode.visible = false;
    }

    onGeneralClick() {
        S.ui.openScene(ScenesEnum.AboutGeneral);
    }

    onCardClick() {
        S.ui.openScene(ScenesEnum.AboutCard);
    }

    onOptionClick() {
        S.ui.openScene(ScenesEnum.About);
    }

    onExitClick() {}

    onUserClick() {}

    onVideoClick() {
        S.ui.openScene(ScenesEnum.Video);
    }

    onDestroy(): void {
        if (this.room) {
            this.reConnectTimes = 0;
            this.room.leave(true);
        }
    }
}
