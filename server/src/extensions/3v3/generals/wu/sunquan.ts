import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const sunquan = sgs.General({
    name: '3v3.sunquan',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const zhiheng = sgs.Skill({
    name: '3v3.sunquan.zhiheng',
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
            if (from.getHandCards().every((v) => cards.includes(v))) {
                context.count = from
                    .getSelfCampPlayers(true)
                    .filter((v) => v.death).length;
            }
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from, cards, count = 0 } = context;
            await room.drawCards({
                player: from,
                count: cards.length + count,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const jiuyuan = sgs.Skill({
    name: '3v3.sunquan.jiuyuan',
});

jiuyuan.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.ZhuShuai],
        auto_log: 1,
        trigger: EventTriggers.BecomeTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'tao' &&
                data.current &&
                data.current.target.isSelfCamp(this.player) &&
                data.from === data.current.target &&
                data.current.target.hp > player.hp &&
                !data.targets.includes(player)
            );
        },
        async choose(room, data: UseCardEvent, context) {
            const { from } = context;
            return await room.chooseYesOrNo(data.current.target, {
                prompt: {
                    text: '@jiuyuan',
                    values: [{ type: 'player', value: from.playerId }],
                },
                thinkPrompt: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { from } = context;
            await data.transferCurrent(from);
            await room.drawCards({
                player: data.current.target,
                source: data,
                reason: this.name,
            });
        },
    })
);

sunquan.addSkill(zhiheng);
sunquan.addSkill(jiuyuan);
