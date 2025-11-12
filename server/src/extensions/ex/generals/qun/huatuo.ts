import { CardColor, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { NeedUseCardData } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType } from '../../../../core/skill/skill.types';

export const huatuo = sgs.General({
    name: 'ex.huatuo',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const jijiu = sgs.copySkillWith('huatuo.jijiu', {
    name: 'ex.huatuo.jijiu',
});
export const qingnang = sgs.Skill({
    name: 'ex.huatuo.qingnang',
});

qingnang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
            };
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
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item.losshp > 0 &&
                                        !item.hasMark('mark.qingnang')
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `青囊：你可以弃置一张手牌，令一名角色回复1点体力`,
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
            const {
                from,
                targets: [target],
            } = context;
            await room.recoverhp({
                player: target,
                source: data,
                reason: this.name,
            });
            target.setMark('mark.qingnang', true);
            const move = context.cost as MoveCardEvent;
            const card = move.getCard((v) => true);
            if (!card || card.color !== CardColor.Red) {
                this.setInvalids(this.name, true);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                    room.players.forEach((v) => v.removeMark('mark.qingnang'));
                },
            },
        ],
    })
);

huatuo.addSkill(jijiu);
huatuo.addSkill(qingnang);
