import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const zhangchunhua = sgs.General({
    name: 'zhangchunhua',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Female,
});

export const jueqing = sgs.Skill({
    name: 'zhangchunhua.jueqing',
});

jueqing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.DamageStart,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && data.from === player && data.to;
        },
        async cost(room, data: DamageEvent, context) {
            return await data.prevent();
        },
        async effect(room, data: DamageEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            await room.losehp({
                player: data.to,
                number: data.number,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const shangshi = sgs.Skill({
    name: 'zhangchunhua.shangshi',
});

shangshi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: [
            EventTriggers.MoveCardAfter2,
            EventTriggers.ReduceHpAfter,
            EventTriggers.RecoverHpAfter,
            EventTriggers.MaxHpChangeAfter,
        ],
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                player.getHandCards().length < player.losshp
            ) {
                if (
                    data.trigger === EventTriggers.MoveCardAfter2 &&
                    data.is(sgs.DataType.MoveCardEvent)
                ) {
                    return (
                        data.has_lose(player, 'h') || data.has_obtain(player)
                    );
                }
                if (
                    data.trigger === EventTriggers.ReduceHpAfter &&
                    data.is(sgs.DataType.ReduceHpEvent)
                ) {
                    return data.player === player;
                }
                if (
                    data.trigger === EventTriggers.RecoverHpAfter &&
                    data.is(sgs.DataType.RecoverHpEvent)
                ) {
                    return data.player === player;
                }
                if (
                    data.trigger === EventTriggers.MaxHpChangeAfter &&
                    data.is(sgs.DataType.ChangeMaxHpEvent)
                ) {
                    return data.player === player;
                }
            }
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const count =
                Math.min(from.losshp, from.maxhp) - from.getHandCards().length;
            return await room.drawCards({
                player: from,
                count,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhangchunhua.addSkill(jueqing);
zhangchunhua.addSkill(shangshi);
