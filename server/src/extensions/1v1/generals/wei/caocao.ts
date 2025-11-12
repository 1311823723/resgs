import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { NeedPlayCardData } from '../../../../core/event/types/event.play';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const caocao = sgs.General({
    name: '1v1.caocao',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const jianxiong = sgs.Skill({
    name: '1v1.caocao.jianxiong',
});

jianxiong.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.InflictDamaged,
        forced: 'cost',
        auto_log: 1,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to &&
                data.channel?.hasSubCards()
            );
        },
        async cost(room, data: DamageEvent, context) {
            const { from } = context;
            return await room.obtainCards({
                player: from,
                cards: data.channel?.subcards,
                source: data,
                reason: this.name,
            });
        },
    })
);

caocao.addSkill(jianxiong);
