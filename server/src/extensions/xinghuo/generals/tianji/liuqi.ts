import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';

export const liuqi = sgs.General({
    name: 'liuqi',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const wenji = sgs.Skill({
    name: 'liuqi.wenji',
});

wenji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseStarted,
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
                            prompt: `问计：你可以令一名其他角色交给你一张牌，你使用同名牌不能被其他角色响应`,
                            thinkPrompt: '问计',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `问计，请展示并交给${from.gameName}一张牌`,
                            thinkPrompt: '问计',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.giveCards({
                from: target,
                to: from,
                cards,
                movetype: CardPut.Up,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cost = context.cost as MoveCardEvent;
            const card = cost.getCard((v) => true);
            if (card) {
                const effect = await room.addEffect('wenji.delay', from);
                effect.setData('card_name', card.name);
            }
        },
    })
);

export const wenji_delay = sgs.TriggerEffect({
    name: 'wenji.delay',
    trigger: EventTriggers.CardBeUse,
    can_trigger(room, player, data: UseCardEvent) {
        return (
            this.isOwner(player) &&
            data.card &&
            data.card.name === this.getData('card_name') &&
            data.from === player
        );
    },
    async cost(room, data: UseCardEvent, context) {
        const { from } = context;
        return await data.targetCantResponse(
            room.playerAlives.filter((v) => v !== from)
        );
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const tunjian = sgs.Skill({
    name: 'liuqi.tunjiang',
});

tunjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                const phases = room.getHistorys(
                    sgs.DataType.PhaseEvent,
                    (v) => v.phase === Phase.Play && v.executor === player,
                    room.currentTurn
                );
                if (phases.length) {
                    return phases.every((phase) => {
                        return !room.hasHistorys(
                            sgs.DataType.UseCardEvent,
                            (d) =>
                                d.from === player &&
                                !!d.targets.some((t) => t !== player),
                            phase
                        );
                    });
                }
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: room.getKingdomCount(),
                source: data,
                reason: this.name,
            });
        },
    })
);

liuqi.addSkill(wenji);
liuqi.addSkill(tunjian);
