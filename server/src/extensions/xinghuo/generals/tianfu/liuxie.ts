import { GameCard } from '../../../../core/card/card';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const liuxie = sgs.General({
    name: 'liuxie',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

const tianming = sgs.Skill({
    name: 'liuxie.tianming',
});

tianming.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'sha' &&
                data.current?.target === player
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = room.getPlayer(context.player);
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 2,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `天命，请弃置两张牌，然后摸两张牌`,
                            thinkPrompt: '天命',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            if (from.hasCanDropCards('he', from, 1, this.name)) {
                context.player = from.playerId;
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
            } else {
                return true;
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });

            const max = Math.max(...room.playerAlives.map((v) => v.hp));
            const players = room.playerAlives.filter((v) => v.hp === max);
            if (players.length === 1 && players.at(0) !== from) {
                const player = players.at(0);
                await room.chooseYesOrNo(
                    player,
                    {
                        prompt: '@tianming',
                        thinkPrompt: this.name,
                    },
                    async () => {
                        if (
                            player.hasCanDropCards('he', player, 1, this.name)
                        ) {
                            context.player = player.playerId;
                            const req = await room.doRequest({
                                player: player,
                                get_selectors: {
                                    selectorId: this.getSelectorName('choose'),
                                    context,
                                },
                            });
                            const cards = room.getResultCards(req);
                            await room.dropCards({
                                player: player,
                                cards,
                                source: data,
                                reason: this.name,
                            });
                        }
                        await room.drawCards({
                            player: player,
                            count: 2,
                            source: data,
                            reason: this.name,
                        });
                    }
                );
            }
        },
    })
);

export const mizhao = sgs.Skill({
    name: 'liuxie.mizhao',
});

mizhao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasHandCards()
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
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `密诏：你可以将所有手牌交给一名其他角色`,
                            thinkPrompt: '密诏',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from &&
                                        item !== target &&
                                        target.canPindian(
                                            [target],
                                            'liuxie.mizhao'
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `密诏：请选择一名角色与${target.gameName}拼点，赢的角色视为使用一张【杀】`,
                            thinkPrompt: '密诏',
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
            if (from.hasHandCards()) {
                return await room.giveCards({
                    from,
                    to: target,
                    cards: from.getHandCards(),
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
            if (
                room.playerAlives.find(
                    (v) =>
                        v !== from &&
                        v !== target &&
                        target.canPindian([v], this.name)
                )
            ) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const to = room.getResultPlayers(req).at(0);
                if (target && to) {
                    const pindian = await room.pindian({
                        from: target,
                        targets: [to],
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            prompt: `@mizhao`,
                            thinkPrompt: this.name,
                        },
                    });
                    if (pindian.win && pindian.lose.at(0)) {
                        await room.preUseCard({
                            from: pindian.win,
                            targets: [pindian.lose.at(0)],
                            card: room.createVirtualCardByNone('sha'),
                            source: data,
                            reason: this.name,
                        });
                    }
                }
            }
        },
    })
);

liuxie.addSkill(tianming);
liuxie.addSkill(mizhao);

sgs.loadTranslation({
    ['@mizhao']: '密诏：请选择一张拼点牌',
    ['@tianming']: '天命：是否弃置两张牌并摸两张牌',
});
