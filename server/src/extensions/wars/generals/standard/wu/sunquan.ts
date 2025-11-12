import { EventTriggers } from '../../../../../core/event/triggers';
import { PhaseEvent } from '../../../../../core/event/types/event.turn';
import { Gender } from '../../../../../core/general/general.type';
import { PriorityType } from '../../../../../core/skill/skill.types';

export const sunquan = sgs.General({
    name: 'wars.sunquan',
    kingdom: 'wu',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const zhiheng = sgs.Skill({
    name: 'wars.sunquan.zhiheng',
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
                    const mark = from.getMark('#yemingzhu_level');
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: mark ? [1, -1] : [1, from.maxhp],
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    if (mark) {
                                        return item.name !== 'dinglanyemingzhu';
                                    }
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `制衡，你可以弃置至多${from.maxhp}张牌，然后摸等量的牌`,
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

sunquan.addSkill(zhiheng);
