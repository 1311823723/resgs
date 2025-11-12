import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const haozhao = sgs.General({
    name: 'haozhao',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const zhengu = sgs.Skill({
    name: 'haozhao.zhengu',
});

zhengu.addEffect(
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
                            prompt: `镇骨：你可以选择一名其他角色，他将手牌摸或弃至与你相同`,
                            thinkPrompt: '镇骨',
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const count = context.count;
                    return {
                        selectors: {
                            cards: room.createDropCards(target, {
                                step: 1,
                                count,
                                selectable: target.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `镇骨：请弃置${count}张牌`,
                            thinkPrompt: '镇骨',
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
            const effect = await room.addEffect('zhengu.delay', target);
            effect.setData('from', from);
            const hand1 = from.getHandCards().length;
            const hand2 = target.getHandCards().length;
            if (hand2 < Math.min(hand1, 5)) {
                await room.drawCards({
                    player: target,
                    count: Math.min(hand1, 5) - hand2,
                    source: data,
                    reason: this.name,
                });
            } else if (hand2 > hand1) {
                context.count = hand2 - hand1;
                const req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const zhengu_delay = sgs.TriggerEffect({
    name: 'zhengu.delay',
    mark: ['mark.zhengu'],
    trigger: EventTriggers.TurnEnd,
    can_trigger(room, player, data: TurnEvent) {
        return this.isOwner(player) && data.player === player;
    },
    getSelectors(room, context) {
        return {
            choose: () => {
                const from = context.from;
                const count = context.count;
                return {
                    selectors: {
                        cards: room.createDropCards(from, {
                            step: 1,
                            count,
                            selectable: from.getHandCards(),
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `镇骨：请弃置${count}张牌`,
                        thinkPrompt: '镇骨',
                    },
                };
            },
        };
    },
    async effect(room, data, context) {
        const { from } = context;
        const source = this.getData('from') as GamePlayer;
        if (source && source.alive) {
            const hand1 = source.getHandCards().length;
            const hand2 = from.getHandCards().length;
            if (hand2 < Math.min(hand1, 5)) {
                await room.drawCards({
                    player: from,
                    count: Math.min(hand1, 5) - hand2,
                    source: data,
                    reason: this.name,
                });
            } else if (hand2 > hand1) {
                context.count = hand2 - hand1;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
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
        await this.removeSelf();
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

haozhao.addSkill(zhengu);

sgs.loadTranslation({
    ['mark.zhengu']: '镇骨',
});
