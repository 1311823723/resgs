import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const guanping = sgs.General({
    name: 'guanping',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const longyin = sgs.Skill({
    name: 'guanping.longyin',
});

longyin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardEvent) {
            if (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'sha' &&
                data.from
            ) {
                const phase = room.getCurrentPhase();
                return phase.isOwner(data.from, Phase.Play);
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `龙吟，你可以弃置一张牌令【杀】不计入次数。若为红色【杀】，你摸一张牌。`,
                            thinkPrompt: `龙吟`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { from, cards } = context;
            data.from.reduceMark('__sha_times', 1);
            if (data.card.color === CardColor.Red) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

guanping.addSkill(longyin);
