import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { LoseHpEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huanggai = sgs.General({
    name: 'ex.huanggai',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const kurou = sgs.Skill({
    name: 'ex.huanggai.kurou',
});

kurou.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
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
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `苦肉：你可以弃置一张牌，失去1点体力`,
                            thinkPrompt: '苦肉',
                        },
                    };
                },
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
        async effect(room, data, context) {
            const { from } = context;
            await room.losehp({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const zhaxiang = sgs.Skill({
    name: 'ex.huanggai.zhaxiang',
});

zhaxiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.LoseHp,
        can_trigger(room, player, data: LoseHpEvent) {
            return this.isOwner(player) && data.player === player;
        },
        context(room, player, data: LoseHpEvent) {
            return {
                maxTimes: data.number,
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: 3,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const phase = room.getCurrentPhase();
            if (phase.isOwner(from, Phase.Play)) {
                const mark = from.getMark<number>('mark.zhaxiang') ?? 0;
                from.setMark('mark.zhaxiang', mark + 1, {
                    visible: true,
                    source: this.name,
                });
                const effect1 = room.trigger_effects.find(
                    (v) => v.name === 'zhaxiang.delay1' && v.player === from
                );
                if (!effect1) {
                    await room.addEffect('zhaxiang.delay1', from);
                }
                const effect2 = room.state_effects.find(
                    (v) => v.name === 'zhaxiang.delay2' && v.player === from
                );
                if (!effect2) {
                    await room.addEffect('zhaxiang.delay2', from);
                }
            }
        },
    })
);

export const zhaxiang_delay1 = sgs.TriggerEffect({
    name: 'zhaxiang.delay1',
    trigger: EventTriggers.AssignTargeted,
    can_trigger(room, player, data: UseCardEvent) {
        return (
            this.isOwner(player) &&
            data.card &&
            data.card.name === 'sha' &&
            data.card.color === CardColor.Red
        );
    },
    async cost(room, data: UseCardEvent, context) {
        return await data.targetCantResponse([data.current.target]);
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

export const zhaxiang_delay2 = sgs.StateEffect({
    name: 'zhaxiang.delay2',
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return from.getMark<number>('mark.zhaxiang') ?? 0;
        }
    },
    [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
        if (
            this.isOwner(from) &&
            card.name === 'sha' &&
            card.color === CardColor.Red
        ) {
            return true;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                this.player?.removeMark('mark.zhaxiang');
                await this.removeSelf();
            },
        },
    ],
});

huanggai.addSkill(kurou);
huanggai.addSkill(zhaxiang);

sgs.loadTranslation({
    ['mark.zhaxiang']: '诈降',
});
