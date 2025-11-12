import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';

export const niujin = sgs.General({
    name: '1v1.niujin',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const cuorui = sgs.Skill({
    name: '1v1.niujin.cuorui',
});

cuorui.addEffect(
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
        async cost(room, data, context) {
            const { from } = context;
            const generals = room
                .getGenerals(from.getMark<string[]>('1v1_generals') ?? [])
                .filter((v) => !v.getMark('1v1.staged'));
            return await room.drawCards({
                player: from,
                count: generals.length - 2,
                source: data,
                reason: this.name,
            });
        },
    })
);

cuorui.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.JudgePhaseStart,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.PhaseEvent) &&
                data.phase === Phase.Judge &&
                data.executor === player &&
                !data.isComplete
            );
        },
        async effect(room, data, context) {
            await room.currentTurn.skipPhase();
            this.setInvalids(this.name, true);
        },
    })
);

export const liewei = sgs.Skill({
    name: '1v1.niujin.liewei',
});

liewei.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) &&
                data.player !== player &&
                data.killer === player
            );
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
    })
);

niujin.addSkill(cuorui);
niujin.addSkill(liewei);
