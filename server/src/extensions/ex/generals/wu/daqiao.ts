import { CardSuit, VirtualCardData } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const daqiao = sgs.General({
    name: 'ex.daqiao',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const guose = sgs.Skill({
    name: 'ex.daqiao.guose',
});

guose.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const le = room.createVirtualCardByNone(
                        'lebusishu',
                        undefined,
                        false
                    );
                    le.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === CardSuit.Diamond;
                                },
                                onChange(type, item) {
                                    if (type === 'add') le.addSubCard(item);
                                    if (type === 'remove') le.delSubCard(item);
                                    le.set();
                                    this._use_or_play_vcard = le;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '国色，你可以将一张方片牌当【乐不思蜀】使用',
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
                data.has('lebusishu')
            ) {
                const phase = room.getCurrentPhase();
                return phase.isOwner(player, Phase.Play);
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
            if (this.skill) {
                this.skill.setInvalids(this.name, true);
            } else {
                this.setInvalids(this.name, true);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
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

guose.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === CardSuit.Diamond;
                                },
                            }),
                            target: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return !!item.judgeCards.find(
                                        (v) => v.name === 'lebusishu'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '国色，你可以将一张方片牌当【乐不思蜀】使用',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const { from, cards } = context;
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
                targets: [target],
            } = context;
            const lebusishu = target.judgeCards.find(
                (v) => v.name === 'lebusishu'
            );
            if (lebusishu && lebusishu.subcards.length) {
                await room.dropCards({
                    player: from,
                    cards: lebusishu.subcards,
                    source: data,
                    reason: this.name,
                });
            }
            target.delDelayedScroll(lebusishu);
            await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
            if (this.skill) {
                this.skill.setInvalids(this.name, true);
            } else {
                this.setInvalids(this.name, true);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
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

export const liuli = sgs.Skill({
    name: 'ex.daqiao.liuli',
});

liuli.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.BecomeTarget,
        getSelectors(room, context) {
            const skill = this;
            return {
                skill_cost: () => {
                    const from = context.from;
                    const sha = context.sha as VirtualCardData;
                    const targets = context.targets;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        !targets.includes(item) &&
                                        from.rangeOf(item) &&
                                        targets[0].canUseCard(
                                            sha,
                                            [item],
                                            skill.name,
                                            {
                                                excluesCardTimesLimit: true,
                                                excluesCardDistanceLimit: true,
                                            }
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `流离，你可以弃置一张牌，转移【杀】的目标`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.current.target === player &&
                data.card.name === 'sha' &&
                player.hasCanDropCards('he', player, 1, this.name)
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.from, ...data.targets],
                sha: data.card.vdata,
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { targets } = context;
            await data.transferCurrent(targets.at(0));
        },
    })
);

daqiao.addSkill(guose);
daqiao.addSkill(liuli);

sgs.loadTranslation({
    ['@method:ex.daqiao.guose0']: '使用【乐不思蜀】',
    ['@method:ex.daqiao.guose1']: '弃置【乐不思蜀】',
});
