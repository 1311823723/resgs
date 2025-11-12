import { GameCard } from '../../../../core/card/card';
import { CardPut, CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const sundeng = sgs.General({
    name: 'sundeng',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const kuangbi = sgs.Skill({
    name: 'sundeng.kuangbi',
});

kuangbi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '匡弼：你可以选择一名其他角色，令其将一至三张牌置于你的武将牌上',
                            thinkPrompt: '匡弼',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: [1, 3],
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `匡弼：请将一至三张牌置于${from.gameName}武将牌上`,
                            thinkPrompt: '匡弼',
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
            if (cards.length) {
                await room.puto({
                    player: from,
                    cards,
                    toArea: from.upArea,
                    puttype: CardPut.Down,
                    cardVisibles: [target],
                    source: data,
                    reason: this.name,
                });
                cards.forEach((v) => v.setMark('mark.kuangbi', true));
                from.setMark('mark.kuangbi', true, {
                    visible: true,
                    source: this.name,
                    type: 'cards',
                    areaId: from.upArea.areaId,
                });
                const effect = await room.addEffect('kuangbi.delay', from);
                effect.setData('cards', cards);
                effect.setData('target', target);
                return true;
            }
        },
    })
);

export const kuangbi_delay = sgs.TriggerEffect({
    name: 'kuangbi.delay',
    trigger: EventTriggers.TurnStarted,
    can_trigger(room, player, data: TurnEvent) {
        if (this.isOwner(player) && data.player === player) {
            const cards = this.getData('cards') as GameCard[];
            return player
                .getUpOrSideCards('mark.kuangbi')
                .some((v) => cards.includes(v));
        }
    },
    async cost(room, data, context) {
        const { from } = context;
        const cards = this.getData('cards') as GameCard[];
        const obtains = from
            .getUpOrSideCards('mark.kuangbi')
            .filter((v) => cards.includes(v));
        return await room.obtainCards({
            player: from,
            cards: obtains,
            source: data,
            reason: this.name,
        });
    },
    async effect(room, data, context) {
        const target = this.getData('target') as GamePlayer;
        const move = context.cost as MoveCardEvent;
        if (target) {
            await room.drawCards({
                player: target,
                count: move.getMoveCount(),
                source: data,
                reason: this.name,
            });
        }
        await this.removeSelf();
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnStarted,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

sundeng.addSkill(kuangbi);

sgs.loadTranslation({
    ['mark.kuangbi']: '匡弼',
});
