import { EventTriggers } from '../../../../core/event/triggers';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const mateng = sgs.General({
    name: 'mateng',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const mashu = sgs.Skill({
    name: 'mateng.mashu',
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

export const xiongyi = sgs.Skill({
    name: 'mateng.xiongyi',
});

xiongyi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `雄异：你可以与一名其他角色各摸三张牌`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            return true;
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            await room.drawCards({
                player: from,
                count: 3,
                source: data,
                reason: this.name,
            });
            await room.drawCards({
                player: target,
                count: 3,
                source: data,
                reason: this.name,
            });

            if (!this.getData('times')) {
                this.setData('times', true);
                const min = Math.min(...room.playerAlives.map((v) => v.hp));
                const players = room.playerAlives.filter((v) => v.hp === min);
                if (players.length === 1 && players.at(0) === from) {
                    await room.recoverhp({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

xiongyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.DyingEnd,
        can_trigger(room, player, data: DyingEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.alive &&
                this.skill
            );
        },
        async effect(room, data, context) {
            const { from } = context;
            const skill = this.skill;
            skill.effects.forEach((v) => {
                if (v.isLimit) {
                    v.player.setMark(`@limit:${v.id}`, '@limit-true', {
                        type: 'img',
                        visible: v.isOpen() ? true : [this.player.playerId],
                        url: '@limit-true',
                    });
                }
            });
        },
    })
);

mateng.addSkill(mashu);
mateng.addSkill(xiongyi);
