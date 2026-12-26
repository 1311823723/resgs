import { Bezier } from '../Bezier';
import { readLayout, roomPackLabel } from '../extensions/diy/packs';
import { ChooseItemComp } from '../comps/ChooseItemComp';
import { ServerConfig } from '../config';
import { CardAni } from '../core/ani.config';
import { GameCard } from '../core/card/card';
import {
    VirtualCardData,
    SourceData,
    CardSuit,
    CardNumber,
    CardAttr,
    CardColor,
} from '../core/card/card.types';
import { VirtualCard } from '../core/card/vcard';
import { General } from '../core/general/general';
import { GeneralData, generalKingdoms } from '../core/general/general.type';
import { Skill } from '../core/skill/skill';
import { EntityTypeEnum } from '../enums';
import { S } from '../singleton';
import { ObjectPoolItem } from '../types';
import { AssetsUrlMapping } from '../urlmap';
import { UICardBase } from './UICard.generated';
import { UIGeneralHp } from './UIGeneralHp';

const { regClass } = Laya;

@regClass()
export class UICard extends UICardBase implements ObjectPoolItem {
    private static prefab: Laya.HierarchyResource;

    /** 创建一张游戏牌
     * @param card 卡牌对象
     * @param visible 是否可见
     * @param data 不可见时要显示的数据
     */
    public static createCard(
        card: GameCard | VirtualCard | VirtualCardData,
        visible: boolean = true,
        data: Partial<SourceData> = {}
    ) {
        const node = this._create();
        node.cardtags = [];
        node.setCard(card, visible, data);
        return node;
    }
    /** 创建一张武将牌 */
    public static createGeneral(card: General, visible = true, slot?: 'head' | 'deputy') {
        const node = this._create();
        node.setGeneral(card, visible, slot);
        return node;
    }
    /** 创建一张军令牌 */
    public static createCommand(card: number, visible: boolean = true) {
        const node = this._create();
        node.setCommand(card, visible);
        return node;
    }
    /** 创建一张技能牌 */
    public static createSkill(card: Skill) {
        const node = this._create();
        node.setSkill(card);
        return node;
    }

    protected static _create() {
        if (!this.prefab) {
            this.prefab = Laya.loader.getRes('resources/card/card.lh');
        }
        const node = S.ui.getObjectFromPool(EntityTypeEnum.Card, () => {
            return this.prefab.create() as UICard;
        }) as UICard;
        return node;
    }

    public card: GameCard;
    public cardtags: string[] = [];
    public vcard: VirtualCardData;
    public general: General;
    public general_data: GeneralData;
    private generalSlot?: 'head' | 'deputy';
    public command: number;
    public skill: Skill;

    public set type(value: 'card' | 'general' | 'command') {
        this.getController('type').selectedPage = value;
    }
    public get type() {
        return this.getController('type').selectedPage as
            | 'card'
            | 'general'
            | 'command';
    }

    public refresh(visible: boolean) {
        if (this.type === 'card') {
            if (this.card) this.setCard(this.card, visible);
            if (this.vcard) this.setCard(this.vcard, visible);
        }
        if (this.type === 'general') this.setGeneral(this.general ?? this.general_data, visible, this.generalSlot);
        if (this.type === 'command') this.setCommand(this.command, visible);
    }

    public item: ChooseItemComp;
    public panding_ani: Laya.Spine2DRenderNode;

    /** 在手牌区是否折叠 */
    public flow: boolean = false;

    onAwake(): void {
        this.item = this.getComponent(ChooseItemComp);
        this.panding_ani = this.panding.getComponent(Laya.Spine2DRenderNode);
    }

