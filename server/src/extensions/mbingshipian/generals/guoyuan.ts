import { GameCard } from '../../../core/card/card';
import { EventTriggers } from '../../../core/event/triggers';
import { DyingEvent } from '../../../core/event/types/event.die';
import { PhaseEvent, TurnEvent } from '../../../core/event/types/event.turn';
import { UseEvent } from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { StateEffectType } from '../../../core/skill/skill.types';

export const guoyuan = sgs.General({
    name: 'shi.guoyuan',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const qingdao = sgs.Skill({
    name: 'shi.guoyuan.qingdao',
});

qingdao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.UseCardEnd3,
        can_trigger(room, player, data: UseEvent) {
            return (
                this.isOwner(player) &&
                data.from !== player &&
                data.card &&
                data.card.isDamageCard() &&
                data.is(sgs.DataType.UseCardEvent) &&
                data.targets.includes(player)
            );
        },
        getSelectors(room, context) {
            return {
                choose1: () => {
                    const from = context.from;
                    const effect = this;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [0, 1],
                                filter(item, selected) {
                                    return item.hasCanDropCards(
                                        'hej',
                                        from,
                                        1,
                                        effect.name
                                    );
                                },
                            }),
                            option: room.createChooseOptions({
                                step: 2,
                                count: 1,
                                selectable: [
                                    'qingdao.obtain.shan',
                                    'qingdao.drop',
                                ],
                                filter(item, selected) {
                                    if (item === 'qingdao.drop') {
                                        return (
                                            this.selectors['player'].result
                                                .length > 0
                                        );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '`清蹈：你可以获得一张【闪】或选择一名角色弃置其区域里的一张牌',
                        },
                    };
                },
                choose1_card: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('hej'),
                                windowOptions: {
                                    title: '清蹈',
                                    timebar: room.responseTime,
                                    prompt: '清蹈，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '清蹈',
                        },
                    };
                },
                choose2: () => {
                    const from = context.from;
                    const selectable = ['qingdao.obtain.sha', 'qingdao.use'];
                    if (
                        !from.getHandCards().some((v) =>
                            from.canUseCard(
                                room.createVirtualCardByOne(v, false),
                                undefined,
                                this.name,
                                {
                                    excluesCardDistanceLimit: true,
                                    excluesCardTimesLimit: true,
                                    excluesToCard: true,
                                }
                            )
                        )
                    ) {
                        selectable[1] = '!' + selectable[1];
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '`清蹈：请选择一项执行',
                        },
                    };
                },
                choose2_targetlimit: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardDistanceLimit: true,
                                excluesCardTimesLimit: true,
                                excluesToCard: true,
                            }),
                        },
                    };
                },
            };
        },
        async choose(room, data: UseEvent, context) {
            const { from } = context;
            const damage = room.getHistorys(
                sgs.DataType.DamageEvent,
                (v) => v.to === from && v.channel === data.card,
                data
            );
            if (damage.length) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose1'),
                        context,
                    },
                });
                const result = room.getResult(req, 'option').result as string[];
                if (result.includes('qingdao.obtain.shan')) {
                    return 'qingdao.obtain.shan';
                }
                if (result.includes('qingdao.drop')) {
                    const target = room.getResultPlayers(req).at(0);
                    if (target) {
                        context.targets = [target];
                        room.directLine(from, [target]);
                        const req_card = await room.doRequest({
                            player: from,
                            get_selectors: {
                                selectorId:
                                    this.getSelectorName('choose1_card'),
                                context,
                            },
                        });
                        return room.getResultCards(req_card);
                    }
                }
            } else {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose2'),
                        context,
                    },
                });
                const result = room.getResult(req, 'option').result as string[];
                if (result.includes('qingdao.obtain.sha')) {
                    return 'qingdao.obtain.sha';
                }
                if (result.includes('qingdao.use')) {
                    return await room.preUseCard({
                        from: from,
                        can_use_cards: from.getHandCards().map((v) => {
                            return {
                                name: v.name,
                                method: 1,
                            };
                        }),
                        targetSelector: {
                            selectorId: this.getSelectorName(
                                'choose2_targetlimit'
                            ),
                            context,
                        },
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            prompt: `@qingdao`,
                            thinkPrompt: this.name,
                            canCancle: false,
                        },
                        useNow: false,
                    });
                }
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            const choose = context.choose;
            if (typeof choose === 'string') {
                if (choose === 'qingdao.obtain.shan') {
                    const shan =
                        room.drawArea
                            .get(
                                1,
                                sgs.DataType.GameCard,
                                'top',
                                (v) => v.name === 'shan'
                            )
                            .at(0) ??
                        room.discardArea
                            .get(
                                1,
                                sgs.DataType.GameCard,
                                'top',
                                (v) => v.name === 'shan'
                            )
                            .at(0);
                    if (shan) {
                        return await room.obtainCards({
                            player: from,
                            cards: [shan],
                            source: data,
                            reason: this.name,
                        });
                    }
                }
                if (choose === 'qingdao.obtain.sha') {
                    const sha =
                        room.drawArea
                            .get(
                                1,
                                sgs.DataType.GameCard,
                                'top',
                                (v) => v.name === 'sha'
                            )
                            .at(0) ??
                        room.discardArea
                            .get(
                                1,
                                sgs.DataType.GameCard,
                                'top',
                                (v) => v.name === 'sha'
                            )
                            .at(0);
                    if (sha) {
                        return await room.obtainCards({
                            player: from,
                            cards: [sha],
                            source: data,
                            reason: this.name,
                        });
                    }
                }
            }
            if (
                Array.isArray(choose) &&
                choose.length &&
                choose.at(0) instanceof sgs.DataType.GameCard
            ) {
                return await room.dropCards({
                    player: from,
                    cards: choose,
                    source: data,
                    reason: this.name,
                });
            }
            if (choose instanceof sgs.DataType.PreUseCardData) {
                return await choose.handleUse();
            }
        },
    })
);

