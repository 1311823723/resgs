import { CardPut } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { PindianEvent } from '../../../core/event/types/event.pindian';
import { PhaseEvent, TurnEvent } from '../../../core/event/types/event.turn';
import { Gender } from '../../../core/general/general.type';
import { Phase } from '../../../core/player/player.types';
import { SkillTag, StateEffectType } from '../../../core/skill/skill.types';

export const lukang = sgs.General({
    name: 'wumiao.lukang',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const shenduan = sgs.Skill({
    name: 'wumiao.lukang.shenduan',
});

shenduan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.Pindian,
        can_trigger(room, player, data: PindianEvent) {
            return (
                this.isOwner(player) &&
                data.cards.has(player) &&
                !data.cards.get(player) &&
                room.drawArea.count
            );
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
                            prompt: `审断：你可以弃置一张牌，然后将牌堆中点数最大的牌作为你的拼点牌`,
                            thinkPrompt: `审断`,
                        },
                    };
                },
            };
        },
        async cost(room, data: PindianEvent, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: PindianEvent, context) {
            const { from } = context;
            const count = 1;
            const max = Math.max(...room.drawArea.cards.map((v) => v.number));
            const cards = room.drawArea.get(
                1,
                sgs.DataType.GameCard,
                'top',
                (card) => card.number === max
            );
            if (cards.length) {
                await room.puto({
                    player: from,
                    cards,
                    toArea: room.processingArea,
                    animation: false,
                    puttype: CardPut.Down,
                    cardVisibles: [from],
                    source: data,
                    reason: this.name,
                });
                data.cards.set(from, cards.at(0));
            }
        },
    })
);

