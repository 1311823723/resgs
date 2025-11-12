import { CardSuit } from '../../../../core/card/card.types';
import { DamageType } from '../../../../core/event/event.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const pangdegong = sgs.General({
    name: 'wz.pangdegong',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const yinshi = sgs.Skill({
    name: 'wz.pangdegong.yinshi',
});

yinshi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.JudgePhaseStart,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) && data.isOwner(player) && !data.isComplete
            );
        },
        async cost(room, data: PhaseEvent, context) {
            return await data.skip();
        },
    })
);

export const pingcai = sgs.Skill({
    name: 'wz.pangdegong.pingcai',
});

pingcai.addEffect(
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
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `评才，你可以展示一张手牌，根据此牌的花色执行不同的效果`,
                            thinkPrompt: '评才',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const suit = context.suit;
                    let prompt = '评才：';
                    if (suit === CardSuit.Diamond) {
                        prompt += '请选择一名角色，对他造成1点火焰伤害';
                    }
                    if (suit === CardSuit.Heart) {
                        prompt += '请选择一名角色，令他摸一张牌并回复1点体力';
                    }
                    if (suit === CardSuit.Heart) {
                        prompt += '请选择至多三名角色，让他们横置';
                    }
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: suit === CardSuit.Club ? [1, 3] : 1,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `评才，` + prompt,
                            thinkPrompt: '评才',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.showCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from, cards } = context;
            const card = cards.at(0);
            if (card) {
                context.suit = card.suit;
                if (card.suit === CardSuit.Diamond) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const target = room.getResultPlayers(req).at(0);
                    if (target) {
                        room.directLine(from, [target]);
                        await room.damage({
                            from,
                            to: target,
                            damageType: DamageType.Fire,
                            source: data,
                            reason: this.name,
                        });
                    }
                }
                if (card.suit === CardSuit.Heart) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const target = room.getResultPlayers(req).at(0);
                    if (target) {
                        room.directLine(from, [target]);
                        await room.drawCards({
                            player: target,
                            source: data,
                            reason: this.name,
                        });
                        await room.recoverhp({
                            player: target,
                            source: data,
                            reason: this.name,
                        });
                    }
                }
                if (card.suit === CardSuit.Spade) {
                    await room.moveFiled(
                        from,
                        'e',
                        {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '@pingcai',
                            thinkPrompt: this.name,
                        },
                        data,
                        this.name
                    );
                }
                if (card.suit === CardSuit.Club) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const targets = room.getResultPlayers(req);
                    if (targets.length) {
                        room.directLine(from, targets);
                        for (const target of targets) {
                            await room.chain({
                                player: target,
                                to_state: true,
                                source: data,
                                reason: this.name,
                            });
                        }
                    }
                }
            }
        },
    })
);

pangdegong.addSkill(yinshi);
pangdegong.addSkill(pingcai);

sgs.loadTranslation({
    ['@pingcai']: '评才：你可以移动场上的一张装备牌',
});
