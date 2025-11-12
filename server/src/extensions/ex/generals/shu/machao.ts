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
    name: 'ex.machao',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const mashu = sgs.Skill({
    name: 'ex.machao.mashu',
});

mashu.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.Distance_Correct](from, to) {
            if (this.isOwner(from)) {
                return -1;
            }
        },
    })
);

export const tieqi = sgs.Skill({
    name: 'ex.machao.tieqi',
});

tieqi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.AssignTargeted,
        getSelectors(room, context) {
            return {
                choose_card: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 2,
                                count: 1,
                                selectable: target.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === context.suit;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `铁骑，你需要弃置一张${sgs.getTranslation(
                                'suit' + context.suit
                            )}牌，否则不能响应【杀】`,
                            thinkPrompt: '铁骑',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.judge({
                player: from,
                isSucc(result) {
                    return true;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const {
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;
            if (judge?.success) {
                if (!this.getData('invalids')) {
                    const effect = await room.addEffect(`ex.tieqi.invalids`);
                    this.setData('invalids', effect);
                }
                target.setMark('mark.tieqi', true, {
                    visible: true,
                });
                //drop
                context.suit = judge.card?.suit;
                const drop_req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_card'),
                        context,
                    },
                });
                const cards = room.getResultCards(drop_req);
                const drop = await room.dropCards({
                    player: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
                if (!drop) {
                    await data.targetCantResponse([target]);
                }
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                priority: 'after',
                async on_exec(room, data) {
                    const skill = this.getData<StateEffect>('invalids');
                    if (skill) {
                        await skill.removeSelf();
                    }
                    this.removeData('invalids');
                    room.players.forEach((v) => v.removeMark('mark.tieqi'));
                },
            },
        ],
    })
);

export const tieqi_invalids = sgs.StateEffect({
    name: 'ex.tieqi.invalids',
    [StateEffectType.Skill_Invalidity](effect) {
        return (
            effect.player &&
            effect.player.hasMark('mark.tieqi') &&
            effect.skill &&
            !effect.skill.data.attached_equip &&
            !effect.hasTag(SkillTag.Lock)
        );
    },
});

machao.addSkill(mashu);
machao.addSkill(tieqi);
