import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const zhangliao = sgs.General({
    name: '3v3.zhangliao',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const tuxi = sgs.Skill({
    name: '3v3.zhangliao.tuxi',
});

tuxi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseEnd,
        auto_directline: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [1, 2],
                                selectable: from.getHandCards(),
                                onChange(type, item, selected) {
                                    if (item && selected) {
                                        this.selectors.target.count =
                                            selected.length;
                                    }
                                },
                            }),
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from && item.hasHandCards();
                                },
                                canConfirm(selected) {
                                    return (
                                        this.selectors.card.result.length ===
                                        selected.length
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `突袭，你可以弃置至多两张手牌并选择至多等量名其他角色，获得他们各一张手牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const target = room.getPlayer(context.player);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '突袭',
                                    timebar: room.responseTime,
                                    prompt: `突袭：请选择一张牌`,
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.PhaseEvent) &&
                data.phase === Phase.Draw &&
                data.executor === player &&
                data.ratedDrawnum > 0
            );
        },
        context(room, player, data: PhaseEvent) {
            return {
                count: data.ratedDrawnum,
            };
        },
        async cost(room, data: PhaseEvent, context) {
            const { from, cards, targets } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            while (targets.length > 0) {
                const to = targets.shift();
                context.player = to.playerId;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.obtainCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

zhangliao.addSkill(tuxi);
