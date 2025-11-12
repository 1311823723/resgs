import { GameCard } from '../../../../core/card/card';
import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import {
    GiveCardsData,
    MoveData,
} from '../../../../core/event/types/event.move';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const guojia = sgs.General({
    name: 'ex.guojia',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const tiandu = sgs.Skill({
    name: 'ex.guojia.tiandu',
});

tiandu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.JudgeResulted2,
        forced: 'cost',
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.JudgeEvent) &&
                data.player === player &&
                data.card
            );
        },
        async cost(room, data: JudgeEvent, context) {
            const { from } = context;
            return await room.obtainCards({
                player: from,
                cards: [data.card],
                source: data,
                reason: this.name,
            });
        },
    })
);

export const yiji = sgs.Skill({
    name: 'ex.guojia.yiji',
});

yiji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.InflictDamaged,
        forced: 'cost',
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const count = context.count;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, count],
                                selectable: cards,
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `遗计：请分配牌（还可分配${count}张）`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                data.to === player
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                maxTimes: data.number,
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards: { [key: string]: GameCard[] } = {};
            cards.none = from.getHandCards();
            const allCount = 2;
            let giveCount = 0;
            context.cards = cards.none;
            do {
                context.count = allCount - giveCount;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const rcards = room.getResultCards(req);
                const player = room.getResultPlayers(req).at(0);
                if (!player || !rcards.length) break;
                if (!cards[player.playerId]) {
                    cards[player.playerId] = rcards;
                } else {
                    cards[player.playerId].push(...rcards);
                }
                giveCount += rcards.length;
                rcards.forEach((v) =>
                    lodash.remove(cards.none, (c) => c === v)
                );
                if (cards.none.length === 0) break;
                if (giveCount >= allCount) break;
            } while (cards.none.length > 0);
            const gives: GiveCardsData[] = [];
            Object.keys(cards).forEach((key) => {
                if (key === 'none') return;
                const to = room.getPlayer(key);
                if (!to) return;
                gives.push(
                    room.createEventData(sgs.DataType.GiveCardsData, {
                        from: from,
                        to,
                        cards: cards[key],
                        source: data,
                        reason: this.name,
                    })
                );
            });
            await room.moveCards({
                move_datas: gives.map((v) => {
                    return {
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

guojia.addSkill(tiandu);
guojia.addSkill(yiji);