export const xiugeng = sgs.Skill({
    name: 'shi.guoyuan.xiugeng',
});

xiugeng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.TurnStarted,
        can_trigger(room, player, data: TurnEvent) {
            return this.isOwner(player) && data.player === player;
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [1, 2],
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `修耕：你可以选择至多两名角色记录他们的手牌数`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, targets } = context;
            for (const player of targets) {
                player.setMark('mark.xiugeng', player.getHandCards().length, {
                    visible: true,
                    source: this.name,
                });
                const delay = room.trigger_effects.find(
                    (v) => v.name === 'xiugeng.delay' && v.player === player
                );
                if (!delay) {
                    await room.addEffect('xiugeng.delay', player);
                }
            }
        },
    })
);

export const xiugeng_delay = sgs.TriggerEffect({
    name: 'xiugeng.delay',
    trigger: EventTriggers.DrawPhaseStarted,
    can_trigger(room, player, data: PhaseEvent) {
        return (
            this.isOwner(player) &&
            data.isOwner(player) &&
            player.hasMark('mark.xiugeng')
        );
    },
    async effect(room, data, context) {
        const { from } = context;
        const mark = from.getMark<number>('mark.xiugeng') ?? 0;
        const count = from.getHandCards().length;
        if (count <= mark) {
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        }
        if (count >= mark) {
            const max = from.getMark<number>('mark.xiugeng.handmax') ?? 0;
            from.setMark('mark.xiugeng.handmax', max + 1);
            const delay = room.state_effects.find(
                (v) => v.name === 'xiugeng.handmax.delay' && v.player === from
            );
            if (!delay) {
                await room.addEffect('xiugeng.handmax.delay', from);
            }
        }
        from.removeMark('mark.xiugeng');
        await this.removeSelf();
    },
    lifecycle: [
        {
            trigger: EventTriggers.DrawPhaseStarted,
            async on_exec(room, data: PhaseEvent) {
                if (this.isOwner(this.player) && data.isOwner(this.player)) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const xiugeng_handmax_delay = sgs.StateEffect({
    name: 'xiugeng.handmax.delay',
    [StateEffectType.MaxHand_Correct](from) {
        if (this.isOwner(from)) {
            return from.getMark<number>('mark.xiugeng.handmax') ?? 0;
        }
    },
});

export const chenshe = sgs.Skill({
    name: 'shi.guoyuan.chenshe',
});

chenshe.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
        forced: 'cost',
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return this.isOwner(player) && data.player !== player;
        },
        context(room, player, data: DyingEvent) {
            const targets = [this.player, data.player];
            if (data.getDamage()?.from) {
                targets.push(data.getDamage().from);
            }
            return {
                targets,
            };
        },
        getSelectors(room, context) {
            const from = context.from;
            const current = room.getPlayer(context.current);
            return {
                choose: () => {
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: current.getSelfCards(),
                                data_rows: current.getCardsToArea('he'),
                                windowOptions: {
                                    title: '陈赦',
                                    timebar: room.responseTime,
                                    prompt: '陈赦，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '陈赦',
                        },
                    };
                },
            };
        },
        async effect(room, data: DyingEvent, context) {
            const { from, targets } = context;
            const cards: GameCard[] = [];
            for (const player of targets) {
                if (player.hasCanDropCards('he', from, 1, this.name)) {
                    context.current = player.playerId;
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const card = room.getResultCards(req).at(0);
                    if (card) {
                        const drop = await room.dropCards({
                            player: from,
                            cards: [card],
                            source: data,
                            reason: this.name,
                        });
                        if (drop) {
                            cards.push(card);
                        }
                    }
                }
            }

            if (
                cards.length === 3 &&
                cards.every((v) => v.suit === cards.at(0).suit)
            ) {
                await room.recoverTo({
                    player: data.player,
                    number: data.player.maxhp,
                    source: data,
                    reason: this.name,
                });
                if (this.skill) {
                    await this.skill.removeSelf();
                } else {
                    await this.removeSelf();
                }
            }
        },
    })
);

guoyuan.addSkill(qingdao);
guoyuan.addSkill(xiugeng);
guoyuan.addSkill(chenshe);

sgs.loadTranslation({
    ['qingdao.obtain.shan']: '获得【闪】',
    ['qingdao.drop']: '弃置牌',
    ['qingdao.obtain.sha']: '获得【杀】',
    ['qingdao.use']: '使用一张手牌',
    ['@qingdao']: '清蹈：请使用一张手牌',
    ['mark.xiugeng']: '修耕',
});
