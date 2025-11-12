import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huanggai = sgs.General({
    name: '1v1.huanggai',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const kurou = sgs.Skill({
    name: '1v1.huanggai.kurou',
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
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `苦肉：你可以失去1点体力摸两张牌`,
                    });
                },
            };
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.losehp({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        },
    })
);

huanggai.addSkill(kurou);
