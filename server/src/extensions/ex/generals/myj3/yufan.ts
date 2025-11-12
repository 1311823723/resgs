import { CardPut, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const yufan = sgs.General({
    name: 'ex.yufan',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const zongxuan = sgs.Skill({
    name: 'ex.yufan.zongxuan',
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

zongxuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data) {
            return this.isOwner(player) && this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `是否发动技能纵玄：摸一张牌并将一张牌置于牌堆顶`,
                    });
                },
                choose: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `纵玄：请将一张牌置于牌堆顶`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            if (from.hasCardsInArea()) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const card = room.getResultCards(req).at(0);
                if (card) {
                    await room.moveCards({
                        move_datas: [
                            {
                                cards: [card],
                                toArea: room.drawArea,
                                reason: MoveCardReason.PutTo,
                                animation: true,
                                puttype: CardPut.Down,
                            },
                        ],
                        source: data,
                        reason: this.name,
                    });
                    room.drawArea.remove([card]);
                    room.drawArea.add([card], 'top');
                }
            }
        },
    })
);

export const zhiyan = sgs.copySkillWith('yufan.zhiyan', {
    name: 'ex.yufan.zhiyan',
});

yufan.addSkill(zongxuan);
yufan.addSkill(zhiyan);
