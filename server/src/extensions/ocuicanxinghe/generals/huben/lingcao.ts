import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const lingcao = sgs.General({
    name: 'ol.lingcao',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const dujin = sgs.Skill({
    name: 'ol.lingcao.dujin',
});

dujin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            const { from } = context;
            data.ratedDrawnum += Math.ceil(from.getEquipCards().length / 2) + 1;
            return true;
        },
    })
);

lingcao.addSkill(dujin);
