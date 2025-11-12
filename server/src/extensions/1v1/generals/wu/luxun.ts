import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import {
    SkillTag,
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const luxun = sgs.General({
    name: '1v1.luxun',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const qianxun = sgs.Skill({
    name: '1v1.luxun.qianxun',
});

qianxun.addEffect(
    sgs.StateEffect({
        [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
            if (target && target instanceof sgs.DataType.GamePlayer) {
                return (
                    this.isOwner(target) &&
                    (card.name === 'shunshouqianyang_1v1' ||
                        card.name === 'lebusishu')
                );
            }
        },
    })
);

export const lianying = sgs.Skill({
    name: '1v1.luxun.lianying',
});

lianying.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.has_lose(player, 'h') &&
                !player.hasHandCards()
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
    })
);

luxun.addSkill(qianxun);
luxun.addSkill(lianying);
