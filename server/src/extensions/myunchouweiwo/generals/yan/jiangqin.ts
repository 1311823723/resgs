import { GameCard } from '../../../../core/card/card';
import { CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { TurnEvent, PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const jiangqin = sgs.General({
    name: 'jiangqin',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const jianyi = sgs.Skill({
    name: 'jiangqin.jianyi',
});

jianyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data: TurnEvent) {
            if (this.isOwner(player) && data.player !== player) {
                const drops = room.getHistorys(
                    sgs.DataType.MoveCardEvent,
                    (v) =>
                        v.filter(
                            (d, c) =>
                                d.reason === MoveCardReason.DisCard &&
                                d.toArea === room.discardArea &&
                                c.subtype === CardSubType.Armor &&
                                c.area === room.discardArea
                        ).length > 0,
                    data
                );
                return drops.length > 0;
            }
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = context.cards;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '俭衣',
                                    timebar: room.responseTime,
                                    prompt: '俭衣，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '俭衣',
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            let cards: GameCard[] = [];
            room.getPeriodHistory(data).forEach((v) => {
                if (v.data.is(sgs.DataType.MoveCardEvent)) {
                    v.data.move_datas.forEach((d) => {
                        if (
                            d.reason === MoveCardReason.DisCard &&
                            d.toArea === room.discardArea
                        ) {
                            d.cards.forEach((c) => {
                                if (
                                    c.subtype === CardSubType.Armor &&
                                    c.area === room.discardArea
                                ) {
                                    cards.push(c);
                                }
                            });
                        }
                    });
                }
            });
            if (!cards.length) return;
            context.cards = cards;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResultCards(req);
            await room.obtainCards({
                player: from,
                cards: result,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const shangyi = sgs.Skill({
    name: 'jiangqin.shangyi',
});

shangyi.addEffect(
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
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from && item.hasHandCards();
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `尚义：你可以弃置一张牌并令一名其他角色观看你的手牌`,
                            thinkPrompt: '尚义',
                        },
                    };
                },
                choose_card: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '尚义',
                                    timebar: room.responseTime,
                                    prompt: '尚义：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: '尚义',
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
            if (from.hasHandCards()) {
                await room.watchHandCard({
                    watcher: target,
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
            if (target.hasHandCards()) {
                sgs.DataType.WatchHandData.temp(from, target.getHandCards());
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_card'),
                        context,
                    },
                });
                sgs.DataType.WatchHandData.temp_end(
                    from,
                    target.getHandCards()
                );
                const cards = room.getResultCards(req);
                await room.obtainCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

jiangqin.addSkill(jianyi);
jiangqin.addSkill(shangyi);
