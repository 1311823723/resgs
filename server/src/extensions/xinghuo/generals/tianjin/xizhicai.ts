import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { RecoverHpEvent } from '../../../../core/event/types/event.hp';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const xizhicai = sgs.General({
    name: 'xizhicai',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const tiandu = sgs.Skill({
    name: 'xizhicai.tiandu',
});

tiandu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.JudgeResulted2,
        forced: 'cost',
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.JudgeEvent) &&
                data.player === player &&
                data.card
            );
        },
        async cost(room, data: JudgeEvent, context) {
            const { from } = context;
            return await room.obtainCards({
                player: from,
                cards: [data.card],
                source: data,
                reason: this.name,
            });
        },
    })
);

export const xianfu = sgs.Skill({
    name: 'xizhicai.xianfu',
});

xianfu.addEffect(
    sgs.TriggerEffect({
        audio: [`xizhicai/xianfu1`, `xizhicai/xianfu2`],
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.GameStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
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
                            prompt: `先辅：你可以选择一名其他角色，他受到伤害/回复体力后你受到等量伤害/回复等量体力`,
                            thinkPrompt: this.name,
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
            if (target) {
                target.setMark('mark.xianfu', true, {
                    visible: [from.playerId],
                });
                const effect1 = await room.addEffect('xianfu.delay1', from);
                const effect2 = await room.addEffect('xianfu.delay2', from);
                effect1.setData('target', target);
                effect2.setData('target', target);
                return true;
            }
        },
    })
);

export const xianfu_delay1 = sgs.TriggerEffect({
    audio: [`xizhicai/xianfu3`, `xizhicai/xianfu4`],
    name: 'xianfu.delay1',
    trigger: EventTriggers.InflictDamaged,
    can_trigger(room, player, data: DamageEvent) {
        if (this.isOwner(player) && player.alive) {
            const target = this.getData<GamePlayer>('target');
            return target && data.to === target && target.alive;
        }
    },
    context(room, player, data) {
        return {
            targets: [this.getData<GamePlayer>('target')],
        };
    },
    async cost(room, data: DamageEvent, context) {
        const {
            from,
            targets: [target],
        } = context;
        await room.damage({
            to: from,
            number: data.number,
            source: data,
            reason: this.name,
        });
        target.setMark('mark.xianfu', true, {
            visible: true,
        });
        return true;
    },
});

export const xianfu_delay2 = sgs.TriggerEffect({
    audio: [`xizhicai/xianfu5`, `xizhicai/xianfu6`],
    name: 'xianfu.delay2',
    trigger: EventTriggers.RecoverHpAfter,
    can_trigger(room, player, data: RecoverHpEvent) {
        if (this.isOwner(player) && player.alive && player.losshp > 0) {
            const target = this.getData<GamePlayer>('target');
            return target && data.player === target && target.alive;
        }
    },
    context(room, player, data) {
        return {
            targets: [this.getData<GamePlayer>('target')],
        };
    },
    async cost(room, data: RecoverHpEvent, context) {
        const {
            from,
            targets: [target],
        } = context;
        await room.recoverhp({
            player: from,
            number: data.number,
            source: data,
            reason: this.name,
        });
        target.setMark('mark.xianfu', true, {
            visible: true,
        });
        return true;
    },
});

export const chouce = sgs.Skill({
    name: 'xizhicai.chouce',
});

chouce.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.InflictDamaged,
        auto_directline: 1,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                count: data.number,
                maxTimes: data.number,
            };
        },
        getSelectors(room, context) {
            return {
                choose_draw: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `筹策：请选择一名角色，他摸一张牌（若为先辅角色则摸两张）`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose_drop: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item.hasCanDropCards(
                                        'hej',
                                        from,
                                        1,
                                        'xizhicai.chouce'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `筹策：请选择一名角色，弃置他的一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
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
                                    title: '筹策',
                                    timebar: room.responseTime,
                                    prompt: '筹策，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '筹策',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.judge({
                player: from,
                isSucc(result) {
                    return true;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: DamageEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;
            if (judge.success && judge.result) {
                if (judge.result.color === CardColor.Red) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_draw'),
                            context,
                        },
                    });
                    const target = room.getResultPlayers(req).at(0);
                    if (target) {
                        room.directLine(from, [target]);
                        if (target.hasMark('mark.xianfu')) {
                            await room.drawCards({
                                player: target,
                                count: 2,
                                source: data,
                                reason: this.name,
                            });
                            target.setMark('mark.xianfu', true, {
                                visible: true,
                            });
                        } else {
                            await room.drawCards({
                                player: target,
                                count: 1,
                                source: data,
                                reason: this.name,
                            });
                        }
                    }
                }
                if (judge.result.color === CardColor.Black) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_drop'),
                            context,
                        },
                    });
                    const target = room.getResultPlayers(req).at(0);
                    if (target) {
                        context.targets = [target];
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
            }
        },
    })
);

xizhicai.addSkill(tiandu);
xizhicai.addSkill(xianfu);
xizhicai.addSkill(chouce);

sgs.loadTranslation({
    ['mark.xianfu']: '先辅',
});
