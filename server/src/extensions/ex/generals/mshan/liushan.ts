import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import {
    PreUseCardData,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const liushan = sgs.General({
    name: 'ex.liushan',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
    lord: true,
});

export const fangquan = sgs.Skill({
    name: 'ex.liushan.fangquan',
});

fangquan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        // audio: [`liushan/ex.liushan/fangquan1`],
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseStart,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) && data.isOwner(player) && !data.isComplete
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            await room.currentTurn.skipPhase();
            const effect = await room.addEffect('fangquan.delay', from);
            effect.setData('turn', room.currentTurn);
            await room.addEffect('ex.fangquan.delay', from);
            return true;
        },
    })
);

export const fangquan_delay = sgs.StateEffect({
    name: 'ex.fangquan.delay',
    [StateEffectType.MaxHand_Initial](from) {
        if (this.isOwner(from)) {
            return from.maxhp;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const xiangle = sgs.Skill({
    name: 'ex.liushan.xiangle',
});

xiangle.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.BecomeTargeted,
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                                filter(item, selected) {
                                    return item.type === CardType.Basic;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `享乐，你需要弃置一张基本牌，否则【杀】对${context.from?.gameName}无效`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.current.target === player
            );
        },
        async cost(room, data: UseCardEvent, context) {
            context.targets = [data.from];
            const req = await room.doRequest({
                player: data.from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            const drop = await room.dropCards({
                player: data.from,
                cards,
                source: data,
                reason: this.name,
            });
            if (!drop) {
                await data.invalidCurrent();
            }
            return true;
        },
    })
);

export const ruoyu = sgs.Skill({
    name: '~ex.liushan.ruoyu',
});

ruoyu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Awake],
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        awakeCondition(room, player, data) {
            const min = Math.min(...room.playerAlives.map((v) => v.inthp));
            return player.inthp === min;
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.changeMaxHp({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.recoverhp({
                player: from,
                source: data,
                reason: this.name,
            });
            await room.addSkill('~ex.liushan.jijiang', from, {
                source: this.name,
                showui: 'default',
            });
        },
    })
);

export const jijiang = sgs.Skill({ name: '~ex.liushan.jijiang' });

jijiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        trigger: EventTriggers.NeedUseCard2,
        auto_log: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const sha = room.createVirtualCardByNone(
                        'sha',
                        undefined,
                        false
                    );
                    sha.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: [sha.vdata],
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '激将：请选择此【杀】的目标（由其他蜀势力角色代替你出杀）',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('sha')
            ) {
                return (
                    room.playerAlives.filter(
                        (v) => v !== player && v.kingdom === 'shu'
                    ).length > 0
                );
            }
        },
        async effect(room, data: PreUseCardData, context) {
            const { from } = context;
            room.deleteVirtualCard(data.card);
            data.used.card = undefined;
            const players = room.playerAlives.filter(
                (v) => v !== from && v.kingdom === 'shu'
            );
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['sha'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@jijiang`,
                            thinkPrompt: `@@jijiang`,
                        },
                    });
                    if (play) {
                        data.used.card = room.createVirtualCardByData(
                            play.card.vdata
                        );
                        break;
                    }
                }
            }
            if (!data.used.card) {
                data.cancel = true;
            }
        },
    })
);

jijiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        trigger: EventTriggers.NeedPlayCard1,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.has('sha')
            ) {
                return (
                    room.playerAlives.filter(
                        (v) => v !== player && v.kingdom === 'shu'
                    ).length > 0
                );
            }
        },
        async effect(room, data: NeedPlayCardData, context) {
            const { from } = context;
            const players = room.playerAlives.filter(
                (v) => v !== from && v.kingdom === 'shu'
            );
            if (players.length) {
                for (const player of players) {
                    const play = await room.needPlayCard({
                        from: player,
                        cards: ['sha'],
                        source: data,
                        reason: this.name,
                        notMoveHandle: true,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@jijiang`,
                            thinkPrompt: `@@jijiang`,
                        },
                    });
                    if (play) {
                        const sha = room.createVirtualCardByData(
                            play.card.vdata
                        );
                        data.played = (await room.prePlayCard(
                            Object.assign(
                                {
                                    from,
                                    card: sha,
                                },
                                data.copy()
                            )
                        )) as any;
                        break;
                    }
                }
            }
        },
    })
);

liushan.addSkill(fangquan);
liushan.addSkill(xiangle);
liushan.addSkill(ruoyu);
liushan.addSkill(jijiang, true);
