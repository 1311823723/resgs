import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const weiyan = sgs.General({
    name: 'weiyan',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const kuanggu = sgs.Skill({
    name: 'weiyan.kuanggu',
});

kuanggu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.CauseDamaged,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.data.kuanggu &&
                player.losshp > 0
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                maxTimes: data.number,
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.recoverhp({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        lifecycle: [
            {
                trigger: EventTriggers.ReduceHpStart,
                priority: 'before',
                async on_exec(room, data) {
                    //扣减体力前检测距离
                    if (data.is(sgs.DataType.ReduceHpEvent)) {
                        const damage = data.getDamage();
                        if (
                            damage &&
                            damage.from === this.player &&
                            this.player.distanceTo(damage.to) <= 1
                        ) {
                            damage.data.kuanggu = true;
                        }
                    }
                },
            },
        ],
    })
);
weiyan.addSkill(kuanggu);
