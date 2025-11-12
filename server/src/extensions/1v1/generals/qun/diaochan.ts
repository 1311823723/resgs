import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const diaochan = sgs.General({
    name: '1v1.diaochan',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Female,
});

export const pianyi = sgs.Skill({
    name: '1v1.diaochan.pianyi',
});

pianyi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.OnStaged,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.stage_generals.includes(this.skill.sourceGeneral) &&
                !player.inturn
            );
        },
        async cost(room, data, context) {
            return await room.currentTurn.end();
        },
    })
);

export const biyue = sgs.Skill({
    name: '1v1.diaochan.biyue',
});

biyue.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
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

diaochan.addSkill(pianyi);
diaochan.addSkill(biyue);
