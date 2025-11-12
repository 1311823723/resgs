import { CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { General } from '../../../../core/general/general';
import { Gender } from '../../../../core/general/general.type';
import { StateEffect } from '../../../../core/skill/effect';
import {
    SkillTag,
    StateEffectType,
    PriorityType,
} from '../../../../core/skill/skill.types';

export const machao = sgs.General({
    name: '3v3.machao',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const mashu = sgs.copySkillWith('ex.machao.mashu', {
    name: '3v3.machao.mashu',
});
export const tieqi = sgs.copySkillWith('ex.machao.tieqi', {
    name: '3v3.machao.tieqi',
});

export const jinzi = sgs.Skill({
    name: '3v3.machao.jinzi',
});

jinzi.addEffect(
    sgs.StateEffect({
        regard_skill(room, player, data) {
            if (this.isOwner(player)) {
                return 'baiyinshizi';
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.MoveCardAfter2,
                priority: 'after',
                async on_exec(room, data) {
                    if (this.player) {
                        const has = this.player
                            .getEquipCards()
                            .find((c) => c.subtype === CardSubType.Armor);
                        this.setInvalids(this.name, !!has);
                    }
                },
            },
        ],
    })
);

jinzi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const sha = room.createVirtualCardByNone(
                        'sha',
                        undefined,
                        false
                    );
                    sha.custom.method = 1;
                    sha.custom.jinzi = true;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.subtype === CardSubType.Weapon;
                                },
                                onChange(type, item) {
                                    if (type === 'add') sha.addSubCard(item);
                                    if (type === 'remove') sha.delSubCard(item);
                                    sha.set({ attr: [] });
                                    this._use_or_play_vcard = sha;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '锦姿：你可以将一张武器牌当【杀】使用',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            from.reduceMark('__sha_times', 1);
            return true;
        },
    })
);

jinzi.addEffect(
    sgs.StateEffect({
        [StateEffectType.TargetMod_PassTimeCheck](from, card, target) {
            if (!target || card.custom.check) {
                return this.isOwner(from);
            }
            return this.isOwner(from) && card && card.custom.jinzi;
        },
    })
);

machao.addSkill(mashu);
machao.addSkill(tieqi);
machao.addSkill(jinzi);
