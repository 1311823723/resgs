import { CardPut, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const yufan = sgs.General({
    name: 'yufan',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const zongxuan = sgs.Skill({
    name: 'yufan.zongxuan',
});

zongxuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.has_filter(
                    (d, c) =>
                        (d.fromArea === player.handArea ||
                            d.fromArea === player.equipArea) &&
                        d.reason === MoveCardReason.DisCard &&
                        d.toArea === room.discardArea &&
                        c.area === room.discardArea
                )
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const cards = context.cards;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, -1],
                                selectable: cards,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `纵玄：你可以将任意张牌置于牌堆顶（顺序等同于你的选择顺序）`,
                            thinkPrompt: '纵玄',
                        },
                    };
                },
            };
        },
        async choose(room, data: MoveCardEvent, context) {
            const { from } = context;
            const cards = data.getCards(
                (d, c) =>
                    (d.fromArea === from.handArea ||
                        d.fromArea === from.equipArea) &&
                    d.reason === MoveCardReason.DisCard &&
                    d.toArea === room.discardArea &&
                    c.area === room.discardArea
            );
            if (cards.length) {
                context.cards = cards;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const result = room.getResultCards(req);
                if (result.length) {
                    context.cards = result;
                    return result;
                }
            }
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            await room.puto({
                player: from,
                cards,
                toArea: room.drawArea,
                puttype: CardPut.Down,
                source: data,
                reason: this.name,
            });
            room.drawArea.remove(cards);
            room.drawArea.add(cards.reverse(), 'top');
            return true;
        },
    })
);

export const zhiyan = sgs.Skill({
    name: 'yufan.zhiyan',
});

zhiyan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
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
                            prompt: '直言：你可以令一名角色摸一张牌并展示，若为装备牌则使用并回复1点体力',
                            thinkPrompt: '直言',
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
            return await room.drawCards({
                player: target,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            const move = context.cost as MoveCardEvent;
            const card = move.getCard((v) => true);
            if (
                card &&
                card.area === target.handArea &&
                card.type === CardType.Equip
            ) {
                await room.preUseCard({
                    from: target,
                    card: room.createVirtualCardByOne(card),
                    source: data,
                    reason: this.name,
                });
                await room.recoverhp({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

yufan.addSkill(zongxuan);
yufan.addSkill(zhiyan);
