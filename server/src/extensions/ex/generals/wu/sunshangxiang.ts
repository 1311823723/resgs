import { GameCard } from '../../../../core/card/card';
import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const sunshangxiang = sgs.General({
    name: 'ex.sunshangxiang',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const jieyin = sgs.Skill({
    name: 'ex.sunshangxiang.jieyin',
});

jieyin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            const skill = this;
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    if (item.type === CardType.Equip) {
                                        return true;
                                    }
                                    return from.canDropCard(item, skill.name);
                                },
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    if (item === from) return false;
                                    if (item.gender !== Gender.Male)
                                        return false;
                                    const card = this.selectors.card.result.at(
                                        0
                                    ) as GameCard;
                                    if (card) {
                                        if (card.type === CardType.Equip) {
                                            return !item.getEquip(
                                                card.subtype as number
                                            );
                                        } else {
                                            return true;
                                        }
                                    }
                                    return false;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `结姻，你可以弃置一张牌或将一张装备牌置入一名其他男性角色的装备区中，你和他体力较少的回复1点体力，较多的摸一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
                cards,
            } = context;
            const card = cards.at(0);
            if (card) {
                if (card.type === CardType.Equip) {
                    return await room.puto({
                        player: from,
                        cards,
                        toArea: target.equipArea,
                        source: data,
                        reason: this.name,
                    });
                } else {
                    return await room.dropCards({
                        player: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (from.hp > target.hp) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                await room.recoverhp({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            } else if (from.hp < target.hp) {
                await room.drawCards({
                    player: target,
                    source: data,
                    reason: this.name,
                });
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const xiaoji = sgs.Skill({
    name: 'ex.sunshangxiang.xiaoji',
});

xiaoji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return this.isOwner(player) && data.has_lose(player, 'e');
        },
        context(room, player, data: MoveCardEvent) {
            return {
                maxTimes: data.getCards(
                    (d, v) =>
                        d.fromArea === this.player.equipArea &&
                        v.type === CardType.Equip
                ).length,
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
    })
);

sunshangxiang.addSkill(jieyin);
sunshangxiang.addSkill(xiaoji);
