import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const zhangliao = sgs.General({
    name: '1v1.zhangliao',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const tuxi = sgs.Skill({
    name: '1v1.zhangliao.tuxi',
});

tuxi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseStarted,
        auto_directline: 1,
        forced: 'cost',
        getSelectors(room, context) {
            return {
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
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.getHandCards().length <
                    (room.players.find((v) => v !== player)?.getHandCards()
                        .length ?? 0)
            );
        },
        context(room, player, data) {
            return {
                targets: [room.players.find((v) => v !== player)],
            };
        },
        async cost(room, data: PhaseEvent, context) {
            const { targets } = context;
            data.ratedDrawnum--;
            return targets.length > 0;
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
