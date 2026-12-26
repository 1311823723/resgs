import { GameCard } from '../../../../core/card/card';
import { CardType, VirtualCardData } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import {
    NeedUseCardData,
    PreUseCardData,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const zhugeke = sgs.General({
    name: 'zhugeke',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const duwu = sgs.Skill({
    name: 'zhugeke.duwu',
});

duwu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [0, -1],
                                selectable: from.getSelfCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    const count =
                                        this.selectors.card.result?.length ?? 0;
                                    return (
                                        from.rangeOf(item) &&
                                        item.inthp === count
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `黩武：你可以选择任意张牌并选择一名你攻击范围内有等量体力值的其他角色，对他造成1点伤害`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const damage = await room.damage({
                from,
                to: target,
                source: data,
                reason: this.name,
            });
            if (
                room.hasHistorys(
                    sgs.DataType.DyingEvent,
                    (v) => v.player === target && v.getDamage() === damage
                ) &&
                target.alive
            ) {
                await room.losehp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                this.setInvalids(this.name, true);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

export const aocai = sgs.Skill({
    name: 'zhugeke.aocai',
});

aocai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.NeedUseCard1,
        can_trigger(room, player, data: NeedUseCardData) {
            if (this.isOwner(player) && !player.inturn) {
                return (
                    data.from === player &&
                    room.cardNamesToType
                        .get(CardType.Basic)
                        .filter((v) => data.has(v)).length > 0
                );
            }
        },
        context(room, player, data: NeedUseCardData) {
            return {
                canuses: data.cards,
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const canuses = (
                        (context.canuses ?? []) as {
                            name: string;
                            method?: number;
                        }[]
                    ).filter(
                        (v) => sgs.utils.getCardType(v.name) === CardType.Basic
                    );
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                                filter(item, selected) {
                                    return (
                                        !!canuses.find(
                                            (v) => v.name === item.name
                                        ) &&
                                        from.canUseCard(
                                            room.createVirtualCardByOne(
                                                item,
                                                false
                                            )
                                        )
                                    );
                                },
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByOne(
                                                item,
                                                false
                                            );
                                        this._use_or_play_vcard.custom.method =
                                            canuses.find(
                                                (v) => v.name === item.name
                                            )?.method ?? 1;
                                    }
                                },
                            }),
                        },
                    };
                },
            };
        },
        async effect(room, data: NeedUseCardData, context) {
            const { from } = context;
            const cards = await room.getNCards(room.options.settings.datamode === 'wars_kele' || from.hasHandCards() ? 2 : 4);
            sgs.DataType.WatchHandData.temp(from, cards);
            context.cards = cards;
            data.used = (await room.preUseCard(
                Object.assign(
                    {
                        from,
                        can_use_cards: data.cards,
                        cardSelector: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                        reqOptions: {
                            canCancle: true,
                            prompt: `@aocai`,
                            thinkPrompt: this.name,
                        },
                    },
                    data.copy()
                )
            )) as any;
            sgs.DataType.WatchHandData.temp(from, cards);
        },
    })
);

aocai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.NeedPlayCard1,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (this.isOwner(player) && !player.inturn) {
                return (
                    data.from === player &&
                    room.cardNamesToType
                        .get(CardType.Basic)
                        .filter((v) => data.has(v)).length > 0
                );
            }
        },
        context(room, player, data: NeedPlayCardData) {
            return {
                canuses: data.cards,
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const canusecard = context.can_play_cards as string[];
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                                filter(item, selected) {
                                    return (
                                        canusecard.includes(item.name) &&
                                        from.canPlayCard(
                                            room.createVirtualCardByOne(
                                                item,
                                                false
                                            ),
                                            'zhugeke.aocai'
                                        )
                                    );
                                },
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByOne(
                                                item,
                                                false
                                            );
                                    }
                                },
                            }),
                        },
                    };
                },
            };
        },
        async effect(room, data: NeedPlayCardData, context) {
            const { from } = context;
            const cards = await room.getNCards(room.options.settings.datamode === 'wars_kele' || from.hasHandCards() ? 2 : 4);
            sgs.DataType.WatchHandData.temp(from, cards);
            context.cards = cards;
            context.can_play_cards = data.cards;
            data.played = (await room.prePlayCard({
                from,
                can_play_cards: data.cards,
                source: data,
                reason: this.name,
                cardSelector: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    showMainButtons: true,
                    prompt: `@aocai`,
                    thinkPrompt: this.name,
                },
            })) as any;
            sgs.DataType.WatchHandData.temp(from, cards);
        },
    })
);

zhugeke.addSkill(duwu);
zhugeke.addSkill(aocai);
