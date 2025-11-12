const { regClass } = Laya;
import { RoomGameComp } from '../comps/room/RoomGameComp';
import { GameWindow } from '../comps/window';
import { ChooseGeneralData } from '../core/choose/types/choose.general';
import { CustomString } from '../core/custom/custom.type';
import { GeneralId } from '../core/general/general.type';
import { Window1V1Datas, WindowOptions } from '../core/room/room.types';
import { EntityTypeEnum } from '../enums';
import { S } from '../singleton';
import { UIChooseCards } from './UIChooseCards';
import { UIChooseGeneral1v1 } from './UIChooseGeneral1v1';
import { UIChooseGeneral3v3 } from './UIChooseGeneral3v3';
import { UIChooseGeneralDual } from './UIChooseGeneralDual';
import { UIItems } from './UIItems';
import { UIOptionButton } from './UIOptionButton';
import { UIRows } from './UIRows';
import { UIWindowBase } from './UIWindow.generated';

@regClass()
export class UIWindow extends UIWindowBase {
    private static prefab: Laya.HierarchyResource;

    public static create(room: RoomGameComp, options: WindowOptions = {}) {
        if (!this.prefab) {
            this.prefab = Laya.loader.getRes('resources/window/choose.lh');
        }
        const node = S.ui.getObjectFromPool(EntityTypeEnum.Window, () => {
            return this.prefab.create() as UIWindow;
        }) as UIWindow;
        node.set(room, options);
        return node;
    }

    public id: number;
    /** 倒计时的最大值 */
    protected _maxtime: number = 0;
    /** 倒计时当前值 */
    protected _time: number = 0;
    /** 是否是客户端主动打开的窗口 */
    public isActiveClinet: boolean = true;
    /** 内容 */
    public contentNode:
        | UIChooseGeneralDual
        | UIChooseGeneral1v1
        | UIRows
        | UIChooseCards
        | UIItems;
    /** 房间对象 */
    public room: RoomGameComp;
    /** 所有按钮 */
    public buttonNodes: Map<string, UIOptionButton> = new Map();

    public win: GameWindow<UIWindow>;

    public set(room: RoomGameComp, options: WindowOptions = {}) {
        this.room = room;
        this.isActiveClinet = true;
        this.visible = false;
        this.setOptions(options);
        this.closeButton.offAll(Laya.Event.CLICK);
        this.closeButton.on(Laya.Event.CLICK, () => {
            room.window.close(this);
        });
    }

    public setContent(node: typeof this.contentNode) {
        if (node) {
            this.content.children.forEach((v: any) => {
                if (v) {
                    v.des?.();
                    v.removeSelf();
                }
            });
            this.contentNode = node;
            this.content.height = Math.min(node.height, 900) + 24;
            this.content.width = node.width + 10;
            this.content.addChild(node);
            this.visible = true;
            this.center();
            this.content.scroller.scrollTop(false);
            if (this.win) {
                this.win.setCenter();
            }
        }
    }

    public setOptions(options: WindowOptions = {}) {
        //title
        this.id = options.id;
        this.txt.text = this.room.getTranslation(options.title);
        this.closeButton.visible = !!options.showCloseButton;
        if (options.timebar) {
            this.startCountDown(options.timebar, options.prompt);
        } else {
            this.endCountDown();
        }
        //buttons
        this.buttonNodes.forEach((v) => {
            v.destroy();
        });
        this.buttons.removeChildren();
        this.buttonNodes.clear();
        options.buttons?.forEach((v, i) => {
            const btn = UIOptionButton.create(this.room.getTranslation(v));
            this.buttons.addChild(btn);
            this.buttonNodes.set(sgs.utils.getString(v), btn);
        });
    }

    /** 开始倒计时 */
    public startCountDown(time: number, prompt?: CustomString) {
        if (this.timebar.visible) {
            this.endCountDown();
        }
        this.prompt.text = prompt ? this.room.getTranslation(prompt) : '';
        this.timebar.visible = true;
        this.timebar.value = 1;
        this._time = this._maxtime = time;
        this.onCountDown();
        this.timer.loop(1000, this, this.onCountDown);
    }

    /** 结束倒计时 */
    public endCountDown() {
        if (this.timebar.visible) {
            this.timer.clear(this, this.onCountDown);
            this.timebar.visible = false;
            Laya.Tween.killAll(this.timebar);
            this.event('CountDownEnd');
            this.prompt.text = ``;
        }
    }

    /** 倒计时缓动 */
    protected onCountDown() {
        this._time -= 1;
        Laya.Tween.create(this.timebar)
            .duration(1000)
            .to('value', this._time / this._maxtime);
        if (this._time < -1) {
            this.endCountDown();
        }
    }

    destroy(): void {
        this.contentNode?.des();
        this.contentNode = undefined;
        this.buttonNodes.forEach((v) => {
            v.destroy();
        });
        this.buttons.removeChildren();
        this.buttonNodes.clear();
        S.ui.retObjectFromPool(EntityTypeEnum.Window, this);
    }

    onRet() {
        this.content.size(0, 0);
    }

    setDatas(data: any[]) {
        UIChooseCards.create(data, this);
    }

    setChooseGeneralDual(data: ChooseGeneralData) {
        UIChooseGeneralDual.create(data, this);
    }

    setRows(
        data: {
            title: CustomString;
            cards: any[];
        }[]
    ) {
        UIRows.create(data, this);
    }

    setItems(
        data: {
            title: CustomString;
            items: {
                title: CustomString;
                card: any;
            }[];
        }[],
        isDrag: boolean = false
    ) {
        UIItems.create(data, isDrag, this);
    }

    set1v1Datas(data: {
        selectable: GeneralId[];
        xianshou: GeneralId[];
        houshou: GeneralId[];
    }) {
        if (
            this.contentNode &&
            this.contentNode instanceof UIChooseGeneral1v1
        ) {
            this.contentNode.renderGenerals(data);
        } else {
            UIChooseGeneral1v1.create(data, this);
        }
    }

    set3v3Datas(data: {
        selectable: GeneralId[];
        xianshou: GeneralId[];
        houshou: GeneralId[];
    }) {
        if (
            this.contentNode &&
            this.contentNode instanceof UIChooseGeneral3v3
        ) {
            this.contentNode.renderGenerals(data);
        } else {
            UIChooseGeneral3v3.create(data, this);
        }
    }
}
