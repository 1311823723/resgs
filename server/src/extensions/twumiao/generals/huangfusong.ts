import { GameCard } from '../../../core/card/card';
import { CardPut } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { DamageEvent } from '../../../core/event/types/event.damage';
import { DyingEvent } from '../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { Skill } from '../../../core/skill/skill';
import { SkillTag, StateEffectType } from '../../../core/skill/skill.types';

export const huangfusong = sgs.General({
    name: 'wumiao.huangfusong',
    kingdom: 'qun',
    hp: [1, 4],
    gender: Gender.Male,
});

export const chaozhen = sgs.Skill({
    name: 'wumiao.huangfusong.chaozhen',
});

chaozhen.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = ['chaozhen.field', 'chaozhen.draw'];
                    const cards = room.getOnFieldCards();
                    if (cards.length === 0) {
                        options[0] = '!' + options[0];
                    }
                    if (room.drawArea.count === 0) {
                        options[1] = '!' + options[1];
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `朝镇，你可以选择一个区域获得其中点数最小的牌`,
                            thinkPrompt: `朝镇`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('chaozhen.field')) {
                const cards = room.getOnFieldCards();
                const min = Math.min(...cards.map((v) => v.number));
                sgs.utils.shuffle(cards);
                return await room.obtainCards({
                    player: from,
                    cards: [cards.find((v) => v.number === min)],
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('chaozhen.draw')) {
                const cards = room.drawArea.cards;
                const min = Math.min(...cards.map((v) => v.number));
                return await room.obtainCards({
                    player: from,
                    cards: [cards.find((v) => v.number === min)],
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            const move = context.cost as MoveCardEvent;
            const card = move.getCard((v) => true);
            if (card.number === 1) {
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                if (this.skill) {
                    this.skill.setInvalids(this.name, true);
                } else {
                    this.setInvalids(this.name, true);
                }
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    if (this.skill) {
                        this.skill.setInvalids(this.name, false);
                    } else {
                        this.setInvalids(this.name, false);
                    }
                },
            },
        ],
    })
);

chaozhen.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return this.isOwner(player) && data.player === player;
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = ['chaozhen.field', 'chaozhen.draw'];
                    const cards = room.getOnFieldCards();
                    if (cards.length === 0) {
                        options[0] = '!' + options[0];
                    }
                    if (room.drawArea.count === 0) {
                        options[1] = '!' + options[1];
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `朝镇，你可以选择一个区域获得其中点数最小的牌`,
                            thinkPrompt: `朝镇`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('chaozhen.field')) {
                const cards = room.getOnFieldCards();
                const min = Math.min(...cards.map((v) => v.number));
                sgs.utils.shuffle(cards);
                return await room.obtainCards({
                    player: from,
                    cards: [cards.find((v) => v.number === min)],
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('chaozhen.draw')) {
                const cards = room.drawArea.cards;
                const min = Math.min(...cards.map((v) => v.number));
                return await room.obtainCards({
                    player: from,
                    cards: [cards.find((v) => v.number === min)],
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            const move = context.cost as MoveCardEvent;
            const card = move.getCard((v) => true);
            if (card.number === 1) {
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                if (this.skill) {
                    this.skill.setInvalids(this.name, true);
                } else {
                    this.setInvalids(this.name, true);
                }
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    if (this.skill) {
                        this.skill.setInvalids(this.name, false);
                    } else {
                        this.setInvalids(this.name, false);
                    }
                },
            },
        ],
    })
);

export const lianjie = sgs.Skill({
    name: 'wumiao.huangfusong.lianjie',
});

lianjie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.subcards.length > 0 &&
                data.card.subcards.every((card) =>
                    room.hasHistorys(
                        sgs.DataType.MoveCardEvent,
                        (v) =>
                            v.has_filter(
                                (d, c) =>
                                    d.fromArea === player.handArea && c === card
                            ),
                        data
                    )
                ) &&
                player.getHandCards().every((v) => data.card.number <= v.number)
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        !item.hasMark('mark.wm.lianxie') &&
                                        item.hasHandCards()
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `连携，你可以选择一名角色，将他点数最小的一张手牌置于牌堆底`,
                            thinkPrompt: `连携`,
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
            const cards = target.getHandCards();
            const min = Math.min(...cards.map((v) => v.number));
            return await room.puto({
                player: from,
                cards: [cards.find((v) => v.number === min)],
                toArea: room.drawArea,
                animation: true,
                puttype: CardPut.Down,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            target.setMark('mark.wm.lianxie', true);
            const count = from.maxhp - from.getHandCards().length;
            if (count > 0) {
                const draw = await room.drawCards({
                    player: from,
                    count,
                    source: data,
                    reason: this.name,
                });
                const cards = draw.getCards((d, c) => c.area === from.handArea);
                cards.forEach((v) => {
                    v.setMark('mark.wm.lianxie', true);
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data: UseCardEvent) {
                    room.players.forEach((v) => {
                        v.removeMark('mark.wm.lianxie');
                    });
                },
            },
        ],
    })
);

