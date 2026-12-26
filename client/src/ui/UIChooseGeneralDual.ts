const { regClass } = Laya;
import { RoomGameComp } from '../comps/room/RoomGameComp';
import { ChooseGeneralData } from '../core/choose/types/choose.general';
import { General } from '../core/general/general';
import { WindowOptions } from '../core/room/room.types';
import { EntityTypeEnum } from '../enums';
import { S } from '../singleton';
import { UICard } from './UICard';
import { UIChooseCards } from './UIChooseCards';
import { UIChooseGeneralDualBase } from './UIChooseGeneralDual.generated';
import { UIWindow } from './UIWindow';

@regClass()
export class UIChooseGeneralDual extends UIChooseGeneralDualBase {
    private static prefab: Laya.HierarchyResource;

    public static create(data: ChooseGeneralData, window: UIWindow) {
        if (!this.prefab) {
            this.prefab = Laya.loader.getRes(
                'resources/window/templete/general_dual.lh'
            );
        }
        const node = S.ui.getObjectFromPool(
            EntityTypeEnum.WindowGeneralsDual,
            () => {
                return this.prefab.create() as UIChooseGeneralDual;
            }
        ) as UIChooseGeneralDual;
        node.pos(0, 0);
        node.window = window;
        window.contentNode = node;
        node.init(data);
        return node;
    }
    public window: UIWindow;

    public items: Map<General, UICard> = new Map();
    public selecteds: Map<General, UICard> = new Map();
    private fishSummary: Laya.Text;

    init(data: ChooseGeneralData) {
        if (!this.fishSummary) {
            const text = this.fishSummary = new Laya.Text();
            text.fontSize = 22;
            text.color = '#ffe8ac';
            text.bgColor = '#342419';
            text.align = 'center';
            text.valign = 'middle';
            text.mouseEnabled = false;
            text.height = 34;
            this.getChildByName('line').addChild(text);
        }
        this.fishSummary.visible = false;
        data.selectable.forEach((v, i) => {
            const general = UICard.createGeneral(v);
            this.generals.addChild(general);
            //有没有珠联璧合
            const zhulian = data.selectable.find((g) =>
                sgs.relationships.find(
                    (r) =>
                        (r[0] === v.id && r[1] === g.id) ||
                        (r[0] === g.id && r[1] === v.id)
                )
            );
            general.setZhulian(zhulian?.kingdom);
            this.items.set(v, general);
            general.item?.onLongClick(() => {
                this.window.room.card.showGeneralInfo([v]);
            });
        });
        this.frameOnce(2, this, () => {
            this.window?.setContent(this);
        });
    }

    onChange(
        type: 'add' | 'remove',
        item: General,
        selected: General[],
        onItemClick: Function
    ) {
        const ui = this.items.get(item);
        if (!ui) return;
        const fromPoint = new Laya.Point(70, 97.5);
        ui.localToGlobal(fromPoint, false, this.window);
        if (type === 'remove') {
            const newItem = this.selecteds.get(item);
            if (!newItem) return;
            Laya.Tween.killAll(newItem);
            newItem.item.onClick(undefined);
            Laya.Tween.create(newItem)
                .duration(500)
                .to('x', fromPoint.x)
                .to('y', fromPoint.y)
                .ease(Laya.Ease.expoOut)
                .then(() => {
                    newItem.destroy();
                    ui.visible = true;
                    this.selecteds.delete(item);
                });
            if (this.selecteds.size === 2 && selected.length === 1) {
                const deputy = this.selecteds.get(selected[0]);
                if (deputy) {
                    const point = new Laya.Point(70, 97.5);
                    this.head.localToGlobal(point, false, this.window);
                    Laya.Tween.killAll(deputy);
                    deputy.setGeneral(selected[0], true, 'head');
                    Laya.Tween.create(deputy)
                        .duration(500)
                        .to('x', point.x)
                        .to('y', point.y)
                        .ease(Laya.Ease.expoOut);
                }
            }
        }
        if (type === 'add') {
            const target = selected.length === 1 ? this.head : this.deputy;
            const targetPoint = new Laya.Point(70, 97.5);
            target.localToGlobal(targetPoint, false, this.window);
            const newItem = UICard.createGeneral(item, true, selected.length === 1 ? 'head' : 'deputy');
            newItem.pos(fromPoint.x, fromPoint.y);
            newItem.item.onClick(() => {
                onItemClick(item);
            });
            this.window.addChild(newItem);
            // 确认可能早于移牌动画结束。关闭窗口时必须能收回两张牌。
            this.selecteds.set(item, newItem);
            ui.visible = false;
            Laya.Tween.create(newItem)
                .duration(500)
                .go('x', fromPoint.x, targetPoint.x)
                .go('y', fromPoint.y, targetPoint.y)
                .ease(Laya.Ease.expoOut);
        }
        this.updateFish(selected);
    }

    private updateFish(selected: General[]) {
        const text = this.fishSummary;
        text.visible = selected.length > 0 && selected.every(g => g.isWars);
        if (!text.visible) return;
        const fish = selected.map((g, i) => g.slotHpmax(i === 0 ? 'head' : 'deputy'));
        const total = fish[0] + (fish[1] ?? 0);
        const paid = selected.map((g, i) => {
            const cost = g.hpmax - fish[i];
            if (!cost) return '';
            return `  ·  ${i === 0 ? '主' : '副'}减${cost === 0.5 ? '半' : cost}鱼`;
        }).join('');
        text.text = selected.length === 1
            ? `主将 ${total} 鱼${paid}`
            : `体力上限 ${Math.floor(total)}${total % 1 ? '  ·  余半鱼' : ''}${paid}`;
        text.width = Math.ceil(text.textWidth) + 32;
        text.pos(Math.round((this.width - text.width) / 2), -14);
    }

    des(): void {
        this.selecteds.forEach((v) => v.destroy());
        this.items.forEach((v) => v.destroy());
        this.selecteds.clear();
        this.items.clear();
        this.window = undefined;
        S.ui.retObjectFromPool(EntityTypeEnum.WindowGeneralsDual, this);
    }
}
