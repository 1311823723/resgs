import { CardSuit, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import {
    UseCardEvent,
    UseCardToCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const lvmeng = sgs.General({
    name: '1v1.lvmeng',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const shenju = sgs.Skill({
    name: '1v1.lvmeng.shenju',
});
shenju.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.MaxHand_Correct](from) {
            if (this.isOwner(from)) {
                return from.room.players.find((v) => v !== from)?.inthp ?? 0;
            }
        },
    })
);

export const botu = sgs.Skill({
    name: '1v1.lvmeng.botu',
});

botu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data: TurnEvent) {
            if (this.isOwner(player) && data.player === player) {
                const uses: (UseCardEvent | UseCardToCardEvent)[] = [];
                room.getHistorys(
                    sgs.DataType.PhaseEvent,
                    (v) => v.isOwner(player, Phase.Play),
                    data
                ).forEach((v) => {
                    uses.push(
                        ...room.getHistorys(
                            sgs.DataType.UseCardEvent,
                            (d) => d.from === player,
                            v
                        )
                    );
                    uses.push(
                        ...room.getHistorys(
                            sgs.DataType.UseCardToCardEvent,
                            (d) => d.from === player,
                            v
                        )
                    );
                });
                if (uses.length < 4) return false;
                const suits: CardSuit[] = [];
                uses.forEach((v) => {
                    if (
                        !suits.includes(v.card.suit) &&
                        v.card.suit !== CardSuit.None
                    )
                        suits.push(v.card.suit);
                });
                return suits.length >= 4;
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            await room.executeExtraTurn(
                room.createEventData(sgs.DataType.TurnEvent, {
                    player: from,
                    isExtra: true,
                    phases: room.getRatedPhases(),
                    skipPhases: [],
                    source: undefined,
                    reason: this.name,
                })
            );
        },
    })
);

lvmeng.addSkill(shenju);
lvmeng.addSkill(botu);
