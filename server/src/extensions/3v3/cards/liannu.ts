import { CardType, CardSubType } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { StateEffectType, PriorityType } from '../../../core/skill/skill.types';

export const liannu = sgs.CardUseEquip({
    name: 'liannu',
});

sgs.setCardData('liannu', {
    type: CardType.Equip,
    subtype: CardSubType.Weapon,
    rhyme: 'u',
    url: 'zhugeliannu',
    audio: 'zhugeliannu',
});

export const liannu_skill = sgs.Skill({
    name: 'liannu',
    attached_equip: 'liannu',
});

liannu_skill.addEffect(
    sgs.StateEffect({
        [StateEffectType.Range_Initial](from) {
            if (this.isOwner(from)) {
                return 1;
            }
        },
        [StateEffectType.TargetMod_CorrectTime](from, card, target) {
            if (this.isOwner(from) && card.name === 'sha') {
                return 3;
            }
        },
    })
);

liannu_skill.addEffect(
    sgs.TriggerEffect({
        anim: 'zhugeliannu_skill',
        audio: ['zhugeliannu'],
        auto_log: 1,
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
