import { CardPut, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const jianggan = sgs.General({
    name: 'wars.jianggan',
    kingdom: 'wei',
    hp: 1.5,
    gender: Gender.Male,
    isWars: true,
});

export const daoshu = sgs.Skill({
    name: 'wars.jianggan.daoshu',
});

daoshu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = [
                        CardSuit.Spade,
                        CardSuit.Heart,
                        CardSuit.Club,
                        CardSuit.Diamond,
                    ].map((v) => {
                        return `suit${v}`;
                    });
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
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
                            showMainButtons: false,
                            prompt: '盗书：你可以声明一个花色并获得一名其他角色的一张手牌',
                            thinkPrompt: '盗书',
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '盗书',
                                    timebar: room.responseTime,
                                    prompt: '盗书：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '盗书',
                        },
                    };
                },
                choose2: () => {
                    const from = context.from;
                    const suit = context.suit;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    return item.suit !== suit;
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: '盗书：请交出一张牌',
                            thinkPrompt: '盗书',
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
            const card = room.getResultCards(req).at(0);
            return await room.obtainCards({
                player: from,
                cards: [card],
                movetype: CardPut.Up,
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
            const card = cost.getCard((v) => true);
            const result = context.req_result.results.option.result.at(
                0
            ) as string;
            const suit = Number(result.at(-1));
            if (card) {
                if (suit === card.suit) {
                    await room.damage({
                        from,
                        to: target,
                        source: data,
                        reason: this.name,
                    });
                } else if (
                    from.getHandCards().find((v) => v.suit !== card.suit)
                ) {
                    this.setInvalids(this.name, true);
                    context.suit = card.suit;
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
                        movetype: CardPut.Up,
                        source: data,
                        reason: this.name,
                    });
                } else {
                    this.setInvalids(this.name, true);
                    await room.showCards({
                        player: from,
                        cards: from.getHandCards(),
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseStart,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

export const weicheng = sgs.Skill({
    name: 'wars.jianggan.weicheng',
});

weicheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                player.getHandCards().length < player.hp &&
                data.has_filter((d, c) => {
                    if (d.fromArea === player.handArea) {
                        if (d.player !== player) {
                            return d.reason === MoveCardReason.Obtain;
                        }
                        if (d.player === player) {
                            return d.reason === MoveCardReason.Give;
                        }
                    }
                })
            );
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

jianggan.addSkill(daoshu);
jianggan.addSkill(weicheng);
