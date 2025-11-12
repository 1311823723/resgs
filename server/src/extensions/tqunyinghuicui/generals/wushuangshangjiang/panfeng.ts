import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const panfeng = sgs.General({
    name: 'panfeng',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const kuangfu = sgs.Skill({
    name: 'panfeng.kuangfu',
});

kuangfu.addEffect(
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
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item.hasCanDropCards(
                                        'e',
                                        from,
                                        1,
                                        'panfeng.kuangfu'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `狂斧：你可以弃置一名角色装备区里的一张牌，然后视为使用一张无距离限制的【杀】`,
                            thinkPrompt: '狂斧',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getEquipCards(),
                                data_rows: target.getCardsToArea('e'),
                                windowOptions: {
                                    title: '狂斧',
                                    timebar: room.responseTime,
                                    prompt: '狂斧，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '狂斧',
                        },
                    };
                },
                target_limit: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardTimesLimit: true,
                                excluesCardDistanceLimit: true,
                            }),
                        },
                    };
                },
                choose2: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 2,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `狂斧，你需要弃置两张手牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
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
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            let use: UseCardEvent;
            if (
                from.canUseCard({ name: 'sha' }, undefined, this.name, {
                    excluesCardDistanceLimit: true,
                })
            ) {
                use = (await room.preUseCard({
                    from: from,
                    card: room.createVirtualCardByNone('sha'),
                    targetSelector: {
                        selectorId: this.getSelectorName('target_limit'),
                        context,
                    },
                    reqOptions: {
                        canCancle: false,
                    },
                    source: data,
                    reason: this.name,
                })) as UseCardEvent;
            }
            const is_damage =
                use &&
                room.hasHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.from === from && v.channel === use.card,
                    use
                );
            if (is_damage && target === from) {
                await room.drawCards({
                    player: from,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
            if (!is_damage && target !== from) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose2'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

panfeng.addSkill(kuangfu);
