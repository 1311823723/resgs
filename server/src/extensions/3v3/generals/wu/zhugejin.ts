import { CardAttr, CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const zhugejin = sgs.General({
    name: '3v3.zhugejin',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const huanshi = sgs.Skill({
    name: '3v3.zhugejin.huanshi',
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
                player.isSelfCamp(data.player) &&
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
    name: '3v3.zhugejin.hongyuan',
});

hongyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseStarted,
        auto_directline: 1,
        forced: 'cost',
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                targets: player
                    .getSelfCampPlayers()
                    .filter((v) => v !== player),
            };
        },
        async cost(room, data: PhaseEvent, context) {
            const { targets } = context;
            if (targets.length) {
                data.ratedDrawnum--;
                return true;
            }
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            while (targets.length > 0) {
                await room.drawCards({
                    player: targets.shift(),
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const mingzhe = sgs.Skill({
    name: '3v3.zhugejin.mingzhe',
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
                            d.fromArea === player.handArea) &&
                        (d.reason === MoveCardReason.Use ||
                            d.reason === MoveCardReason.Play ||
                            d.reason === MoveCardReason.DisCard)
                )
            );
        },
        context(room, player, data: MoveCardEvent) {
            const count = data.getCards(
                (d, c) =>
                    c.color === CardColor.Red &&
                    (d.fromArea === player.equipArea ||
                        d.fromArea === player.handArea) &&
                    (d.reason === MoveCardReason.Use ||
                        d.reason === MoveCardReason.Play ||
                        d.reason === MoveCardReason.DisCard)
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
