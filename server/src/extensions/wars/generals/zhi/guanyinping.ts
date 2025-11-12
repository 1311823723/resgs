import { GameCard } from '../../../../core/card/card';
import { CardPut, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { Phase } from '../../../../core/player/player.types';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';
import { reduce_yinyangyu } from '../../rules';

export const guanyinping = sgs.General({
    name: 'xl.guanyinping',
    kingdom: 'shu',
    hp: 2,
    gender: Gender.Female,
    isWars: true,
});

export const guoshou = sgs.Skill({
    name: 'xl.guanyinping.guoshou',
});

guoshou.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && !data.isOwner(player);
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const count = target.gender === Gender.Female ? 0 : 1;
                    const prompt =
                        target.gender === Gender.Female
                            ? `帼首：你可以令${target.gameName}交给你一张区域里的牌并对其献策`
                            : `帼首：你可以弃置一张牌并获得${target.gameName}区域里一张的牌并对其献策`;
                    return {
                        selectors: {
                            option: room.createDropCards(from, {
                                step: 1,
                                count,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt,
                            thinkPrompt: `帼首`,
                        },
                    };
                },
                choose1: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('hej'),
                                windowOptions: {
                                    title: '帼首',
                                    timebar: room.responseTime,
                                    prompt: '帼首，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '帼首',
                        },
                    };
                },
                choose2: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getAreaCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: '帼首，请交出一张牌',
                            thinkPrompt: '帼首',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
                cards,
            } = context;
            const drop = await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
            return target.gender === Gender.Female ? true : !!drop;
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            this.setInvalids(this.name);

            if (target.hasCardsInArea(true)) {
                if (target.gender === Gender.Female) {
                    const req = await room.doRequest({
                        player: target,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose2'),
                            context,
                        },
                    });
                    const card = room.getResultCards(req).at(0);
                    if (card) {
                        await room.giveCards({
                            from: target,
                            to: from,
                            cards: [card],
                            source: data,
                            reason: this.name,
                        });
                    }
                } else {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose1'),
                            context,
                        },
                    });
                    const card = room.getResultCards(req).at(0);
                    if (card) {
                        await room.obtainCards({
                            player: from,
                            cards: [card],
                            source: data,
                            reason: this.name,
                        });
                    }
                }
            }
            //献策
            const xiance = await room.xiance({
                sourceFrom: from,
                from: target,
                source: data,
                reason: this.name,
            });
            if (xiance.command) {
                const skill = await room.addSkill('miaoji.guoshou', target, {
                    source: this.name,
                    showui: 'default',
                });
                skill.setData('command', xiance.command);
                skill.setData('from', from);
                target.setMark('mark.guoshou', xiance.command, {
                    type: 'command',
                    source: this.name,
                    visible: true,
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.CircleStarted,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

export const miaoji_guoshou = sgs.Skill({
    name: 'miaoji.guoshou',
});
miaoji_guoshou.addEffect(
    sgs.TriggerEffect({
        forced: 'cost',
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                this.skill &&
                this.skill.getData('command')
            );
        },
        context(room, player, data) {
            return {
                targets: [this.skill.getData('from')],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `是否发动技能帼首：令一名角色执行妙计或弃置妙计本阶段使用【杀】无距离限制且可以多使用一张【杀】`,
                    });
                },
                choose: () => {
                    const from = context.from;
                    const source = context.targets.at(0) ?? { kingdom: 'ye' };
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return room.differentAsKingdom(
                                        item,
                                        source
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `帼首：请选择一名角色执行妙计，或点击取消弃置妙计`,
                            thinkPrompt: `帼首`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const command = this.skill.getData<number>('command');
            this.room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [command],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '{0}',
                            values: [{ type: 'string', value: this.name }],
                        },
                    },
                ],
            });
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req).at(0);
            return target ?? true;
        },
        async effect(room, data, context) {
            const { from } = context;
            const command = this.skill.getData<number>('command');
            const target = context.cost as GamePlayer | boolean;
            if (typeof target === 'boolean') {
                room.miaojis.push(command);
                lodash.remove(from.miaojis, (v) => v === command);
                this.room.broadcast({
                    type: 'MsgPlayCardMoveAni',
                    data: [
                        {
                            cards: [command],
                            fromArea: from.handArea.areaId,
                            toArea: room.processingArea.areaId,
                            movetype: CardPut.Up,
                            puttype: CardPut.Up,
                            animation: true,
                            moveVisibles: [],
                            cardVisibles: [],
                            isMove: false,
                            label: {
                                text: '{0}',
                                values: [{ type: 'string', value: this.name }],
                            },
                        },
                    ],
                });
                await room.addEffect('guoshou.delay', from);
            } else {
                room.directLine(from, [target]);
                await room.xiance({
                    from,
                    to: target,
                    command,
                    execute: true,
                    source: data,
                    reason: this.name,
                });
            }
            from.removeMark('mark.guoshou');
            await this.skill.removeSelf();
        },
    })
);

export const guoshou_delay = sgs.StateEffect({
    name: 'guoshou.delay',
    mark: ['mark.guoshou.delay'],
    [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
        if (this.isOwner(from)) {
            return card && card.name === 'sha';
        }
    },
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return 1;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const jiaohua = sgs.Skill({
    name: 'xl.guanyinping.jiaohua',
});

jiaohua.addEffect(
    sgs.copy(reduce_yinyangyu, {
        tag: [SkillTag.Head, SkillTag.Secret],
    })
);

jiaohua.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Head],
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.DrawPhaseStartedAfter,
        can_trigger(room, player, data: PhaseEvent) {
            if (
                this.isOwner(player) &&
                data.phase === Phase.Draw &&
                data.executor &&
                room.sameAsKingdom(data.executor, player)
            ) {
                const min = Math.min(
                    ...room.playerAlives.map((v) => v.getHandCards().length)
                );
                return data.executor.getHandCards().length === min;
            }
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        async cost(room, data: PhaseEvent, context) {
            await data.end();
            return true;
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            const types = [CardType.Basic, CardType.Scroll, CardType.Equip];
            const cards: GameCard[] = [];
            types.forEach((v) => {
                const _cards = room.drawArea.get(
                    1,
                    sgs.DataType.GameCard,
                    'top',
                    (c) => c.type === v
                );
                if (_cards.length === 0) {
                    cards.push(
                        ...room.discardArea.get(
                            1,
                            sgs.DataType.GameCard,
                            'random',
                            (c) => c.type === v
                        )
                    );
                } else {
                    cards.push(..._cards);
                }
            });
            await room.obtainCards({
                player: target,
                movetype: CardPut.Up,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

guanyinping.addSkill(guoshou);
guanyinping.addSkill(jiaohua);

sgs.loadTranslation({
    ['miaoji.guoshou']: '帼首',
    ['mark.guoshou']: '帼首',
    ['mark.guoshou.delay']: '帼首[弃置妙计]',
});
