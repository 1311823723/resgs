const { regClass } = Laya;
import { General } from '../core/general/general';
import { GeneralId } from '../core/general/general.type';
import { EntityTypeEnum } from '../enums';
import { S } from '../singleton';
import { UICard } from './UICard';
import { UIChooseGeneral1v1 } from './UIChooseGeneral1v1';
import { UIChooseGeneral3v3Base } from './UIChooseGeneral3v3.generated';
import { UIWindow } from './UIWindow';

@regClass()
export class UIChooseGeneral3v3 extends UIChooseGeneral3v3Base {
    private static prefab: Laya.HierarchyResource;

    public static create(
        data: {
            selectable: GeneralId[];
            xianshou: GeneralId[];
            houshou: GeneralId[];
        },
        window: UIWindow
    ) {
        if (!this.prefab) {
            this.prefab = Laya.loader.getRes(
                'resources/window/templete/general_3v3.lh'
            );
        }
        const node = S.ui.getObjectFromPool(
            EntityTypeEnum.WindowGenerals3v3,
            () => {
                return this.prefab.create() as UIChooseGeneral3v3;
            }
        ) as UIChooseGeneral3v3;
        node.pos(0, 0);
        node.window = window;
        window.contentNode = node;
        node.init(data);
        return node;
    }
    public window: UIWindow;

    public items: Map<General, UICard> = new Map();
    public self_selecteds: Map<General, UICard> = new Map();
    public other_selecteds: Map<General, UICard> = new Map();

    public selfs: Laya.GImage[] = [];
    public others: Laya.GImage[] = [];

    onAwake(): void {
        this.selfs = [
            this.generals1,
            this.generals1_1,
            this.generals1_2,
            this.generals1_3,
            this.generals1_4,
            this.generals1_5,
            this.generals1_6,
            this.generals1_7,
        ];
        this.others = [
            this.generals2,
            this.generals2_1,
            this.generals2_2,
            this.generals2_3,
            this.generals2_4,
            this.generals2_5,
            this.generals2_6,
            this.generals2_7,
        ];
    }

    init(data: {
        selectable: GeneralId[];
        xianshou: GeneralId[];
        houshou: GeneralId[];
    }) {
        this.items.forEach((v) => {
            v.removeSelf();
            v.destroy();
        });
        data.selectable.forEach((v, i) => {
            const general = this.window.room.game.getGeneral(v);
            if (!general) return;
            const ui = UICard.createGeneral(general);
            this.generals.addChild(ui);
            this.items.set(general, ui);
            ui.item?.onLongClick(() => {
                this.window.room.card.showGeneralInfo([general]);
            });
        });
        this.self_selecteds.forEach((v) => {
            v.destroy();
        });
        this.other_selecteds.forEach((v) => {
            v.destroy();
        });
        data.xianshou.forEach((v, i) => {
            const general = this.window.room.game.getGeneral(v);
            if (!general) return;
            const ui = UICard.createGeneral(general);
            if (this.window.room.self.seat === 1) {
                this.selfs[i].addChild(ui);
                this.self_selecteds.set(general, ui);
            } else {
                this.others[i].addChild(ui);
                this.other_selecteds.set(general, ui);
            }
            ui.pos(70, 97);
            ui.item?.onLongClick(() => {
                this.window.room.card.showGeneralInfo([general]);
            });
            if (this.items.get(general)) {
                this.items.get(general).visible = false;
            }
        });
        data.houshou.forEach((v, i) => {
            const general = this.window.room.game.getGeneral(v);
            if (!general) return;
            const ui = UICard.createGeneral(general);
            if (this.window.room.self.seat === 2) {
                this.selfs[i].addChild(ui);
                this.self_selecteds.set(general, ui);
            } else {
                this.others[i].addChild(ui);
                this.other_selecteds.set(general, ui);
            }
            ui.item?.onLongClick(() => {
                this.window.room.card.showGeneralInfo([general]);
            });
            ui.pos(70, 97);
            if (this.items.get(general)) {
                this.items.get(general).visible = false;
            }
        });
        this.frameOnce(2, this, () => {
            this.window?.setContent(this);
        });
    }

