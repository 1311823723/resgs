import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const yanrou = sgs.General({
    name: 'yanrou',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const choutao = sgs.Skill({
    name: 'yanrou.choutao',
});

choutao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: [EventTriggers.AssignTargeted, EventTriggers.BecomeTargeted],
        can_trigger(room, player, data: UseCardEvent) {
            if (this.isOwner(player) && data.card && data.card.name === 'sha') {
                if (data.trigger === EventTriggers.AssignTargeted) {
                    return data.from === player;
                }
                if (data.trigger === EventTriggers.BecomeTargeted) {
                    return data.current?.target === player;
                }
            }
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '仇讨',
                                    timebar: room.responseTime,
                                    prompt: '仇讨，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '仇讨',
                        },
                    };
                },
            };
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.from],
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { from } = context;
            await data.targetCantResponse([data.current.target]);
            if (data.from === from) {
                from.reduceMark('__sha_times', 1);
            }
        },
    })
);

export const xiangshu = sgs.Skill({
    name: 'yanrou.xiangshu',
});

xiangshu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                room.hasHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.from === player && v.number > 0,
                    room.currentTurn
                )
            );
        },
        context(room, player, data) {
            let count = 0;
            room.getHistorys(
                sgs.DataType.DamageEvent,
                (v) => v.from === player,
                room.currentTurn
            ).forEach((v) => {
                count += v.number;
            });
            return {
                count: Math.min(count, 5),
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item.losshp > 0;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `襄戍：你可以选择一名已受伤的角色，让他摸${count}张牌并回复${count}点体力`,
                            thinkPrompt: '襄戍',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
                count = 0,
            } = context;
            return await room.drawCards({
                player: target,
                count,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                targets: [target],
                count = 0,
            } = context;
            await room.recoverhp({
                player: target,
                number: count,
                source: data,
                reason: this.name,
            });
        },
    })
);

yanrou.addSkill(choutao);
yanrou.addSkill(xiangshu);
