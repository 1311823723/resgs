import { EventTriggers } from '../../../../../core/event/triggers';
import { DamageEvent } from '../../../../../core/event/types/event.damage';
import { UseCardEvent } from '../../../../../core/event/types/event.use';
import { Gender } from '../../../../../core/general/general.type';
import { Phase } from '../../../../../core/player/player.types';
import { GameRoom } from '../../../../../core/room/room';
import {
    PriorityType,
    StateEffectType,
} from '../../../../../core/skill/skill.types';

function checkLiubeiLevel(room: GameRoom) {
    const wuhu = room.getEffect(room.getMark<number>('#wuhujiangdaqi'));
    return wuhu ? wuhu.isOpen() && wuhu.check() : false;
}

export const huangzhong = sgs.General({
    name: 'wars.huangzhong',
    kingdom: 'shu',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const liegong = sgs.Skill({
    name: 'wars.huangzhong.liegong',
});

liegong.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            if (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player
            ) {
                const phase = room.getCurrentPhase();
                if (phase.isOwner(player, Phase.Play)) {
                    const target = data.current.target;
                    const count = target.getHandCards().length;
                    return count >= player.hp || count <= player.range;
                }
            }
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const { targets } = context;
            return await data.targetCantResponse(targets);
        },
    })
);

liegong.addEffect(
    sgs.StateEffect({
        [StateEffectType.Range_Correct](from) {
            const room = this.room;
            if (this.isOwner(from) && checkLiubeiLevel(room)) {
                return 1;
            }
        },
    })
);

huangzhong.addSkill(liegong);

export const huangzhong_v2025 = sgs.General({
    name: 'wars.v2025.huangzhong',
    kingdom: 'shu',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const liegong_v2025 = sgs.Skill({
    name: 'wars.v2025.huangzhong.liegong',
});

liegong_v2025.addEffect(
    sgs.TriggerEffect({
        auto_directline: 1,
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            if (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player
            ) {
                const phase = room.getCurrentPhase();
                const target = data.current.target;
                if (phase.isOwner(player, Phase.Play) && target) {
                    const count = target.getHandCards().length;
                    return count >= player.hp || count <= player.range;
                }
            }
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const { targets } = context;
            return await data.targetCantResponse(targets);
        },
        async effect(room, data: UseCardEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            const count = target.getHandCards().length;
            if (count >= from.hp && count <= from.range) {
                const effect = await room.addEffect('liegong.delay', from);
                effect.setData('data', data);
                effect.setData('target', target);
                effect.setData('channel', data.card);
            }
        },
    })
);

liegong_v2025.addEffect(
    sgs.StateEffect({
        [StateEffectType.Range_Correct](from) {
            const room = this.room;
            if (this.isOwner(from) && checkLiubeiLevel(room)) {
                return 1;
            }
        },
    })
);

export const liegong_delay = sgs.TriggerEffect({
    name: 'liegong.delay',
    trigger: EventTriggers.CauseDamage1,
    can_trigger(room, player, data: DamageEvent) {
        return (
            this.isOwner(player) &&
            this.getData('target') === data.to &&
            this.getData('channel') === data.channel
        );
    },
    async cost(room, data: DamageEvent, context) {
        data.number++;
        await this.removeSelf();
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.UseCardEnd3,
            async on_exec(room, data) {
                if (this.getData('data') === data) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

huangzhong_v2025.addSkill(liegong_v2025);
