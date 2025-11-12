import { GameCard } from '../../../../core/card/card';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const lingtong = sgs.General({
    name: 'tenex.lingtong',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const xuanfeng = sgs.Skill({
    name: 'tenex.lingtong.xuanfeng',
});

xuanfeng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.DropPhaseEnd,
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                const drops = room.getHistorys(
                    sgs.DataType.MoveCardEvent,
                    (v) =>
                        v.getCards(
                            (d, c) =>
                                d.reason === MoveCardReason.DisCard &&
                                d.player === player &&
                                d.fromArea === player.handArea
                        ).length > 1,
                    data
                );
                return drops.length > 0;
            }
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
                                        item !== from &&
                                        item.hasCanDropCards(
                                            'he',
                                            from,
                                            1,
                                            'tenex.lingtong.xuanfeng'
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `旋风：你可以选择一名角色弃置他的一张牌`,
                            thinkPrompt: '旋风',
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const from = context.from;
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '旋风',
                                    timebar: room.responseTime,
                                    prompt: '旋风，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '旋风',
                        },
                    };
                },
                choose_player: () => {
                    const targets = context.targets;
                    return {
                        selectors: {
                            cards: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return targets.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '旋风：你可以对一名角色造成1点伤害',
                            thinkPrompt: '旋风',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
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
            const { from } = context;
            const req_target = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('skill_cost'),
                    context,
                },
            });
            const target = room.getResultPlayers(req_target).at(0);
            if (target) {
                context.targets.unshift(target);
                room.directLine(from, [target]);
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
            if (context.targets.length && from.inturn) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_player'),
                        context,
                    },
                });
                const to = room.getResultPlayers(req).at(0);
                if (to) {
                    room.directLine(from, [to]);
                    await room.damage({
                        from,
                        to,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

xuanfeng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return this.isOwner(player) && data.has_lose(player, 'e');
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
                                        item !== from &&
                                        item.hasCanDropCards(
                                            'he',
                                            from,
                                            1,
                                            'tenex.lingtong.xuanfeng'
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `旋风：你可以选择一名角色弃置他的一张牌`,
                            thinkPrompt: '旋风',
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const from = context.from;
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '旋风',
                                    timebar: room.responseTime,
                                    prompt: '旋风，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '旋风',
                        },
                    };
                },
                choose_player: () => {
                    const targets = context.targets;
                    return {
                        selectors: {
                            cards: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return targets.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '旋风：你可以对一名角色造成1点伤害',
                            thinkPrompt: '旋风',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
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
            const { from } = context;
            const req_target = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('skill_cost'),
                    context,
                },
            });
            const target = room.getResultPlayers(req_target).at(0);
            if (target) {
                context.targets.unshift(target);
                room.directLine(from, [target]);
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
            if (context.targets.length && from.inturn) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_player'),
                        context,
                    },
                });
                const to = room.getResultPlayers(req).at(0);
                if (to) {
                    room.directLine(from, [to]);
                    await room.damage({
                        from,
                        to,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const yongjin = sgs.Skill({
    name: 'tenex.lingtong.yongjin',
});

yongjin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        tag: [SkillTag.Limit],
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `勇进：你可以移动场上至多三张装备牌`,
                    });
                },
            };
        },
        async effect(room, data, context) {
            const { from } = context;
            const _cards: GameCard[] = [];
            for (let i = 0; i < 3; i++) {
                let cards: GameCard[] = [];
                room.playerAlives.forEach((v) => {
                    cards.push(...v.getEquipCards());
                });
                lodash.remove(cards, (v) => _cards.includes(v));
                const move = await room.moveFiled(
                    from,
                    'e',
                    {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: {
                            text: '@yongjin',
                            values: [{ type: 'number', value: 3 - i }],
                        },
                        thinkPrompt: this.name,
                    },
                    data,
                    this.name,
                    cards
                );
                if (move) {
                    const card = move.getCards((d) => true).at(0);
                    if (card) _cards.push(card);
                }
            }
        },
    })
);

lingtong.addSkill(xuanfeng);
lingtong.addSkill(yongjin);