shenduan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PindianResulted,
        can_trigger(room, player, data: PindianEvent) {
            return this.isOwner(player);
        },
        async cost(room, data: PindianEvent, context) {
            const { from } = context;
            if (!data.data.shenduan) {
                data.data.shenduan = {};
            }
            if (data.data.shenduan[from.playerId]) {
                return true;
            } else {
                const cards = room.drawArea.cards;
                const min = Math.min(...cards.map((v) => v.number));
                return await room.obtainCards({
                    player: from,
                    cards: [cards.find((v) => v.number === min)],
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data: PindianEvent, context) {
            const { from } = context;
            const target = data.current;
            if (
                !data.data.shenduan[target.playerId] &&
                data.cards.get(target)?.number === 13
            ) {
                data.data.shenduan[target.playerId] = true;
                const cards = room.drawArea.cards;
                const min = Math.min(...cards.map((v) => v.number));
                await room.obtainCards({
                    player: target,
                    cards: [cards.find((v) => v.number === min)],
                    source: data,
                    reason: this.name,
                });
            }
            if (data.win) {
                const card = data.cards.get(data.win);
                if (card && card.area === room.processingArea) {
                    await room.puto({
                        player: from,
                        cards: [card],
                        toArea: room.drawArea,
                        animation: true,
                        puttype: CardPut.Down,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const kegou = sgs.Skill({
    name: 'wumiao.lukang.kegou',
});

kegou.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return from.canPindian(
                                        [item],
                                        'wumiao.lukang.kegou'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `克构：你可以选择一名其他角色，与其拼点`,
                            thinkPrompt: `克构`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player, Phase.Play) &&
                player.canPindian([], this.name)
            );
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.pindian({
                from,
                targets: [target],
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@kegou`,
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            let pindian = context.cost as PindianEvent;
            do {
                if (!pindian) {
                    pindian = await room.pindian({
                        from,
                        targets: [target],
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            prompt: `@kegou`,
                            thinkPrompt: this.name,
                        },
                    });
                }
                if (pindian.win === from) {
                    const card1 = pindian.cards.get(from);
                    const card2 = pindian.cards.get(target);
                    if (card1 && card2) {
                        const count = Math.min(
                            Math.abs(card1.number - card2.number),
                            3
                        );
                        await room.drawCards({
                            player: from,
                            count: 3,
                            source: data,
                            reason: this.name,
                        });
                    }
                    break;
                }
                if (pindian.lose.includes(from)) {
                    if (target.canUseCard({ name: 'sha' }, [from], this.name)) {
                        const sha = room.createVirtualCardByNone('sha');
                        sha.custom.method = 1;
                        await room.usecard({
                            from: target,
                            targets: [from],
                            card: sha,
                            source: data,
                            reason: this.name,
                        });
                    }
                    if (from.canPindian([target], this.name)) {
                        await room.chooseYesOrNo(
                            from,
                            {
                                prompt: '@kegou_next',
                                thinkPrompt: this.name,
                            },
                            async () => {
                                pindian = undefined;
                            }
                        );
                    }
                }
            } while (true);
        },
    })
);

kegou.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        trigger: EventTriggers.TurnEnd,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return from.canPindian(
                                        [item],
                                        'wumiao.lukang.kegou'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `克构：你可以选择一名其他角色，与其拼点`,
                            thinkPrompt: `克构`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: TurnEvent) {
            if (this.isOwner(player) && !player.inturn) {
                return room.hasHistorys(
                    sgs.DataType.UseCardEvent,
                    (v) => v.from === player,
                    room.currentTurn
                )
                    ? true
                    : room.hasHistorys(
                          sgs.DataType.PlayCardEvent,
                          (v) => v.from === player,
                          room.currentTurn
                      )
                    ? true
                    : room.hasHistorys(
                          sgs.DataType.UseCardToCardEvent,
                          (v) => v.from === player,
                          room.currentTurn
                      );
            }
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.pindian({
                from,
                targets: [target],
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@kegou`,
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            let pindian = context.cost as PindianEvent;
            do {
                if (!pindian) {
                    pindian = await room.pindian({
                        from,
                        targets: [target],
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            prompt: `@kegou`,
                            thinkPrompt: this.name,
                        },
                    });
                }
                if (pindian.win === from) {
                    const card1 = pindian.cards.get(from);
                    const card2 = pindian.cards.get(target);
                    if (card1 && card2) {
                        const count = Math.min(
                            Math.abs(card1.number - card2.number),
                            3
                        );
                        await room.drawCards({
                            player: from,
                            count: 3,
                            source: data,
                            reason: this.name,
                        });
                    }
                    break;
                }
                if (pindian.lose.includes(from)) {
                    if (target.canUseCard({ name: 'sha' }, [from], this.name)) {
                        const sha = room.createVirtualCardByNone('sha');
                        sha.custom.method = 1;
                        await room.usecard({
                            from: target,
                            targets: [from],
                            card: sha,
                            source: data,
                            reason: this.name,
                        });
                    }
                    if (from.canPindian([target], this.name)) {
                        await room.chooseYesOrNo(
                            from,
                            {
                                prompt: '@kegou_next',
                                thinkPrompt: this.name,
                            },
                            async () => {
                                pindian = undefined;
                            }
                        );
                    }
                }
            } while (true);
        },
    })
);

export const dixian = sgs.Skill({
    name: 'wumiao.lukang.dixian',
});

dixian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = [
                        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
                    ].map((v) => sgs.getTranslation(`string:number${v}`));
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `砥贤：请选择一个点数`,
                            thinkPrompt: `砥贤`,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result.at(0);
            const numbers = [
                '1',
                '2',
                '3',
                '4',
                '5',
                '6',
                '7',
                '8',
                '9',
                '10',
                'J',
                'Q',
                'K',
            ];
            const index = numbers.findIndex((v) => v === result);
            const number = index !== -1 ? index + 1 : 1;
            if (room.drawArea.cards.every((v) => v.number >= number)) {
                await room.drawCards({
                    player: from,
                    count: number,
                    source: data,
                    reason: this.name,
                });
                from.setMark('mark.dixian.number', number, { visible: true });
                const effect = await room.addEffect('dixian.delay', from);
            } else {
                const cards = [
                    ...room.drawArea.cards,
                    ...room.discardArea.cards,
                ].filter((v) => v.number === 13);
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

export const dixian_delay = sgs.StateEffect({
    name: 'dixian.delay',
    [StateEffectType.TargetMod_PassTimeCheck](from, card, target) {
        if (!target || card.custom.check) {
            return this.isOwner(from);
        }
        return (
            this.isOwner(from) &&
            card &&
            from.hasMark('mark.dixian.number') &&
            card.number <= (from.getMark<number>('mark.dixian.number') ?? 1)
        );
    },
    [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
        return (
            this.isOwner(from) &&
            card &&
            from.hasMark('mark.dixian.number') &&
            card.number <= (from.getMark<number>('mark.dixian.number') ?? 1)
        );
    },
});

lukang.addSkill(shenduan);
lukang.addSkill(kegou);
lukang.addSkill(dixian);

sgs.loadTranslation({
    ['@kegou']: '克构：请选择一张拼点牌',
    ['@kegou_next']: '克构：是否继续与其拼点',
    ['mark.dixian.number']: '砥贤',
});
