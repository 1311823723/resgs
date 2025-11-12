import { CardType, CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import {
    UseCardEvent,
    UseCardToCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huangyueying = sgs.General({
    name: 'wz.huangyueying',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Female,
});

export const jizhi = sgs.Skill({
    name: 'wz.huangyueying.jizhi',
});

jizhi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardEvent | UseCardToCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.type === CardType.Scroll &&
                data.from === player
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const mark = from.getMark<number>('mark.jizhi') ?? 0;
            from.setMark('mark.jizhi', mark + 1, {
                visible: true,
                source: this.name,
            });
            const effect = room.state_effects.find(
                (v) => v.name === 'jizhi.delay' && v.player === from
            );
            if (!effect) {
                await room.addEffect('jizhi.delay', from);
            }
        },
    })
);

export const qicai = sgs.Skill({
    name: 'wz.huangyueying.qicai',
});

qicai.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
            return (
                this.isOwner(from) &&
                sgs.utils.getCardType(card.name) === CardType.Scroll
            );
        },
    })
);

qicai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.MoveCardBefore1,
        can_trigger(room, player, data: MoveCardEvent) {
            if (this.isOwner(player)) {
                return data.has_filter((v, c) => {
                    return (
                        v.player !== player &&
                        (c.subtype === CardSubType.Treasure ||
                            c.subtype === CardSubType.Armor) &&
                        v.fromArea === player.equipArea &&
                        (v.reason === MoveCardReason.Obtain ||
                            v.reason === MoveCardReason.DisCard)
                    );
                });
            }
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const cards = data.getCards((v, c) => {
                return (
                    v.player !== from &&
                    (c.subtype === CardSubType.Treasure ||
                        c.subtype === CardSubType.Armor) &&
                    v.fromArea === from.equipArea &&
                    (v.reason === MoveCardReason.Obtain ||
                        v.reason === MoveCardReason.DisCard)
                );
            });
            await data.cancle(cards);
            return true;
        },
    })
);

huangyueying.addSkill(jizhi);
huangyueying.addSkill(qicai);