lianjie.addEffect(
    sgs.StateEffect({
        [StateEffectType.TargetMod_PassTimeCheck](from, card, target) {
            if (!target || card.custom.check) {
                return this.isOwner(from);
            }
            return (
                this.isOwner(from) &&
                card &&
                card.subcards.length === 1 &&
                card.subcards.at(0).hasMark('mark.wm.lianxie')
            );
        },
        [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
            return (
                this.isOwner(from) &&
                card &&
                card.subcards.length === 1 &&
                card.subcards.at(0).hasMark('mark.wm.lianxie')
            );
        },
    })
);

export const jiangxian = sgs.Skill({
    name: 'wumiao.huangfusong.jiangxian',
});

jiangxian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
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
                        prompt: `将贤：你可以令本回合因“连携”获得的牌造成的伤害增加，但回合结束后需要失去“朝镇”或“连携”`,
                    });
                },
            };
        },
        async effect(room, data, context) {
            const { from } = context;
            const effect1 = await room.addEffect('wm.jiangxian.delay1', from);
            const effect2 = await room.addEffect('wm.jiangxian.delay2', from);
        },
    })
);

export const jiangxian_delay1 = sgs.TriggerEffect({
    name: 'wm.jiangxian.delay1',
    mark: ['mark.wm.lianxie'],
    trigger: EventTriggers.CauseDamage1,
    can_trigger(room, player, data: DamageEvent) {
        return (
            this.isOwner(player) &&
            data.from === player &&
            room.hasHistorys(
                sgs.DataType.DamageEvent,
                (v) => v !== data && v.number > 0 && v.from === player,
                room.currentTurn
            )
        );
    },
    async cost(room, data: DamageEvent, context) {
        const { from } = context;
        const count = room.getHistorys(
            sgs.DataType.DamageEvent,
            (v) => v !== data && v.number > 0 && v.from === from,
            room.currentTurn
        ).length;
        data.number += count;
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: UseCardEvent) {
                await this.removeSelf();
            },
        },
    ],
});

export const jiangxian_delay2 = sgs.TriggerEffect({
    name: 'wm.jiangxian.delay2',
    trigger: EventTriggers.TurnEnd,
    can_trigger(room, player, data: TurnEvent) {
        return (
            this.isOwner(player) &&
            data.player === player &&
            room.skills.find(
                (v) =>
                    v.player === player &&
                    (v.name === 'wumiao.huangfusong.chaozhen' ||
                        v.name === 'wumiao.huangfusong.lianxie')
            )
        );
    },
    getSelectors(room, context) {
        return {
            choose: () => {
                return {
                    selectors: {
                        option: room.createChooseOptions({
                            step: 1,
                            count: 1,
                            selectable: context.handles,
                        }),
                    },
                    options: {
                        canCancle: false,
                        prompt: '将贤：请选择一个技能失去',
                        showMainButtons: false,
                        thinkPrompt: '将贤',
                    },
                };
            },
        };
    },
    async cost(room, data: TurnEvent, context) {
        const { from } = context;
        const skills = room.skills.filter(
            (v) =>
                v.player === from &&
                (v.name === 'wumiao.huangfusong.chaozhen' ||
                    v.name === 'wumiao.huangfusong.lianxie')
        );
        if (skills.length === 1) {
            await skills.at(0).removeSelf();
        } else if (skills.length > 1) {
            context.handles = skills.map((v) => v.name);
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result.at(0) as string;
            if (result) {
                const skill = skills.find((v) => v.name === result);
                await skill?.removeSelf();
            }
        }
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: UseCardEvent) {
                await this.removeSelf();
            },
        },
    ],
});

huangfusong.addSkill(chaozhen);
huangfusong.addSkill(lianjie);
huangfusong.addSkill(jiangxian);

sgs.loadTranslation({
    ['chaozhen.field']: '场上',
    ['chaozhen.draw']: '牌堆',
    ['mark.wm.lianxie']: '连携',
});
