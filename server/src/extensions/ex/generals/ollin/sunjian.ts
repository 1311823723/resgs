import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const sunjian = sgs.General({
    name: 'olex.sunjian',
    kingdom: 'wu',
    hp: [4, 5],
    gender: Gender.Male,
    lord: true,
});

export const yinghun = sgs.Skill({
    name: 'olex.sunjian.yinghun',
});

yinghun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.losshp > 0
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options: CustomString[] = [];
                    if (from.losshp > 1) {
                        options.push({
                            text: 'yinghun.draw',
                            values: [{ type: 'number', value: from.losshp }],
                        });
                        options.push({
                            text: 'yinghun.drop',
                            values: [{ type: 'number', value: from.losshp }],
                        });
                        return {
                            selectors: {
                                player: room.createChoosePlayer({
                                    step: 2,
                                    count: 1,
                                    filter(item, selected) {
                                        return item !== from;
                                    },
                                }),
                                option: room.createChooseOptions({
                                    step: 1,
                                    count: 1,
                                    selectable: options,
                                }),
                            },
                            options: {
                                canCancle: true,
                                showMainButtons: false,
                                prompt: `英魂，请选择一个选项并选择一名其他角色令其执行`,
                                thinkPrompt: `英魂`,
                            },
                        };
                    } else {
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
                                prompt: `英魂，请选择一名其他角色让他摸一张牌，再弃置一张牌`,
                                thinkPrompt: this.name,
                            },
                        };
                    }
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const count = context.count as number;
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 1,
                                count,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `英魂，你需要弃置${count}张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
                req_result,
            } = context;
            let result = req_result.results.option?.result as string[];
            const drawnum = result?.includes('yinghun.draw') ? from.losshp : 1;
            const dropnum = result?.includes('yinghun.drop') ? from.losshp : 1;
            context.count = dropnum;
            return await room.drawCards({
                player: target,
                count: drawnum,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            await room.dropCards({
                player: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const wulie = sgs.Skill({
    name: 'olex.sunjian.wulie',
});

wulie.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) && data.isOwner(player) && player.hp > 0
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
                                count: [1, from.hp],
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `武烈：你可以选择至多${from.hp}名其他角色并失去等量体力，防止他们下次受到伤害`,
                            thinkPrompt: '武烈',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, targets } = context;
            return await room.losehp({
                player: from,
                number: targets.length,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { targets } = context;
            for (const target of targets) {
                await room.addEffect('wulie.delay', target);
            }
        },
    })
);

export const wulie_delay = sgs.TriggerEffect({
    name: 'wulie.delay',
    mark: ['mark.wulie'],
    trigger: EventTriggers.InflictDamage3,
    can_trigger(room, player, data: DamageEvent) {
        return this.isOwner(player) && data.to === player;
    },
    async cost(room, data: DamageEvent, context) {
        await data.prevent();
        await this.removeSelf();
        return;
    },
});

sunjian.addSkill(yinghun);
sunjian.addSkill(wulie);

sgs.loadTranslation({
    ['mark.wulie']: '武烈',
});
