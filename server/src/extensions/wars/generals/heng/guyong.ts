import { CardPut, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';

export const guyong = sgs.General({
    name: 'xl.guyong',
    kingdom: 'wu',
    hp: 1.5,
    gender: Gender.Male,
    isWars: true,
});

export const lifu = sgs.Skill({
    name: 'xl.guyong.lifu',
});
lifu.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            const skill = this;
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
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
                            prompt: `礼辅：你可以令一名其他角色弃置两张牌并交给其牌堆顶的两张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createDropCards(target, {
                                step: 1,
                                count: 2,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `礼辅：请弃置两张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player, Phase.Play);
        },
        async cost(room, data, context) {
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
            return await room.dropCards({
                player: target,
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
            const cards = await room.getNCards(2);
            await room.puto({
                player: from,
                cards,
                toArea: room.processingArea,
                puttype: CardPut.Down,
                cardVisibles: [from],
                moveVisibles: [from],
                source: data,
                reason: this.name,
            });
            await room.giveCards({
                from,
                to: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const yanzhong = sgs.Skill({
    name: 'xl.guyong.yanzhong',
});

yanzhong.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const skill = this;
                    const target = context.targets.at(0);
                    const from = context.from;
                    const hands = from.getHandCards();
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
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        from !== item &&
                                        item.hasCanDropCards(
                                            'h',
                                            from,
                                            1,
                                            skill.name
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '言中：你可以声明一个花色并弃置一名其他角色的一张手牌',
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '言中',
                                    timebar: room.responseTime,
                                    prompt: '言中：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: ``,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose2: () => {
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
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `言中：请弃置一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose3: () => {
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
                            prompt: `言中：请交出一张牌`,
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
            } = context;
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
            const move = context.cost as MoveCardEvent;
            const card = move.getCards((v) => true).at(0);
            const suit = Number(
                context.req_result.results.option.result.at(0).at(-1)
            );
            if (card && suit) {
                if (card.suit === suit) {
                    if (suit === CardSuit.Heart) {
                        await room.recoverhp({
                            player: from,
                            source: data,
                            reason: this.name,
                        });
                    }
                    if (suit === CardSuit.Diamond) {
                        await room.drawCards({
                            player: from,
                            source: data,
                            reason: this.name,
                        });
                        await room.restore({
                            player: from,
                            source: data,
                            reason: this.name,
                        });
                    }
                    if (suit === CardSuit.Spade) {
                        await room.losehp({
                            player: target,
                            source: data,
                            reason: this.name,
                        });
                    }
                    if (suit === CardSuit.Club) {
                        const req = await room.doRequest({
                            player: from,
                            get_selectors: {
                                selectorId: this.getSelectorName('choose3'),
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
                } else {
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
            }
        },
    })
);

guyong.addSkill(lifu);
guyong.addSkill(yanzhong);
