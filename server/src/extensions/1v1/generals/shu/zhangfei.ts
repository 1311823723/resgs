import { CardSubType } from '../../../../core/card/card.types';
import { EventData } from '../../../../core/event/data';
import { EventTriggers } from '../../../../core/event/triggers';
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
    name: '1v1.zhangfei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const paoxiao = sgs.Skill({
    name: '1v1.zhangfei.paoxiao',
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

zhangfei.addSkill(paoxiao);
