import { Area } from '../../../core/area/area';
import { AreaType } from '../../../core/area/area.type';
import { GameCard } from '../../../core/card/card';
import {
    CardSubType,
    CardSuit,
    CardType,
    VirtualCardData,
} from '../../../core/card/card.types';
import { VirtualCard } from '../../../core/card/vcard';
import { EventTriggers } from '../../../core/event/triggers';
import { MoveCardEvent } from '../../../core/event/types/event.move';
import { PhaseEvent } from '../../../core/event/types/event.turn';
import {
    NeedUseCardData,
    UseCardEvent,
} from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { GamePlayer } from '../../../core/player/player';
import { SkillTag, StateEffectType } from '../../../core/skill/skill.types';

export const guanyu = sgs.General({
    name: 'wumiao.guanyu',
    kingdom: 'shu',
    hp: 5,
    gender: Gender.Male,
});

export const juewu = sgs.Skill({
    name: 'wumiao.guanyu.juewu',
});

juewu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard3,
        can_trigger(room, player, data: NeedUseCardData) {
            if (this.isOwner(player) && player.hasHandCards()) {
                const uses = this.getMark<string[]>('juewu_use') ?? [];
                const canuses = room.cardNames.filter(
                    (v) =>
                        sgs.utils.isDamageCard(v) &&
                        !uses.includes(v) &&
                        data.has(v, 0)
                );
                return canuses.length > 0;
            }
        },
        context(room, player, data: NeedUseCardData) {
            const uses = this.getMark<string[]>('juewu_use') ?? [];
            const viewas = room.cardNames.filter(
                (v) =>
                    sgs.utils.isDamageCard(v) &&
                    !uses.includes(v) &&
                    data.has(v, 0)
            );
            if (
                player.canUseCard(
                    { name: 'shuiyanqijun_sp' },
                    undefined,
                    this.name
                ) &&
                !uses.includes('shuiyanqijun_sp')
            ) {
                viewas.push('shuiyanqijun_sp');
            }
            return {
                canuses: data.cards,
                viewas,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const canuses = context.canuses as {
                        name: string;
                        method?: number;
                    }[];
                    const viewas = context.viewas as string[];
                    let vcards: VirtualCard[] = [];
                    viewas.forEach((v) => {
                        if (canuses.find((c) => c.name === v)) {
                            vcards.push(
                                room.createVirtualCard(
                                    v,
                                    [],
                                    undefined,
                                    true,
                                    false
                                )
                            );
                        }
                    });
                    vcards.forEach((v, i) => {
                        v.custom.method = 1;
                        v.custom.canuse = from.canUseCard(
                            v,
                            undefined,
                            this.name
                        );
                    });
                    return {
                        selectors: {
                            vcard: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vcards.map((v) => v.vdata),
                                filter(item, selected) {
                                    return item.custom.canuse;
                                },
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                        this._use_or_play_vcard.clearSubCard();
                                        this._use_or_play_vcard.addSubCard(
                                            this.selectors.card
                                                .result as GameCard[]
                                        );
                                        this._use_or_play_vcard.set();
                                    }
                                },
                            }),
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.number === 2;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `绝武，你可以将一张点数为2的牌当任意伤害牌使用`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const uses = this.getMark<string[]>('juewu_use') ?? [];
            uses.push(data.card.name);
            this.setMark('juewu_use', uses);
            return true;
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.removeMark('juewu_use');
                },
            },
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (!room.cards.find((v) => v.name === 'shuiyanqijun_sp')) {
                        await room.createGameCard(
                            {
                                id: '00_shuiyanqijun_sp',
                                name: 'shuiyanqijun_sp',
                                suit: CardSuit.Spade,
                                number: 1,
                                attr: [],
                                derived: true,
                                package: 'ExtraCards',
                            },
                            room.treasuryArea,
                            true
                        );
                    }
                },
            },
        ],
    })
);

juewu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.has_filter(
                    (d, c) =>
                        (d.fromArea.type == AreaType.Hand ||
                            d.fromArea.type === AreaType.Equip) &&
                        d.fromArea.player !== player &&
                        d.toArea === player.handArea
                )
            );
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const cards = data.getCards(
                (d, c) =>
                    (d.fromArea.type == AreaType.Hand ||
                        d.fromArea.type === AreaType.Equip) &&
                    d.fromArea.player !== from &&
                    d.toArea === from.handArea
            );
            cards.forEach((v) => {
                v.setMark('mark.wm.juewu', true);
            });
            return true;
        },
    })
);

juewu.addEffect(
    sgs.StateEffect({
        [StateEffectType.Regard_CardData](card, property, source) {
            if (
                card.area === this.player.handArea &&
                card.hasMark('mark.wm.juewu') &&
                property === 'number'
            ) {
                return 2;
            }
        },
    })
);

export const wuyou = sgs.Skill({
    name: 'wumiao.guanyu.wuyou',
    global(room, to) {
        return this.player !== to;
    },
});