    /** 设置卡牌 */
    public setCard(
        card: GameCard | VirtualCard | VirtualCardData,
        visible: boolean,
        data: Partial<SourceData> = {}
    ) {
        this.type = 'card';
        this.skill = undefined;
        if (card instanceof GameCard) {
            this.setCardData(
                visible
                    ? Object.assign(
                          {},
                          card.sourceData,
                          card.name === 'aozhan' ? { name: 'aozhan' } : {}
                      )
                    : Object.assign(
                          {},
                          data,
                          !data.name
                              ? card.room?.mode?.name === 'wars'
                                  ? { name: 'backwars' }
                                  : { name: 'back' }
                              : {}
                      )
            );
            this.card = card;
            this.vcard = undefined;
            if (
                (card.name !== card.sourceData.name &&
                    card.name !== 'aozhan') ||
                card.suit !== card.sourceData.suit ||
                card.number !== card.sourceData.number ||
                card.color !== card.sourceData.color
            ) {
                if (visible) {
                    this.setViewAs(card);
                }
            }
        } else if (card instanceof VirtualCard) {
            this.setCardData(visible ? card : data);
            this.vcard = card.vdata;
            if (card.custom?.label) {
                this.setLabel(sgs.getTranslation(card.custom.label));
            }
            this.card = undefined;
        } else {
            this.setCardData(visible ? card : data);
            this.vcard = card;
            if (card.custom?.label) {
                this.setLabel(sgs.getTranslation(card.custom.label));
            }
            this.card = undefined;
        }
    }

    /** 直接根据数据设置卡牌数据 */
    public setCardData(data: Partial<SourceData>) {
        if (this.type !== 'card') return;
        const {
            name = 'back',
            attr = [],
            suit = CardSuit.None,
            color = undefined,
            number = CardNumber.None,
        } = data;
        //name
        if (name === 'backwars') {
            this.card_image.loadImage(
                `resources/card/texture/card/card-back-guozhan.png`
            );
        } else if (name === 'back') {
            this.card_image.loadImage(
                `resources/card/texture/card/card-back.png`
            );
        } else if (attr.includes(CardAttr.Aozhan)) {
            this.card_image.loadImage(
                `${ServerConfig.res_url}/image/cards/aozhan.png`
            );
        } else {
            let _name = sgs.card2datas[name]?.url ?? name;
            if (name === 'sha') {
                if (attr.includes(CardAttr.Fire)) {
                    _name += '_fire';
                }
                if (attr.includes(CardAttr.Thunder)) {
                    _name += '_thunder';
                }
            }
            if (name === 'wuxiekeji') {
                if (attr.includes(CardAttr.Country)) {
                    _name += '_country';
                }
            }
            this.card_image.loadImage(
                `${ServerConfig.res_url}/image/cards/${_name}.png`
            );
        }
        //suit
        if (suit === CardSuit.None) {
            this.suit.texture = undefined;
            if (color === undefined || name.includes('back')) {
                this.color.texture = undefined;
            } else {
                this.color.loadImage(AssetsUrlMapping.color[color]);
            }
        } else {
            this.color.texture = undefined;
            this.suit.loadImage(AssetsUrlMapping.suit[suit]);
        }
        //number
        if (number < 1 || number > 13) {
            this.number.texture = undefined;
        } else {
            const _color =
                color === undefined ||
                color === CardColor.None ||
                color === CardColor.Black
                    ? 'black'
                    : 'red';
            this.number.loadImage(
                `resources/card/texture/card/number/${_color}/${number}.png`
            );
        }
        //transferable
        this.cardtag_hezong.visible = attr.includes(CardAttr.Transferable);
    }

    renderMark(hand_put: boolean = false) {
        if (this.type !== 'card' || !this.card) return;
        this.cardtags.length = 0;
        if (hand_put && !this.cardtags.includes('mark.putup')) {
            this.cardtags.push('mark.putup');
        }
        if (this.card._mark) {
            const count = 2 - this.cardtags.length;
            for (let i = 0; i < count; i++) {
                const key = Object.keys(this.card._mark).find(
                    (v) =>
                        !this.cardtags.includes(v) &&
                        typeof this.card.getMark(v) === 'boolean'
                );
                if (key) {
                    this.cardtags.push(key);
                }
            }
        }
        if (this.cardtags.length >= 2) {
            this.cardtag1.visible = this.cardtag2.visible = true;
            this.tagtext1.text = sgs.getTranslation(this.cardtags[0]);
            this.tagtext2.text = sgs.getTranslation(this.cardtags[1]);
        } else if (this.cardtags.length) {
            this.cardtag1.visible = true;
            this.cardtag2.visible = false;
            this.tagtext1.text = sgs.getTranslation(this.cardtags[0]);
        } else {
            this.cardtag1.visible = this.cardtag2.visible = false;
        }
    }

