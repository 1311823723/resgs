import { GameCard } from '../../../../core/card/card';
import { CardSubType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import {
    GiveCardsData,
    MoveCardEvent,
    MoveData,
} from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const wangyi = sgs.General({
    name: 'ex.wangyi',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Female,
});

export const zhenlie = sgs.Skill({
    name: 'ex.wangyi.zhenlie',
});

zhenlie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BecomeTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from !== player &&
                data.current.target === player &&
                player.hp > 0 &&
                data.card &&
                (data.card.name === 'sha' ||
                    data.card.subtype === CardSubType.InstantScroll)
            );
        },
        getSelectors(room, context) {
            const from = context.from;
            const target = context.targets.at(0);
            return {
                choose: () => {
                    const count = context.count;
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '贞烈',
                                    timebar: room.responseTime,
                                    prompt: '贞烈，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '贞烈',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.losehp({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { from } = context;
            data.removeTarget(from);
            if (data.from && data.from.alive) {
                context.targets = [data.from];
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const miji = sgs.Skill({
    name: 'ex.wangyi.miji',
});

miji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.losshp > 0
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const count = context.count;
                    const canCancle = context.canCancle;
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
                            canCancle,
                            showMainButtons: true,
                            prompt: `秘计：请分配牌（还可分配${count}张）`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: from.losshp,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards: { [key: string]: GameCard[] } = {};
            cards.none = from.getHandCards();
            const allCount = (context.cost as MoveCardEvent).getMoveCount();
            let giveCount = 0,
                canCancle = true;
            context.cards = cards.none;
            do {
                context.count = allCount - giveCount;
                context.canCancle = canCancle;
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
                canCancle = false;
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

wangyi.addSkill(zhenlie);
wangyi.addSkill(miji);
