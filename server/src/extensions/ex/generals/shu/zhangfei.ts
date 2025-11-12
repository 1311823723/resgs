import { CardSubType } from '../../../../core/card/card.types';
import { EventData } from '../../../../core/event/data';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import {
    UseCardEvent,
    TargetListItem,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import { TriggerEffect } from '../../../../core/skill/effect';
import {
    SkillTag,
    StateEffectType,
    PriorityType,
} from '../../../../core/skill/skill.types';

export const zhangfei = sgs.General({
    name: 'olex.zhangfei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const paoxiao = sgs.Skill({
    name: 'olex.zhangfei.paoxiao',
});

paoxiao.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.TargetMod_PassTimeCheck](from, card, target) {
            return this.isOwner(from) && card.name === 'sha';
        },
    })
);

paoxiao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        tag: [SkillTag.Lock],
        priorityType: PriorityType.None,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data) {
            if (data.is(sgs.DataType.UseCardEvent)) {
                const { from, card } = data;
                return (
                    card.name === 'sha' &&
                    this.player === from &&
                    this.player.getMark<number>('__sha_times') >= 2
                );
            }
        },
    })
);

paoxiao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        tag: [SkillTag.Lock],
        trigger: EventTriggers.BeOffset,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.name === 'sha'
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const mark = from.getMark<number>('mark.paoxiao') ?? 0;
            from.setMark('mark.paoxiao', mark + 1, {
                visible: true,
                source: this.name,
            });
            const effect = room.trigger_effects.find(
                (v) => v.name === 'ex.paoxiao.delay' && v.player === from
            );
            if (!effect) {
                await room.addEffect('ex.paoxiao.delay', from);
            }
            return true;
        },
    })
);

export const paoxiao_delay = sgs.TriggerEffect({
    name: 'ex.paoxiao.delay',
    trigger: EventTriggers.CauseDamage2,
    can_trigger(room, player, data: DamageEvent) {
        return (
            this.isOwner(player) &&
            data.from === player &&
            data.channel &&
            data.channel.name === 'sha' &&
            player.hasMark('mark.paoxiao')
        );
    },
    async cost(room, data: DamageEvent, context) {
        const { from } = context;
        const mark = from.getMark<number>('mark.paoxiao') ?? 0;
        data.number += mark;
        from.removeMark('mark.paoxiao');
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                this.player?.removeMark('mark.paoxiao');
                await this.removeSelf();
            },
        },
    ],
});

export const tishen = sgs.Skill({
    name: 'olex.zhangfei.tishen',
});

tishen.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.losshp > 0
            );
        },
        async effect(room, data, context) {
            const { from } = context;
            const count = from.maxhp - from.hp;
            await room.recoverhp({
                player: from,
                number: count,
                source: data,
                reason: this.name,
            });
            await room.drawCards({
                player: from,
                count,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhangfei.addSkill(paoxiao);
zhangfei.addSkill(tishen);

sgs.loadTranslation({ ['mark.paoxiao']: '咆哮' });