    /** 设置卡牌的视为属性 */
    public setViewAs(data: Partial<SourceData>) {
        if (data) {
            if (this.type !== 'card') return;
            this.viewas.visible = true;
            const {
                name = '',
                attr = [],
                suit = CardSuit.None,
                color = undefined,
                number = CardNumber.None,
            } = data;
            let attr_text = '';
            if (name === 'sha') {
                if (attr.includes(CardAttr.Thunder)) {
                    attr_text = '雷';
                } else if (attr.includes(CardAttr.Fire)) {
                    attr_text = '火';
                }
            } else if (name === 'wuxiekeji') {
                if (attr.includes(CardAttr.Country)) {
                    attr_text = '国';
                }
            }
            this.viewas.viewas_name.text = `${attr_text}${sgs.getTranslation(
                name
            )}`;
            if (suit === CardSuit.None) {
                this.viewas.viewas_suit.texture = undefined;
            } else {
                this.viewas.viewas_suit.loadImage(AssetsUrlMapping.suit[suit]);
            }
            if (number < 1 || number > 13) {
                this.viewas.viewas_number.texture = undefined;
            } else {
                if (color !== undefined) {
                    const _color =
                        color === CardColor.None ||
                        color === undefined ||
                        color === CardColor.Red
                            ? 'red'
                            : 'black';
                    this.viewas.viewas_number.loadImage(
                        `resources/card/texture/card/number/${_color}/${number}.png`
                    );
                } else {
                    const _color =
                        sgs.utils.getColorBySuit(suit) === CardColor.Red
                            ? 'red'
                            : 'black';
                    this.viewas.viewas_number.loadImage(
                        `resources/card/texture/card/number/${_color}/${number}.png`
                    );
                }
            }
        } else {
            this.viewas.visible = false;
        }
    }

    /** 设置卡牌显示的文本 */
    public setLabel(label: string) {
        this.label.text = label;
    }

    /** 播放卡牌动画 */
    public playAni(type: CardAni) {
        switch (type) {
            case CardAni.None:
                this.panding.visible = false;
                this.pindianlose.visible = false;
                this.pindianwin.visible = false;
                break;
            case CardAni.PrePanding:
                this.panding.visible = true;
                this.panding_ani.play('play', true);
                break;
            case CardAni.PrePandingGood:
                this.panding.visible = true;
                this.panding_ani.play('play2', true);
                break;
            case CardAni.PrePandingBad:
                this.panding.visible = true;
                this.panding_ani.play('play3', true);
                break;
            case CardAni.PandingGood:
                this.panding.visible = true;
                this.panding_ani.play('play4', false);
                this.panding_ani.templet.once(Laya.Event.STOPPED, () => {
                    this.panding.visible = false;
                });
                break;
            case CardAni.PandingBad:
                this.panding.visible = true;
                this.panding_ani.play('play5', false);
                this.panding_ani.templet.once(Laya.Event.STOPPED, () => {
                    this.panding.visible = false;
                });
                break;
            case CardAni.PindianWin:
                this.pindianwin.visible = true;
                this.pindianwin.index = 0;
                this.pindianwin.play();
                this.pindianwin.once(Laya.Event.COMPLETE, () => {
                    this.pindianwin.visible = false;
                });
                break;
            case CardAni.PindianLose:
                this.pindianlose.visible = true;
                this.pindianlose.index = 0;
                this.pindianlose.play();
                this.pindianlose.once(Laya.Event.COMPLETE, () => {
                    this.pindianlose.visible = false;
                });
                break;
        }
    }

