import { CardPut, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const bulianshi = sgs.General({
    name: 'bulianshi',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const anxu = sgs.Skill({
    name: 'bulianshi.anxu',
});

anxu.addEffect(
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
                                count: 2,
                                filter(item, selected) {
                                    if (from === item) return false;
                                    if (selected.length !== 0) {
                                        return (
                                            selected[0].getHandCards()
                                                .length !==
                                            item.getHandCards().length
                                        );
                                    }
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `安恤：你可以选择两名其他角色，令手牌数较少的角色获得另一名角色的一张手牌`,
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
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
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
            const {
                from,
                targets: [target1, target2],
            } = context;
            if (target1 && target2) {
                const hand1 = target1.getHandCards().length;
                const hand2 = target2.getHandCards().length;
                if (hand1 > hand2) {
                    context.targets = [target2, target1];
                }
                if (hand1 < hand2) {
                    context.targets = [target1, target2];
                }
                const req = await room.doRequest({
                    player: context.targets.at(0),
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                return await room.obtainCards({
                    player: context.targets.at(0),
                    cards,
                    movetype: CardPut.Up,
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
            const card = cost.getCard((d, c) => true);
            if (card && card.suit !== CardSuit.Spade) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const zhuiyi = sgs.Skill({
    name: 'bulianshi.zhuiyi',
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
    ['@anxu']: '安恤：是否令{0}摸一张牌',
});
