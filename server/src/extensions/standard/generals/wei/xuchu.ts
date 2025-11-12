import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const xuchu = sgs.General({
    name: 'xuchu',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const luoyi = sgs.Skill({
    name: 'xuchu.luoyi',
});

luoyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.PhaseEvent) &&
                data.phase === Phase.Draw &&
                data.executor === player &&
                data.ratedDrawnum > 0
            );
        },
        async cost(room, data: PhaseEvent, context) {
            const { from } = context;
            data.ratedDrawnum--;
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            //luoyi.delay 来源：国战许褚
            const effect = await room.addEffect('luoyi.delay', from);
            effect.setData('turn', room.currentTurn);
        },
    })
);

xuchu.addSkill(luoyi);
