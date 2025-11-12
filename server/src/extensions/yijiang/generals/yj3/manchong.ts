import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const manchong = sgs.General({
    name: 'manchong',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const junxing = sgs.Skill({
    name: 'manchong.junxing',
});

junxing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [1, -1],
                                selectable: from.getHandCards(),
                            }),
                            target: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `峻刑，你可以弃置任意张手牌并选择一名其他角色，他弃置不同类别的一张手牌或翻面并摸等量的张牌`,
                            thinkPrompt: `峻刑`,
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const count = context.count;
                    const cards = context.cards;
                    return {
                        selectors: {
                            card: room.createDropCards(
                                target,
                                {
                                    step: 1,
                                    count: 1,
                                    selectable: target.getHandCards(),
                                    filter(item, selected) {
                                        return !cards.find(
                                            (v) => v.type === item.type
                                        );
                                    },
                                },
                                false
                            ),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `峻刑，你需要弃置一张牌，或点击取消摸${count}张牌并翻面`,
                            thinkPrompt: `峻刑`,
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
            const cost = context.cost as MoveCardEvent;
            const count = cost.getMoveCount();
            context.count = count;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            if (req?.result?.cancle) {
                await room.skip({
                    player: target,
                    source: data,
                    reason: this.name,
                });
                await room.drawCards({
                    player: target,
                    count,
                    source: data,
                    reason: this.name,
                });
            } else {
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const yuce = sgs.Skill({
    name: 'manchong.yuce',
});

yuce.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.InflictDamaged,
        auto_directline: 1,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                player === data.to &&
                player.hasHandCards()
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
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
                            prompt: '御策：你可以展示一张手牌让伤害来源选择弃置牌或让你回复1点体力',
                            thinkPrompt: '御策',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const card = context.cards.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                                filter(item, selected) {
                                    return item.type !== card?.type;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `御策，你需要弃置一张手牌，或者点击取消令${from.gameName}回复1点体力`,
                            thinkPrompt: '御策',
                        },
                    };
                },
            };
        },
        context(room, player, data: DamageEvent) {
            return {
                targets: [data.from],
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.showCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const from = context.from;
            const target = context.targets.at(0);
            if (target) {
                const req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                if (cards.length) {
                    await room.dropCards({
                        player: target,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                } else {
                    await room.recoverhp({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

manchong.addSkill(junxing);
manchong.addSkill(yuce);
