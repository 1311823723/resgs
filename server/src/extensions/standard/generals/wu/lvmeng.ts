import {
    CardColor,
    CardSuit,
    CardType,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import {
    UseCardEvent,
    UseCardToCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const lvmeng = sgs.General({
    name: 'lvmeng',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const keji = sgs.Skill({
    name: 'lvmeng.keji',
});

keji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.DropPhaseStart,
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                const uses: (UseCardEvent | PlayCardEvent)[] = [];
                room.getHistorys(
                    sgs.DataType.PhaseEvent,
                    (v) => v.isOwner(player, Phase.Play),
                    room.currentTurn
                ).forEach((v) => {
                    uses.push(
                        ...room.getHistorys(
                            sgs.DataType.UseCardEvent,
                            (d) =>
                                d.from === player &&
                                d.card &&
                                d.card.name === 'sha',
                            v
                        )
                    );
                    uses.push(
                        ...room.getHistorys(
                            sgs.DataType.PlayCardEvent,
                            (d) =>
                                d.from === player &&
                                d.card &&
                                d.card.name === 'sha',
                            v
                        )
                    );
                });

                return uses.length === 0;
            }
        },
        async cost(room, data: PhaseEvent, context) {
            await data.skip();
            return true;
        },
    })
);

lvmeng.addSkill(keji);
