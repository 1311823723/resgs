import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const sunquan = sgs.General({
    name: 'sunquan',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const zhiheng = sgs.Skill({
    name: 'sunquan.zhiheng',
});

zhiheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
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
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [1, -1],
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `制衡，你可以弃置任意张牌，然后摸等量的牌`,
                            thinkPrompt: this.name,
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
        async effect(room, data, context) {
            const { from, cards } = context;
            await room.drawCards({
                player: from,
                count: cards.length,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const jiuyuan = sgs.Skill({
    name: '~sunquan.jiuyuan',
});

jiuyuan.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lord],
        auto_log: 1,
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from !== player &&
                data.current?.target === player &&
                data.from?.kingdom === 'wu' &&
                data.card &&
                data.card.name === 'tao'
            );
        },
        async cost(room, data: UseCardEvent, context) {
            data.baseRecover++;
            return true;
        },
    })
);

sunquan.addSkill(zhiheng);
sunquan.addSkill(jiuyuan);