    onChange(
        type: 'add' | 'remove',
        item: any,
        selected: any[],
        onItemClick: Function
    ) {}

    renderGenerals(data: {
        selectable: GeneralId[];
        xianshou: GeneralId[];
        houshou: GeneralId[];
    }) {
        //selectable 不进行刷新
        //xianshou

        this.self_selecteds.forEach((value, key) => {
            if (this.window.room.self.seat === 1) {
                if (!data.xianshou.includes(key.name)) {
                    value.destroy();
                }
            } else {
                if (!data.houshou.includes(key.name)) {
                    value.destroy();
                }
            }
        });
        this.other_selecteds.forEach((value, key) => {
            if (this.window.room.self.seat === 1) {
                if (!data.houshou.includes(key.name)) {
                    value.destroy();
                }
            } else {
                if (!data.xianshou.includes(key.name)) {
                    value.destroy();
                }
            }
        });

        data.xianshou.forEach((v, i) => {
            const general = this.window.room.game.getGeneral(v);
            if (!general) return;
            if (this.window.room.self.seat === 1) {
                if (!this.self_selecteds.get(general)) {
                    if (this.items.get(general)) {
                        this.items.get(general).visible = false;
                    }
                    const ui = UICard.createGeneral(general);
                    ui.pos(433, 509);
                    this.window.addChild(ui);
                    this.self_selecteds.set(general, ui);
                    const point = Laya.Point.create();
                    this.selfs[i].localToGlobal(point, false, this.window);
                    ui.moveTo(point.x + 70, point.y + 98, false, false);
                    ui.item?.onLongClick(() => {
                        this.window.room.card.showGeneralInfo([general]);
                    });
                }
            } else {
                if (!this.other_selecteds.get(general)) {
                    if (this.items.get(general)) {
                        this.items.get(general).visible = false;
                    }
                    const ui = UICard.createGeneral(general);
                    ui.pos(433, 509);
                    this.window.addChild(ui);
                    this.other_selecteds.set(general, ui);
                    const point = Laya.Point.create();
                    this.others[i].localToGlobal(point, false, this.window);
                    ui.moveTo(point.x + 70, point.y + 98, false, false);
                    ui.item?.onLongClick(() => {
                        this.window.room.card.showGeneralInfo([general]);
                    });
                }
            }
        });

        data.houshou.forEach((v, i) => {
            const general = this.window.room.game.getGeneral(v);
            if (!general) return;
            if (this.window.room.self.seat !== 1) {
                if (!this.self_selecteds.get(general)) {
                    if (this.items.get(general)) {
                        this.items.get(general).visible = false;
                    }
                    const ui = UICard.createGeneral(general);
                    ui.pos(433, 509);
                    this.window.addChild(ui);
                    this.self_selecteds.set(general, ui);
                    const point = Laya.Point.create();
                    this.selfs[i].localToGlobal(point, false, this.window);
                    ui.moveTo(point.x + 70, point.y + 98, false, false);
                    ui.item?.onLongClick(() => {
                        this.window.room.card.showGeneralInfo([general]);
                    });
                }
            } else {
                if (!this.other_selecteds.get(general)) {
                    if (this.items.get(general)) {
                        this.items.get(general).visible = false;
                    }
                    const ui = UICard.createGeneral(general);
                    ui.pos(433, 509);
                    this.window.addChild(ui);
                    this.other_selecteds.set(general, ui);
                    const point = Laya.Point.create();
                    this.others[i].localToGlobal(point, false, this.window);
                    ui.moveTo(point.x + 70, point.y + 98, false, false);
                    ui.item?.onLongClick(() => {
                        this.window.room.card.showGeneralInfo([general]);
                    });
                }
            }
        });
    }

    des(): void {
        this.self_selecteds.forEach((v) => v.destroy());
        this.other_selecteds.forEach((v) => v.destroy());
        this.items.forEach((v) => v.destroy());
        this.self_selecteds.clear();
        this.other_selecteds.clear();
        this.items.clear();
        this.window = undefined;
        S.ui.retObjectFromPool(EntityTypeEnum.WindowGenerals3v3, this);
    }
}
