import { CardColor } from '../../../../core/card/card.types';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Skill } from '../../../../core/skill/skill';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const sunce = sgs.General({
    name: 'ex.sunce',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const jiang = sgs.Skill({
    name: 'ex.sunce.jiang',
});

jiang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                ((data.card.name === 'sha' &&
                    data.card.color === CardColor.Red) ||
                    data.card.name === 'juedou') &&
                data.isFirstTarget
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
    })
);

jiang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.current.target === player &&
                data.card &&
                ((data.card.name === 'sha' &&
                    data.card.color === CardColor.Red) ||
                    data.card.name === 'juedou')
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
    })
);

export const hunzi = sgs.Skill({
    name: 'ex.sunce.hunzi',
});

hunzi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Awake],
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        awakeCondition(room, player, data) {
            return player.hp <= 2;
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.changeMaxHp({
                player: from,
                number: -1,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            from.setData('hunshang.awake', true);
            await room.addSkill('ex.sunce.yingzi', from, {
                source: this.name,
                showui: 'default',
            });
            await room.addSkill('ex.sunce.yinghun', from, {
                source: this.name,
                showui: 'default',
            });
        },
    })
);

export const yingzi = sgs.Skill({
    name: 'ex.sunce.yingzi',
});

yingzi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            data.ratedDrawnum++;
            return true;
        },
    })
);

yingzi.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.MaxHand_Initial](from) {
            if (this.isOwner(from)) {
                return from.maxhp;
            }
        },
    })
);

export const yinghun = sgs.Skill({
    name: 'ex.sunce.yinghun',
});

yinghun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.losshp > 0
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options: CustomString[] = [];
                    if (from.losshp > 1) {
                        options.push({
                            text: 'yinghun.draw',
                            values: [{ type: 'number', value: from.losshp }],
                        });
                        options.push({
                            text: 'yinghun.drop',
                            values: [{ type: 'number', value: from.losshp }],
                        });
                        return {
                            selectors: {
                                player: room.createChoosePlayer({
                                    step: 2,
                                    count: 1,
                                    filter(item, selected) {
                                        return item !== from;
                                    },
                                }),
                                option: room.createChooseOptions({
                                    step: 1,
                                    count: 1,
                                    selectable: options,
                                }),
                            },
                            options: {
                                canCancle: true,
                                showMainButtons: false,
                                prompt: `英魂，请选择一个选项并选择一名其他角色令其执行`,
                                thinkPrompt: `英魂`,
                            },
                        };
                    } else {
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
                                prompt: `英魂，请选择一名其他角色让他摸一张牌，再弃置一张牌`,
                                thinkPrompt: this.name,
                            },
                        };
                    }
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const count = context.count as number;
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 1,
                                count,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `英魂，你需要弃置${count}张牌`,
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
                req_result,
            } = context;
            let result = req_result.results.option?.result as string[];
            const drawnum = result?.includes('yinghun.draw') ? from.losshp : 1;
            const dropnum = result?.includes('yinghun.drop') ? from.losshp : 1;
            context.count = dropnum;
            return await room.drawCards({
                player: target,
                count: drawnum,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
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
        },
    })
);

export const zhiba = sgs.Skill({
    name: '~ex.sunce.zhiba',
    global(room, to) {
        return this.player !== to && to.kingdom === 'wu';
    },
});

zhiba.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.player &&
                !this.isOwner(player) &&
                player.kingdom === 'wu' &&
                data.isOwner(player) &&
                player.canPindian([this.player], this.name)
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {},
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `是否发动技能：制霸`,
                        },
                    };
                },
            };
        },
        context(room, player, data) {
            return {
                targets: [this.player],
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (target.getData('hunshang.awake')) {
                const ret = await room.chooseYesOrNo(target, {
                    prompt: '@zhiba_response',
                    thinkPrompt: this.name,
                });
                if (ret) return false;
            }
            return await room.pindian({
                from,
                targets: [target],
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@zhiba`,
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const pindian = context.cost as PindianEvent;
            if (pindian.lose.includes(from)) {
                await room.chooseYesOrNo(
                    target,
                    { prompt: '@zhiba_obtain', thinkPrompt: this.name },
                    async () => {
                        await room.obtainCards({
                            player: target,
                            cards: [...pindian.cards.values()].filter(
                                (v) => v.area === room.discardArea
                            ),
                            source: data,
                            reason: this.name,
                        });
                    }
                );
            }
        },
    })
);

sunce.addSkill(jiang);
sunce.addSkill(hunzi);
sunce.addSkill(yingzi, true);
sunce.addSkill(yinghun, true);
sunce.addSkill(zhiba);
