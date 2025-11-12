import { EventTriggers } from '../../../../core/event/triggers';
import { UseSkillEvent } from '../../../../core/event/types/event.skill';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const wangping = sgs.General({
    name: 'wangping',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const feijun = sgs.Skill({
    name: 'wangping.feijun',
});

feijun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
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
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `飞军：你可以弃置一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item.getHandCards().length >
                                            from.getHandCards().length ||
                                        item.getEquipCards().length >
                                            from.getEquipCards().length
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `飞军：请选择一名角色`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose2: () => {
                    const handles = ['feijun.give', 'feijun.drop'];
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: handles,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: `飞军：请选择一项`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose_give: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `飞军：请交出一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose_drop: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selectable: target.getEquipCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `飞军：请弃置一张装备区里的牌`,
                            thinkPrompt: this.name,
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
            const { from, cards } = context;
            const req_target = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req_target).at(0);
            if (target) {
                context.targets = [target];
                room.directLine(from, [target]);
                let handle: string;
                if (
                    target.getHandCards().length > from.getHandCards().length &&
                    target.getEquipCards().length > from.getEquipCards().length
                ) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose2'),
                            context,
                        },
                    });
                    handle = room.getResult(req, 'option').result.at(0);
                } else if (
                    target.getHandCards().length > from.getHandCards().length
                ) {
                    handle = 'feijun.give';
                } else if (
                    target.getEquipCards().length > from.getEquipCards().length
                ) {
                    handle = 'feijun.drop';
                }

                if (handle === 'feijun.give') {
                    const req = await room.doRequest({
                        player: target,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_give'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req);
                    await room.giveCards({
                        from: target,
                        to: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                }
                if (handle === 'feijun.drop') {
                    const req = await room.doRequest({
                        player: target,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_drop'),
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
                }
            }
        },
    })
);

export const binglue = sgs.Skill({
    name: 'wangping.binglue',
});

binglue.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.BeEffect,
        can_trigger(room, player, data: UseSkillEvent) {
            if (
                this.isOwner(player) &&
                data.use_skill.skill &&
                data.use_skill.skill.name === 'wangping.feijun'
            ) {
                const target = data.context.targets.at(0);
                return target && !target.hasMark('mark.binglue');
            }
        },
        async effect(room, data: UseSkillEvent, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
            data.context.targets.at(0)?.setMark('mark.binglue', true);
        },
    })
);

wangping.addSkill(feijun);
wangping.addSkill(binglue);

sgs.loadTranslation({
    ['feijun.give']: '交给你一张牌',
    ['feijun.drop']: '弃置装备区的牌',
});
