import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import {
    PreUseCardData,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { General } from '../../../../core/general/general';
import { Gender } from '../../../../core/general/general.type';
import { StateEffect } from '../../../../core/skill/effect';
import {
    SkillTag,
    StateEffectType,
    PriorityType,
} from '../../../../core/skill/skill.types';

export const machao = sgs.General({
    name: '1v1.machao',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const tieqi = sgs.Skill({
    name: '1v1.machao.tieqi',
});

tieqi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.judge({
                player: from,
                isSucc(result) {
                    return result.color === CardColor.Red;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const {
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;

            if (judge?.success) {
                await data.targetCantResponse([target]);
            }
        },
    })
);

export const xiaoxi = sgs.Skill({
    name: '1v1.machao.xiaoxi',
});

xiaoxi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.OnStaged,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.stage_generals.includes(this.skill.sourceGeneral)
            );
        },
        async choose(room, data, context) {
            const { from } = context;
            return await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('sha'),
                source: data,
                reason: this.name,
                reqOptions: {
                    canCancle: true,
                    prompt: `@xiaoxi`,
                    thinkPrompt: this.name,
                },
                useNow: false,
            });
        },
        async cost(room, data, context) {
            const use = context.choose as PreUseCardData;
            return await use.handleUse();
        },
    })
);

machao.addSkill(tieqi);
machao.addSkill(xiaoxi);

sgs.loadTranslation({
    ['@xiaoxi']: '骁袭：你可以视为使用一张【杀】',
});
