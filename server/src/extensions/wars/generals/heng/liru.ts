import { CardColor, CardPut, CardType } from '../../../../core/card/card.types';
import { DamageType } from '../../../../core/event/event.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { MoveCardReason } from '../../../../core/room/room.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const liru = sgs.General({
    name: 'xl.liru',
    kingdom: 'qun',
    hp: 1.5,
    gender: Gender.Male,
    isWars: true,
});

export const juece = sgs.Skill({
    name: 'xl.liru.juece',
});

juece.addEffect(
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
                                    return (
                                        from !== item && !item.hasHandCards()
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '绝策：你可以对一名没有手牌的其他角色造成1点伤害',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            return await room.damage({
                from,
                to,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const mieji = sgs.Skill({
    name: 'xl.liru.mieji',
});
mieji.addEffect(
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
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return (
                                        item.type === CardType.Scroll &&
                                        item.color === CardColor.Black
                                    );
                                },
                            }),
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
                            prompt: `灭计：你可将一张黑色锦囊牌置于牌堆顶并令一名其他角色执行军令`,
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
                                count: [1, 2],
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '灭计',
                                    timebar: room.responseTime,
                                    prompt: '灭计：请选择至多两张牌',
                                    buttons: ['confirm'],
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: ``,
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
            const { cards } = context;
            const move = await room.moveCards({
                move_datas: [
                    {
                        cards,
                        toArea: room.drawArea,
                        reason: MoveCardReason.PutTo,
                        puttype: CardPut.Down,
                    },
                ],
                source: data,
                reason: this.name,
            });
            if (move) {
                room.drawArea.remove(cards);
                room.drawArea.add(cards.reverse(), 'top');
                return move;
            }
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;

            const command = await room.command({
                from,
                to,
                source: data,
                reason: this.name,
            });

            if (!command.execute) {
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
        },
    })
);

export const fencheng = sgs.Skill({
    name: 'xl.liru.fencheng',
});

fencheng.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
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
                                count: [1, -1],
                                filter(item, selected) {
                                    return item !== from;
                                },
                                auto: true,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `焚城：你可以令所有其他角色依次选择弃牌或受到伤害`,
                        },
                    };
                },
                choose: () => {
                    const current = room.getPlayer(context.current);
                    const count = context.count + 1;
                    return {
                        selectors: {
                            card: room.createDropCards(
                                current,
                                {
                                    step: 1,
                                    count: [count, -1],
                                    selectable: current.getSelfCards(),
                                },
                                false
                            ),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `焚城：你可以弃置至少${count}张牌，或点击取消受到1点火焰伤害`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            let count = 0;
            while (targets.length > 0) {
                const to = targets.shift();
                context.current = to.playerId;
                context.count = count;
                const req = await room.doRequest({
                    player: to,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                if (cards.length) {
                    await room.dropCards({
                        player: to,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                    count = cards.length;
                } else {
                    await room.damage({
                        from,
                        to,
                        damageType: DamageType.Fire,
                        source: data,
                        reason: this.name,
                    });
                    count = 0;
                }
            }
        },
    })
);

liru.addSkill(juece);
liru.addSkill(mieji);
liru.addSkill(fencheng);