    /** 将池传入注册数据，选将与牌桌传入房间实例。两处共用同一套卡面。 */
    public setGeneral(general: General | GeneralData, visible = true, slot?: 'head' | 'deputy') {
        this.type = 'general';
        this.general = general instanceof General ? general : undefined;
        this.general_data = general instanceof General ? undefined : general;
        this.generalSlot = slot;
        this.general_back.visible = !visible || !general;
        if (!visible || !general) return;

        const live = general instanceof General;
        const prefix = sgs.getTranslation(`@prefix:${general.id}`);
        const prefixText = prefix.includes('@prefix:') ? '' : prefix;
        const name = sgs.getTranslation(live ? general.trueName : general.name.split('.').at(-1));
        const length = (prefixText + name).length;
        const size = Math.min(30, Math.floor(124 / Math.max(1, length)));
        this.general_name.fontSize = size;
        this.general_name.setVar('prefix', prefixText).setVar('name',
            length > 4 ? Array.from(name).join('\n') : name);
        const roomVersion = live && general.id.startsWith('diy.')
            ? roomPackLabel(readLayout(general.room?.options?.settings?.keleLayout), general.id)
            : undefined;
        const version = roomVersion ?? sgs.getTranslation(`@version:${general.id}`);
        this.pkgname.visible = version !== `@version:${general.id}`;
        this.pkgname.text = this.pkgname.visible ? version : '';
        const pkg = sgs.getPackage((live ? general.sourceData.packages : general.package).at(0));
        this.pkg_icon.loadImage(
            `${ServerConfig.res_url}/image/icon/${pkg?.icon_url ?? 'StandardGenerals'}.png`
        );
        const image = live ? general.getAssetsUrl('image')
            : (sgs.generalAssets[general.name]?.image ?? 'generals/shibingn/image') + '.png';
        this.general_image.loadImage(`${ServerConfig.res_url}/${image}`);

        const lord = live ? general.isLord() : general.lord;
        const [first, second] = live
            ? [general.kingdom, general.kingdom2]
            : generalKingdoms(general.kingdom);
        const dual = !!second && second !== first;
        const golden = lord || first === 'god' || second === 'god';
        this.border.loadImage(golden
            ? 'resources/card/texture/general/general_border_0.png'
            : 'resources/card/texture/general/general_border.png');
        const icons = 'resources/card/texture/general/kingdom/';
        const badge = lord ? (general.isWars ? 'jun' : first + '2') : first;
        this.kingdom.loadImage(icons + badge + '.png');
        // 第二枚徽章同时受预制件的显示控制器和 visible 控制。
        (this.kingdom2.parent as Laya.GWidget).getController('kingdom').selectedIndex = dual ? 1 : 0;
        this.kingdom2.visible = dual;
        if (dual) {
            this.kingdom2.pos(34, 0);
            this.kingdom2.loadImage(icons + second + '.png');
        }
        this.hps.x = dual ? 70 : 36;
        const kingdom = golden ? 'lord' : dual ? [first, second] : first;
        const hp = Array.isArray(general.hp) ? general.hp[0] : general.hp;
        let hpmax: number, shield: number;
        if (live) {
            const owner = general.area?.player;
            const position = slot ?? (owner?.head === general ? 'head'
                : owner?.deputy === general ? 'deputy' : undefined);
            hpmax = position ? general.slotHpmax(position) : general.hpmax;
            shield = general.shield;
        } else {
            hpmax = Array.isArray(general.hp) ? general.hp[1] : general.hp;
            shield = Array.isArray(general.hp) ? general.hp[2] ?? 0 : 0;
        }
        this.hps.children.slice().forEach(v => v.destroy());
        this.hp_label.visible = hpmax > 5;
        if (hpmax > 5) {
            this.hps.addChild(UIGeneralHp.create(kingdom, general.isWars ? 1 : 0.1));
            this.hp_label.text = `${hp}/${hpmax}`;
        } else {
            for (let i = 0; i < hpmax; i++) {
                this.hps.addChild(UIGeneralHp.create(
                    kingdom,
                    general.isWars ? (i + 1 > hpmax ? 0.5 : 1) : 0.1,
                    i >= hp ? 0.45 : 1
                ));
            }
        }
        this.shield.visible = shield > 0;
        this.shield_label.text = shield.toString();
    }

