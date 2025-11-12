import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import {
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huangzhong = sgs.General({
    name: 'ex.huangzhong',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const liegong = sgs.Skill({
    name: 'ex.huangzhong.liegong',
});

liegong.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player &&
                data.current.target &&
                (data.current.target.hp >= player.hp ||
                    data.current.target.getHandCards().length <=
                        player.getHandCards().length)
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async effect(room, data: UseCardEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (target.hp >= from.hp) {
                const effect = await room.addEffect('liegong.delay', from);
                effect.setData('data', data);
                effect.setData('target', target);
                effect.setData('channel', data.card);
            }
            if (target.getHandCards().length <= from.getHandCards().length) {
                await data.targetCantResponse([target]);
            }
        },
    })
);

liegong.addEffect(
    sgs.StateEffect({
        [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
            if (this.isOwner(from) && card && card.number && target) {
                return from.distanceTo(target) <= card.number;
            }
        },
    })
);

huangzhong.addSkill(liegong);
