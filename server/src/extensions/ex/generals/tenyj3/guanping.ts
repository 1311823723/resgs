import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const guanping = sgs.General({
    name: 'tenex.guanping',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const longyin = sgs.Skill({
    name: 'tenex.guanping.longyin',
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
            const card = cards.at(0);
            if (card && card.number === data.card.number) {
                const jiezhong = room.skills.find(
                    (v) =>
                        v.name === 'tenex.guanping.jiezhong' &&
                        v.player === from
                );
                if (jiezhong) {
                    jiezhong.effects.forEach((v) => {
                        if (v.isLimit) {
                            v.player.setMark(`@limit:${v.id}`, '@limit-true', {
                                type: 'img',
                                visible: v.isOpen()
                                    ? true
                                    : [this.player.playerId],
                                url: '@limit-true',
                            });
                        }
                    });
                }
            }
        },
    })
);

export const jiezhong = sgs.Skill({
    name: 'tenex.guanping.jiezhong',
});

jiezhong.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.getHandCards().length < player.maxhp
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = from.maxhp - this.player.getHandCards().length;
            return await room.drawCards({
                player: from,
                count,
                source: data,
                reason: this.name,
            });
        },
    })
);

guanping.addSkill(longyin);
guanping.addSkill(jiezhong);
