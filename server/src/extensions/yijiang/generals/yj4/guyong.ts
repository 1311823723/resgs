import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const guyong = sgs.General({
    name: 'guyong',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const shenxing = sgs.Skill({
    name: 'guyong.shenxing',
});

shenxing.addEffect(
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
                                count: 2,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `慎行，你可以弃置两张牌，然后摸一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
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
            const { from } = context;
            await room.drawCards({
                player: from,
                count: 1,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const bingyi = sgs.Skill({
    name: 'guyong.bingyi',
});

bingyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasHandCards()
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const count = context.count;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: [1, count],
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秉壹：你可以令至多${count}名角色各摸一张牌`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.showCards({
                player: from,
                cards: from.getHandCards(),
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = from.getHandCards();
            if (
                cards.length &&
                cards.every((v) => v.color === cards[0].color)
            ) {
                context.count = cards.length;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const targets = room.getResultPlayers(req);
                room.sortResponse(targets);
                room.directLine(from, targets);
                for (const target of targets) {
                    await room.drawCards({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

guyong.addSkill(shenxing);
guyong.addSkill(bingyi);
