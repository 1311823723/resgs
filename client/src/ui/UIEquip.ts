const { regClass } = Laya;
import { ChooseItemComp } from '../comps/ChooseItemComp';
import { ServerConfig } from '../config';
import { GameCard } from '../core/card/card';
import { CardColor, CardSubType, CardSuit } from '../core/card/card.types';
import { Skill } from '../core/skill/skill';
import { EntityTypeEnum } from '../enums';
import { S } from '../singleton';
import { AssetsUrlMapping } from '../urlmap';
import { UIEquipBase } from './UIEquip.generated';

@regClass()
export class UIEquip extends UIEquipBase {
    private static prefab: Laya.HierarchyResource;

    /** 创建
     * @param card 卡牌对象
     */
    public static create(card: GameCard, type: 0 | 1 = 0) {
        if (!this.prefab) {
            this.prefab = Laya.loader.getRes('resources/card/equip.lh');
        }
        const node = S.ui.getObjectFromPool(EntityTypeEnum.Equip, () => {
            return this.prefab.create() as UIEquip;
        }) as UIEquip;
        node.set(card, type);
        return node;
    }

    public item: ChooseItemComp;
    public card: GameCard;
    public skill: Skill;

    onAwake(): void {
        this.item = this.getComponent(ChooseItemComp);
    }

    public set(card: GameCard, type: 0 | 1 = 0) {
        if (card === undefined) {
            this.card = undefined;
            this.visible = false;
            return;
        }
        this.card = card;
        this.visible = true;
        this.getController('mode').selectedIndex = type;
        if (type === 0) {
            this.txt.text = ``;
            if (card.subtype === CardSubType.Weapon) {
                this.img.loadImage(`resources/card/texture/card/equip31.png`);
                this.txt.text = sgs.getTranslation(`@range:${card.name}`);
            }
            if (card.subtype === CardSubType.Armor) {
                this.img.loadImage(`resources/card/texture/card/equip32.png`);
            }
            if (card.isHorse()) {
                this.img.loadImage(
                    `resources/card/texture/card/equip_horse.png`
                );
                this.txt.text = sgs.getTranslation(`@distance:${card.name}`);
            }
            if (card.subtype === CardSubType.Treasure) {
                this.img.loadImage(`resources/card/texture/card/equip36.png`);
            }
            this.cardname.text = sgs.getTranslation(card.name);
        }
        if (type === 1) {
            this.txt.text = ``;
            this.cardname.text = ``;
            if (card.subtype === CardSubType.Weapon) {
            }
            if (card.subtype === CardSubType.Armor) {
            }
            if (card.isHorse()) {
                this.img.loadImage(
                    `resources/card/texture/card/equip_horse_1.png`
                );
                this.cardname.text = sgs.getTranslation(
                    `@distance:${card.name}`
                );
            }
            if (card.subtype === CardSubType.Treasure) {
                this.img.loadImage(`resources/card/texture/card/equip36_1.png`);
                this.cardname.text = sgs.getTranslation(card.name);
            }
        }
        //suit
        if (card.suit === CardSuit.None) {
            this.suit.texture = undefined;
        } else {
            this.suit.loadImage(AssetsUrlMapping.suit[card.suit]);
        }
        //number
        if (card.number < 1 || card.number > 13) {
            this.number.texture = undefined;
        } else {
            const _color =
                card.color === undefined ||
                card.color === CardColor.None ||
                card.color === CardColor.Black
                    ? 'black'
                    : 'red';
            this.number.loadImage(
                `resources/card/texture/card/number/${_color}/${card.number}.png`
            );
        }
    }

    destroy(): void {
        S.ui.retObjectFromPool(EntityTypeEnum.Equip, this);
    }
}
