import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const mizhu = sgs.General({
    name: 'wz.mizhu',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const jugu = sgs.Skill({
    name: 'wz.mizhu.jugu',
});

jugu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.GameStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: from.maxhp,
                source: data,
                reason: this.name,
            });
        },
    })
);

jugu.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.MaxHand_Correct](from) {
            if (this.isOwner(from)) {
                return from.maxhp;
            }
        },
    })
);

export const ziyuan = sgs.Skill({
    name: 'wz.mizhu.ziyuan',
});

ziyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            const skill = this;
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, -1],
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    const number = selected.reduce<number>(
                                        (total, value) => {
                                            return total + value.number;
                                        },
                                        0
                                    );
                                    return number + item.number <= 13;
                                },
                                canConfirm(selected) {
                                    return (
                                        selected.reduce<number>(
                                            (total, value) => {
                                                return total + value.number;
                                            },
                                            0
                                        ) === 13
                                    );
                                },
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `资援：你可以将任意张点数之和为13的牌交给一名其他角色，并令他回复1点体力`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const {
                from,
                cards,
                targets: [target],
            } = context;
            await room.showCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
            return await room.giveCards({
                from,
                to: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            await room.recoverhp({
                player: target,
                source: data,
                reason: this.name,
            });
        },
    })
);

mizhu.addSkill(jugu);
mizhu.addSkill(ziyuan);
