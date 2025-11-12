import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const bulianshi = sgs.General({
    name: 'ex.bulianshi',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const anxu = sgs.Skill({
    name: 'ex.bulianshi.anxu',
});

anxu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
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
                                count: 2,
                                filter(item, selected) {
                                    if (from === item) return false;
                                    if (selected.length !== 0) {
                                        return item.hasCardsInArea();
                                    }
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `安恤：你可以选择两名其他角色，令前者获得后者的一张牌`,
                            thinkPrompt: `安恤`,
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(1);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '安恤',
                                    timebar: room.responseTime,
                                    prompt: '安恤，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '安恤',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, targets } = context;
            if (targets.length >= 2) {
                const req = await room.doRequest({
                    player: targets.at(0),
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                return await room.obtainCards({
                    player: targets.at(0),
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target1, target2],
            } = context;
            const cost = context.cost as MoveCardEvent;
            if (!cost.has_filter((d, c) => d.fromArea === target2.equipArea)) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
            let player: GamePlayer;
            const hand1 = target1.getHandCards().length;
            const hand2 = target2.getHandCards().length;
            if (hand1 > hand2) player = target2;
            if (hand1 < hand2) player = target1;
            if (player) {
                await room.chooseYesOrNo(
                    from,
                    {
                        prompt: {
                            text: '@ex.anxu',
                            values: [
                                { type: 'player', value: player.playerId },
                            ],
                        },
                        thinkPrompt: this.name,
                    },
                    async () => {
                        await room.drawCards({
                            player,
                            source: data,
                            reason: this.name,
                        });
                    }
                );
            }
        },
    })
);

export const zhuiyi = sgs.Skill({
    name: 'ex.bulianshi.zhuiyi',
});

zhuiyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.Death,
        can_trigger(room, player, data: DieEvent) {
            return this.isOwner(player) && data.player === player;
        },
        context(room, player, data: DieEvent) {
            return {
                targets: [data.killer],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from && item !== target;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `追忆：你可以选择一名除杀死你外的其他角色，他摸三张牌并回复1点体力`,
                            thinkPrompt: `追忆`,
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
            return await room.drawCards({
                player: target,
                count: 3,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            await room.recoverhp({
                player: target,
                source: data,
                reason: this.name,
            });
        },
    })
);

bulianshi.addSkill(anxu);
bulianshi.addSkill(zhuiyi);

sgs.loadTranslation({
    ['@ex.anxu']: '安恤：是否令{0}摸一张牌',
});
