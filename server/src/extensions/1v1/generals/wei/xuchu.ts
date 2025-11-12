import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const xuchu = sgs.General({
    name: '1v1.xuchu',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const luoyi = sgs.Skill({
    name: '1v1.xuchu.luoyi',
});

luoyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.PhaseEvent) &&
                data.phase === Phase.Draw &&
                data.executor === player &&
                data.ratedDrawnum > 0
            );
        },
        async cost(room, data: PhaseEvent, context) {
            const { from } = context;
            data.ratedDrawnum--;
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            const effect = await room.addEffect('luoyi.delay', from);
            effect.setData('turn', room.currentTurn);
        },
    })
);

export const xiechan = sgs.Skill({
    name: '1v1.xuchu.xiechan',
});

xiechan.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_directline: 1,
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `挟缠：你可以与对手拼点`,
                    });
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player, Phase.Play) &&
                player.canPindian(
                    [room.players.find((v) => v !== player)],
                    this.name
                )
            );
        },
        context(room, player, data) {
            return {
                targets: [room.players.find((v) => v !== player)],
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.pindian({
                from,
                targets: [target],
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@quhu`,
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const pindian = context.cost as PindianEvent;
            if (pindian.win === from) {
                await room.preUseCard({
                    from,
                    card: room.createVirtualCardByNone('juedou'),
                    targets: [target],
                    source: data,
                    reason: this.name,
                });
            }
            if (pindian.lose.includes(from)) {
                await room.preUseCard({
                    from: target,
                    card: room.createVirtualCardByNone('juedou'),
                    targets: [from],
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

xuchu.addSkill(luoyi);
xuchu.addSkill(xiechan);
