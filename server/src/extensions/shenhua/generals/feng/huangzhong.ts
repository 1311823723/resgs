import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import {
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huangzhong = sgs.General({
    name: 'huangzhong',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const liegong = sgs.Skill({
    name: 'huangzhong.liegong',
});

liegong.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            if (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player
            ) {
                const phase = room.getCurrentPhase();
                if (phase.isOwner(player, Phase.Play)) {
                    const target = data.current.target;
                    const count = target.getHandCards().length;
                    return count >= player.hp || count <= player.range;
                }
            }
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const { targets } = context;
            return await data.targetCantResponse(targets);
        },
    })
);

huangzhong.addSkill(liegong);
