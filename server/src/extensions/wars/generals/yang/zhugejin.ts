import { CardAttr, CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const zhugejin = sgs.General({
    name: 'wars.zhugejin',
    kingdom: 'wu',
    hp: 1.5,
    gender: Gender.Male,
    isWars: true,
});

export const huanshi = sgs.Skill({
    name: 'wars.zhugejin.huanshi',
});

huanshi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.JudgeResult1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const skill = this;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return from.canPlayCard(
                                        room.createVirtualCardByOne(
                                            item,
                                            false
                                        ),
                                        skill.name
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `缓释：你可以打出一张手牌代替判定牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.JudgeEvent) &&
                room.sameAsKingdom(player, data.player) &&
                player.hasCardsInArea()
            );
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const play = room.createVirtualCardByOne(cards.at(0));
            return await room.playcard({
                from,
                card: play,
                source: data,
                reason: this.name,
                notMoveHandle: true,
                skill: this,
            });
        },
        async effect(room, data: JudgeEvent, context) {
            const play = context.cost as PlayCardEvent;
            if (play.card.subcards.length === 0) return;
            await data.setCard(play.card.subcards[0]);
        },
    })
);

export const hongyuan = sgs.Skill({
    name: 'wars.zhugejin.hongyuan',
});

hongyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    return !item.hasAttr(CardAttr.Transferable);
                                },
                            }),
                        },
                        options: {
                            showMainButtons: true,
                            canCancle: true,
                            prompt: `弘援：你可以选择一张没有“合纵”标识的手牌，本阶段内此牌视为拥有“合纵”标识`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { cards } = context;
            const card = cards.at(0);
            if (card) {
                card.setMark('mark.huanshi', true, {
                    visible: true,
                });
                return true;
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
                async on_exec(room, data) {
                    this.player.getHandCards().forEach((v) => {
                        if (v.hasMark('mark.huanshi')) {
                            v.removeMark('mark.huanshi');
                        }
                    });
                },
            },
        ],
    })
);

hongyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.MoveCardBefore2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.reason === 'wars.hezong' &&
                data.filter(
                    (d) =>
                        d.player === player && d.reason === MoveCardReason.Draw
                ).length > 0
            );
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
                                filter(item, selected) {
                                    return (
                                        from !== item &&
                                        room.sameAsKingdom(from, item)
                                    );
                                },
                            }),
                        },
                        options: {
                            showMainButtons: true,
                            canCancle: true,
                            prompt: `弘援：你可以选择一名与你势力相同的其他角色代替你摸牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data: MoveCardEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            const cards = data.getCards(
                (v) => v.player === from && v.reason === MoveCardReason.Draw
            );
            await data.cancle(cards);
            await room.drawCards({
                player: target,
                count: cards.length,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const mingzhe = sgs.Skill({
    name: 'wars.zhugejin.mingzhe',
});

mingzhe.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                !player.inturn &&
                data.has_filter(
                    (d, c) =>
                        c.color === CardColor.Red &&
                        (d.fromArea === player.equipArea ||
                            ((d.reason === MoveCardReason.Use ||
                                d.reason === MoveCardReason.Play) &&
                                d.fromArea === player.handArea))
                )
            );
        },
        context(room, player, data: MoveCardEvent) {
            const count = data.getCards(
                (d, c) =>
                    c.color === CardColor.Red &&
                    (d.fromArea === player.equipArea ||
                        ((d.reason === MoveCardReason.Use ||
                            d.reason === MoveCardReason.Play) &&
                            d.fromArea === player.handArea))
            ).length;
            return {
                maxTimes: count,
            };
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhugejin.addSkill(huanshi);
zhugejin.addSkill(hongyuan);
zhugejin.addSkill(mingzhe);

sgs.loadTranslation({
    ['mark.huanshi']: '弘援',
});