    public setZhulian(kingdom?: string) {
        if (!kingdom) {
            this.zhulian.visible = false;
            this.zhulian_zi.visible = false;
        } else {
            this.zhulian.visible = true;
            this.zhulian_zi.visible = true;
            this.zhulian.loadImage(
                `resources/card/texture/general/zhulian/icon/${kingdom}.png`
            );
            this.zhulian_zi.loadImage(
                `resources/card/texture/general/zhulian/zi/${kingdom}.png`
            );
        }
    }

    /** 设置军令牌数据 */
    public setCommand(command: number, visible: boolean = true) {
        this.type = 'command';
        this.command = command;
        this.command_back.visible = !visible;
        if (!visible) return;
        if (command >= 80) {
            this.img.visible = false;
            this.miaoji.visible = true;
        } else {
            this.img.visible = true;
            this.miaoji.visible = false;
        }
        this.command_label.text = sgs.getTranslation(`@desc:junling${command}`);
    }

    /** 设置技能牌数据 */
    public setSkill(skill: Skill) {
        this.type = 'card';
        this.card = this.vcard = undefined;
        this.skill = skill;
        this.setCardData({ name: `@${skill.trueName}` });
    }

    onGet(): void {
        Laya.Tween.killAll(this);
        this.timer.clearAll(this);
        this.alpha = 1;
        this.visible = true;
        this.flow = false;
        if (this.item) {
            this.item.setCanClick(true);
            this.item.setSelected(false);
            this.item.onClick(undefined);
        }
    }

    onRet(): void {
        Laya.Tween.killAll(this);
        this.clearTimer(this, this._dispose);
        if (this.item) {
            this.item.onClick(undefined);
            this.item.setCanClick(true);
            this.item.setSelected(false);
            this.item.onLongClick(undefined);
        }
        this.label.text = '';
        this.flow = false;
        this.pos(0, 0);
        this.scale(1, 1);
        this.playAni(CardAni.None);
        this.setViewAs(undefined);
        this.setZhulian(undefined);
        this.cardtag1.visible = false;
        this.cardtag2.visible = false;
        this.cardtag_hezong.visible = false;
        this.card_image.loadImage(`resources/card/texture/card/none.png`);
    }

    destroy(): void {
        S.ui.retObjectFromPool(EntityTypeEnum.Card, this);
    }

    public moveTo(
        x: number,
        y: number,
        bezier: boolean = false,
        dispose: boolean = true
    ) {
        let tween: Laya.Tween;
        if (bezier) {
            const arrs = Bezier.createBezierCurvePoints(
                [this, { x: 953, y: 487 }, { x, y }],
                0.5
            );
            tween = Laya.Tween.create(this)
                .duration(1500)
                .go(null, 0, arrs.length)
                .ease(Laya.Ease.expoOut)
                .onUpdate((tweener) => {
                    let value = Math.floor(tweener.value.get(null));
                    if (value >= arrs.length) {
                        value = arrs.length - 1;
                    }
                    const pos = arrs[value];
                    this.pos(pos.x, pos.y);
                });
        } else {
            tween = Laya.Tween.create(this)
                .duration(600)
                .to('x', x)
                .to('y', y)
                .ease(Laya.Ease.expoOut)
                .onStart(() => {
                    this.pos(this.x, this.y);
                });
        }
        if (dispose) {
            this.timerOnce(bezier ? 1500 : 600, this, this._dispose);
        }
    }

    public _dispose() {
        Laya.Tween.create(this)
            .duration(300)
            .to('alpha', 0)
            .then(() => {
                this.destroy();
            });
    }
}
