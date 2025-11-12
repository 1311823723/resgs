import { CardSubType, VirtualCardData } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const dongyun = sgs.General({
    name: 'dongyun',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const bingzheng = sgs.Skill({
    name: 'dongyun.bingzheng',
});

bingzheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseEnd,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item.hp !== item.getHandCards().length
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秉正：你可以选择一名手牌数和体力值不相等的角色，令他摸一张牌或弃置一张手牌`,
                            thinkPrompt: '秉正',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const count = context.count;
                    const options = ['bingzheng.draw', 'bingzheng.drop'];
                    if (
                        !target.hasCanDropCards(
                            'h',
                            target,
                            1,
                            'dongyun.bingzheng'
                        )
                    ) {
                        options[1] = '!' + options[1];
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: `秉正：请选择一项令${target.gameName}执行`,
                            thinkPrompt: `秉正`,
                        },
                    };
                },
                choose1: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `秉正：请弃置一张手牌`,
                            thinkPrompt: '秉正',
                        },
                    };
                },
                choose2: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秉正：你可以将交给${target.gameName}一张牌`,
                            thinkPrompt: '秉正',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = (await room.getResult(req, 'option')
                .result) as string[];
            if (result.includes('bingzheng.draw')) {
                return await room.drawCards({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('bingzheng.drop')) {
                const req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose1'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                return await room.dropCards({
                    player: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (target.hp === target.getHandCards().length) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose2'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.giveCards({
                    from,
                    to: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const sheyan = sgs.Skill({
    name: 'dongyun.sheyan',
});

sheyan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.BecomeTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.subtype === CardSubType.InstantScroll &&
                data.current?.target === player
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                useFrom: data.from.playerId,
                card: data.card.vdata,
                reason: data.reason,
                targets: data.targets,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const useFrom = room.getPlayer(context.useFrom);
                    const _card = context.card as VirtualCardData;
                    const targets = context.targets;
                    const card = room.createVirtualCardByData(
                        _card,
                        false,
                        false
                    );
                    const reason = context.reason;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    if (targets.includes(item)) {
                                        return targets.length > 1;
                                    } else {
                                        return (
                                            useFrom &&
                                            useFrom.canUseCard(
                                                card,
                                                [item],
                                                reason,
                                                {
                                                    excluesCardDistanceLimit:
                                                        true,
                                                    excluesCardLimit:
                                                        card.name ===
                                                        'wuzhongshengyou',
                                                }
                                            )
                                        );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `舍宴：你可以${
                                targets.length > 1 ? '令一个目标无效或' : ''
                            }增加一个目标`,
                            thinkPrompt: '舍宴',
                        },
                    };
                },
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (data.targets.includes(target)) {
                return await data.invalidTargets([target]);
            } else {
                data.addTarget(target);
                return true;
            }
        },
    })
);
dongyun.addSkill(bingzheng);
dongyun.addSkill(sheyan);

sgs.loadTranslation({
    ['bingzheng.draw']: '摸一张牌',
    ['bingzheng.drop']: '弃置一张手牌',
});
