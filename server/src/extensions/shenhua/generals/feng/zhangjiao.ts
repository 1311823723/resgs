import { CardSuit, CardColor } from '../../../../core/card/card.types';
import { DamageType } from '../../../../core/event/event.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardToCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const zhangjiao = sgs.General({
    name: 'zhangjiao',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
    lord: true,
});

export const leiji = sgs.Skill({
    name: 'zhangjiao.leiji',
});

leiji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardToCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.name === 'shan'
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '雷击：你可以选择一名其他角色判定，如果是黑桃，对他造成2点雷电伤害',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
            } = context;
            return await room.judge({
                player: target,
                isSucc(result) {
                    return result.suit === CardSuit.Spade;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;
            if (judge.success) {
                await room.damage({
                    from,
                    to: target,
                    number: 2,
                    damageType: DamageType.Thunder,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

leiji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.CardBePlay,
        can_trigger(room, player, data: PlayCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.name === 'shan'
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '雷击：你可以选择一名其他角色判定，如果是黑桃，对他造成2点雷电伤害',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
            } = context;
            return await room.judge({
                player: target,
                isSucc(result) {
                    return result.suit === CardSuit.Spade;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;
            if (judge.success) {
                await room.damage({
                    from,
                    to: target,
                    number: 2,
                    damageType: DamageType.Thunder,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const guidao = sgs.Skill({
    name: 'zhangjiao.guidao',
});

guidao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.JudgeResult1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const skill = this;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return (
                                        item.color === CardColor.Black &&
                                        from.canPlayCard(
                                            room.createVirtualCardByOne(
                                                item,
                                                false
                                            ),
                                            skill.name
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `鬼道：你可以打出一张牌替换判定牌`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.JudgeEvent) &&
                player.hasCardsInArea()
            );
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const play = room.createVirtualCardByOne(cards.at(0));
            return await room.playcard({
                from,
                card: play,
                source: data,
                reason: this.name,
                notMoveHandle: true,
                skill: this,
            });
        },
        async effect(room, data: JudgeEvent, context) {
            const { from } = context;
            const play = context.cost as PlayCardEvent;
            if (play.card.subcards.length === 0) return;
            await room.obtainCards({
                player: from,
                cards: [data.card],
                source: data,
                reason: this.name,
            });
            await data.setCard(play.card.subcards[0]);
        },
    })
);

export const huangtian = sgs.Skill({
    name: '~zhangjiao.huangtian',
    global(room, to) {
        return this.player !== to && to.kingdom === 'qun';
    },
});

huangtian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.player &&
                !this.isOwner(player) &&
                player.kingdom === 'qun' &&
                data.isOwner(player)
            );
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
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    return (
                                        item.name === 'shan' ||
                                        item.name === 'shandian'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `黄天：你可以将一张【闪】或【闪电】交给${this.player.gameName}`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.giveCards({
                from,
                to: this.player,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhangjiao.addSkill(leiji);
zhangjiao.addSkill(guidao);
zhangjiao.addSkill(huangtian);
