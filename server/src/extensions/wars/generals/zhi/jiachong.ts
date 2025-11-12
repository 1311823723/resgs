import {
    CardPut,
    CardSubType,
    CardType,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const jiachong = sgs.General({
    name: 'xl.jiachong',
    kingdom: 'jin',
    hp: 1.5,
    gender: Gender.Female,
    isWars: true,
});

export const nimou = sgs.Skill({
    name: 'xl.jiachong.nimou',
});

nimou.addEffect(
    sgs.TriggerEffect({
        audio: [],
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data: PhaseEvent) {
            const types: CardType[] = [];
            room.getPeriodHistory(data).forEach((v) => {
                const _data = v.data;
                if (
                    (_data.is(sgs.DataType.UseCardEvent) ||
                        _data.is(sgs.DataType.UseCardToCardEvent)) &&
                    _data.card &&
                    !types.includes(_data.card.type)
                ) {
                    types.push(_data.card.type);
                }
            });
            return {
                types,
                targets: room.playerAlives.filter((v) => v.miaojis.length > 0),
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const targets = context.targets;
                    const types = context.types as CardType[];
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return types.includes(item.type);
                                },
                            }),
                            target: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    if (selected.length === 0) {
                                        return (
                                            !targets.includes(item) &&
                                            item !== from
                                        );
                                    } else {
                                        return selected[0] !== item;
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `逆谋，你可以弃置一张本阶段使用过的类型的牌，并选择一名没有妙计的其他角色，对其献策`,
                            thinkPrompt: '逆谋',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const card = cards.at(0);
            if (card?.type === CardType.Basic) {
                room.broadcast({
                    type: 'None',
                    audio: 'generals/xl/xl.jiachong/nimou1.mp3',
                });
            }
            if (card?.type === CardType.Scroll) {
                room.broadcast({
                    type: 'None',
                    audio: 'generals/xl/xl.jiachong/nimou2.mp3',
                });
            }
            if (card?.type === CardType.Equip) {
                room.broadcast({
                    type: 'None',
                    audio: 'generals/xl/xl.jiachong/nimou3.mp3',
                });
            }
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
                targets: [target, to],
            } = context;
            //献策
            const xiance = await room.xiance({
                sourceFrom: from,
                from: target,
                source: data,
                reason: this.name,
            });
            if (xiance.command) {
                const skill = await room.addSkill('miaoji.nimou', target, {
                    source: this.name,
                    showui: 'default',
                });
                skill.setData('command', xiance.command);
                skill.setData('target', target);
                target.setMark('mark.nimou', xiance.command, {
                    type: 'command',
                    source: this.name,
                    visible: true,
                });
            }
        },
    })
);

export const miaoji_mingce = sgs.Skill({
    name: 'miaoji.nimou',
});
miaoji_mingce.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.TurnStarted,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.getData('command') &&
                data.player === this.skill.getData('target')
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const options: string[] = ['nimou.exec', 'nimou.damage'];
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return room.isOtherKingdom(from, item);
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: `逆谋：请选择一项并选择一名其他势力的角色令其执行`,
                            thinkPrompt: `逆谋`,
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
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            const command = this.skill.getData<number>('command');
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req).at(0);
            const result = room.getResult(req, 'option').result.at(0);
            if (target && result) {
                room.directLine(from, [target]);
                if (result === 'nimou.exec') {
                    room.broadcast({
                        type: 'None',
                        audio: 'generals/xl/xl.jiachong/nimou4.mp3',
                    });
                    await room.xiance({
                        from,
                        to: target,
                        command,
                        execute: true,
                        source: data,
                        reason: this.name,
                    });
                }
                if (result === 'nimou.damage') {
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
                                    values: [
                                        { type: 'string', value: this.name },
                                    ],
                                },
                            },
                        ],
                        audio: 'generals/xl/xl.jiachong/nimou5.mp3',
                    });
                    await room.damage({
                        from,
                        to: target,
                        source: data,
                        reason: this.name,
                    });
                }
            }
            from.removeMark('mark.nimou');
            await this.skill.removeSelf();
        },
    })
);

export const chanyu = sgs.Skill({
    name: 'xl.jiachong.chanyu',
});

chanyu.addEffect(
    sgs.TriggerEffect({
        audio: ['xl/xl.jiachong/chanyu1', 'xl/xl.jiachong/chanyu2'],
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                !data.isOwner(player) &&
                data.executor.hasCardsInArea()
            );
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '谄谀',
                                    timebar: room.responseTime,
                                    prompt: '谄谀，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '谄谀',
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
            const card = room.getResultCards(req).at(0);
            if (card) {
                return await room.obtainCards({
                    player: from,
                    cards: [card],
                    movetype: CardPut.Up,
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
            const move = context.cost as MoveCardEvent;
            const card = move.getCard((v) => true);
            if (card) {
                this.setInvalids(this.name);
                const effect = await room.addEffect('chanyu.delay', target);
                effect.setData('color', card.color);
                target.setMark('mark.chanyu.color', `color${card.color}`, {
                    visible: true,
                });
                target.setMark('mark.chanyu', 0, {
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

export const chanyu_delay = sgs.TriggerEffect({
    name: 'chanyu.delay',
    trigger: EventTriggers.CardBeUse,
    can_trigger(room, player, data: UseEvent) {
        return (
            this.isOwner(player) &&
            data.from === player &&
            data.card &&
            data.card.color === this.getData('color')
        );
    },
    async cost(room, data, context) {
        const { from } = context;
        return await room.drawCards({
            player: from,
            source: data,
            reason: this.name,
        });
    },
    async effect(room, data, context) {
        const { from } = context;
        const mark = (from.getMark<number>('mark.chanyu') ?? 0) + 1;
        from.setMark('mark.chanyu', mark, {
            visible: true,
        });
        if (mark === room.getKingdomCount()) {
            room.broadcast({
                type: 'None',
                audio: 'generals/xl/xl.jiachong/chanyu3',
            });
            await room.damage({
                to: from,
                source: data,
                reason: this.name,
            });
            const phase = room.getCurrentPhase();
            if (phase) {
                await phase.end();
            }
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (this.player === data.player) {
                    this.player.removeMark('mark.chanyu');
                    this.player.removeMark('mark.chanyu.color');
                    await this.removeSelf();
                }
            },
        },
    ],
});

jiachong.addSkill(nimou);
jiachong.addSkill(chanyu);

sgs.loadTranslation({
    ['miaoji.nimou']: '逆谋',
    ['mark.nimou']: '逆谋',
    ['nimou.exec']: '执行妙计',
    ['nimou.damage']: '弃置妙计并造成伤害',
    ['mark.chanyu.color']: '谄谀',
    ['mark.chanyu']: '谄谀',
});