wuyou.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.player && data.isOwner(player) && this.player;
        },
        context(room, player, data) {
            return {
                targets: [this.player],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `武佑：你可以将一张牌交给${target.gameName}`,
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `武佑：请将一张牌交给${from.gameName}`,
                        },
                    };
                },
                declare_card: () => {
                    const vcards: VirtualCardData[] = [];
                    const names = context.names as string[];
                    names.forEach((v) => {
                        vcards.push(...room.createVData({ name: v }, false));
                    });
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vcards,
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '武佑',
                                    timebar: room.responseTime,
                                    prompt: '武佑：你可以声明一个牌名并交出一张牌，该牌视为你选择的牌名且无距离和次数限制',
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            thinkPrompt: `武佑`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            await room.giveCards({
                from,
                to: this.player,
                cards,
                source: data,
                reason: this.name,
            });
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.chooseYesOrNo(
                this.player,
                {
                    prompt: '@wuyou',
                    thinkPrompt: '武佑',
                },
                async () => {
                    //生成5个牌名
                    const names: string[] = sgs.utils
                        .shuffle(
                            room.cardNames.filter(
                                (v) =>
                                    sgs.utils.getCardType(v) !== CardType.Equip
                            )
                        )
                        .slice(0, 4);
                    names.push('shuiyanqijun_sp');
                    context.names = names;
                    const req = await room.doRequest({
                        player: this.player,
                        get_selectors: {
                            selectorId: this.getSelectorName('declare_card'),
                            context,
                        },
                    });
                    const result = room
                        .getResult(req, 'card')
                        .result.at(0) as VirtualCardData;
                    const name = result && result.name;
                    if (!name) return;
                    const req_card = await room.doRequest({
                        player: this.player,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req_card);
                    await room.giveCards({
                        from: this.player,
                        to: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });

                    const card = cards.at(0);
                    if (card && card.area === from.handArea) {
                        card.setMark('mark.wm.wuyou', name);
                    }
                }
            );
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (!room.cards.find((v) => v.name === 'shuiyanqijun_sp')) {
                        await room.createGameCard(
                            {
                                id: '00_shuiyanqijun_sp',
                                name: 'shuiyanqijun_sp',
                                suit: CardSuit.Spade,
                                number: 1,
                                attr: [],
                                derived: true,
                                package: 'ExtraCards',
                            },
                            room.treasuryArea,
                            true
                        );
                    }
                },
            },
        ],
    })
);

wuyou.addEffect(
    sgs.StateEffect({
        [StateEffectType.TargetMod_PassTimeCheck](from, card, target) {
            if (!target || card.custom.check) {
                return !!from
                    .getHandCards()
                    .find((v) => v.hasMark('mark.wm.wuyou'));
            }
            return (
                card &&
                card.subcards.length === 1 &&
                card.subcards.at(0).hasMark('mark.wm.wuyou')
            );
        },
        [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
            return (
                card &&
                card.subcards.length === 1 &&
                card.subcards.at(0).hasMark('mark.wm.wuyou')
            );
        },
        [StateEffectType.Regard_CardData](card, property, source) {
            if (
                card.area.type === AreaType.Hand &&
                property === 'name' &&
                card.hasMark('mark.wm.wuyou')
            ) {
                return card.getMark('mark.wm.wuyou') ?? 'sha';
            }
        },
    })
);

export const yixian = sgs.Skill({
    name: 'wumiao.guanyu.yixian',
});

yixian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = ['yixian.field', 'yixian.discard'];
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `义贤，你可以选择一个区域获得其中所有装备牌`,
                            thinkPrompt: `义贤`,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('yixian.field')) {
                const cards = room
                    .getOnFieldCards()
                    .filter((v) => v.type === CardType.Equip);
                const players = new Map<GamePlayer, number>();
                cards.forEach((v) => {
                    if (v.area && v.area.player) {
                        players.set(
                            v.area.player,
                            (players.get(v.area.player) ?? 0) + 1
                        );
                    }
                });
                await room.obtainCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
                await room.chooseYesOrNo(
                    from,
                    {
                        prompt: '@yixian',
                        thinkPrompt: '义贤',
                    },
                    async () => {
                        for (const [player, count] of players) {
                            await room.drawCards({
                                player,
                                count,
                                source: data,
                                reason: this.name,
                            });
                            await room.recoverhp({
                                player,
                                source: data,
                                reason: this.name,
                            });
                        }
                    }
                );
            }
            if (result.includes('yixian.discard')) {
                const cards = room.discardArea.cards.filter(
                    (v) => v.type === CardType.Equip
                );
                await room.obtainCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

guanyu.addSkill(juewu);
guanyu.addSkill(wuyou);
guanyu.addSkill(yixian);

sgs.loadTranslation({
    ['mark.wm.juewu']: '绝武',
    ['@wuyou']: '武佑：是否声明一个牌名并交还一张手牌',
    ['mark.wm.wuyou']: '武佑',
    ['yixian.field']: '场上',
    ['yixian.discard']: '弃牌堆',
    ['@yixian']: '是否令被你获得牌的角色摸牌并回复1点体力',
});
