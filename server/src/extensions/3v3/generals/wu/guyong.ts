import { GameCard } from '../../../../core/card/card';
import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import {
    GiveCardsData,
    MoveData,
} from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const guyong = sgs.General({
    name: '3v3.guyong',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const shenxing = sgs.copySkillWith('guyong.shenxing', {
    name: '3v3.guyong.shenxing',
});

export const bingyi = sgs.Skill({
    name: '3v3.guyong.bingyi',
});

bingyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasHandCards()
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const count = context.count;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: [1, count],
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秉壹：你可以选择至多${count}名角色为他们分配牌`,
                        },
                    };
                },
                choose1: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const targets = context.targets;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return targets.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `秉壹，请选择一张牌和一名角色，为其分配牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.showCards({
                player: from,
                cards: from.getHandCards(),
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = from.getHandCards();
            let red = 0;
            let black = 0;
            cards.forEach((v) => {
                if (v.color === CardColor.Red) red++;
                if (v.color === CardColor.Black) black++;
            });
            if (red === black) return;
            context.count = red > black ? red : black;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const targets = room.getResultPlayers(req);
            if (!targets.length) return;
            room.directLine(from, targets);
            const drawcards =
                red > black
                    ? await room.getNCards(targets.length, 'top')
                    : await room.getNCards(targets.length, 'bottom');
            await room.puto({
                player: from,
                cards: drawcards,
                toArea: room.processingArea,
                animation: false,
                puttype: CardPut.Down,
                cardVisibles: [from],
                source: data,
                reason: this.name,
            });
            context.cards = drawcards;
            context.targets = targets;
            const give_cards: { [key: string]: GameCard } = {};
            while (context.targets.length && context.cards.length) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose1'),
                        context,
                    },
                });
                const card = room.getResultCards(req).at(0);
                const target = room.getResultPlayers(req).at(0);
                if (!target || !card) break;
                give_cards[target.playerId] = card;
                lodash.remove(context.cards, (v) => v === card);
                lodash.remove(context.targets, (v) => v === target);
            }
            const gives: GiveCardsData[] = [];
            Object.keys(give_cards).forEach((key) => {
                const to = room.getPlayer(key);
                if (!to) return;
                gives.push(
                    room.createEventData(sgs.DataType.GiveCardsData, {
                        from,
                        to,
                        cards: [give_cards[key]],
                        source: data,
                        reason: this.name,
                    })
                );
            });
            await room.moveCards({
                move_datas: gives.map((v) => {
                    return {
                        player: from,
                        cards: v.cards,
                        toArea: v.to.handArea,
                        reason: MoveCardReason.Give,
                        _data: v,
                    };
                }),
                getMoveLabel: (data: MoveData) => {
                    return data._data?.getMoveLabel(data);
                },
                log: (data: MoveData) => {
                    return data._data?.getLog(data);
                },
                source: data,
                reason: this.name,
            });
        },
    })
);

guyong.addSkill(shenxing);
guyong.addSkill(bingyi);
