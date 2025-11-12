import { EventTriggers } from '../../../../core/event/triggers';
import { DyingEvent } from '../../../../core/event/types/event.die';
import {
    MoveCardEvent,
    ShowCardsData,
} from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { Phase } from '../../../../core/player/player.types';
import { MoveCardReason } from '../../../../core/room/room.types';
import { SkillTag } from '../../../../core/skill/skill.types';

export const pangtong = sgs.General({
    name: 'sp.pangtong',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const guolun = sgs.Skill({
    name: 'sp.pangtong.guolun',
});

guolun.addEffect(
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
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from && item.hasHandCards();
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `过论：你可以展示一名其他角色的一张手牌`,
                            thinkPrompt: '过论',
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
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '过论',
                                    timebar: room.responseTime,
                                    prompt: '过论，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '过论',
                        },
                    };
                },
                choose2: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '过论：你可以展示一张手牌并交换展示的牌',
                            thinkPrompt: '过论',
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
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.showCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose2'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            if (cards.length) {
                await room.showCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
                const card1 = (context.cost as ShowCardsData).cards.at(0);
                const card2 = cards.at(0);
                if (card1 && card2) {
                    let draw: GamePlayer;
                    if (card1.number < card2.number) draw = target;
                    if (card1.number > card2.number) draw = from;
                    await room.swapCards({
                        player: from,
                        cards1: [card1],
                        cards2: [card2],
                        toArea1: from.handArea,
                        toArea2: target.handArea,
                        source: data,
                        reason: this.name,
                    });
                    if (draw) {
                        await room.drawCards({
                            player: draw,
                            source: data,
                            reason: this.name,
                        });
                    }
                }
            }
        },
    })
);

export const songsang = sgs.Skill({
    name: 'sp.pangtong.songsang',
});

songsang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.Death,
        can_trigger(room, player, data: DyingEvent) {
            return this.isOwner(player) && data.player !== player;
        },
        context(room, player, data: DyingEvent) {
            return {
                targets: [data.player],
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.addSkill('sp.pangtong.zhanji', from, {
                showui: 'default',
                source: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            if (from.losshp === 0) {
                await room.changeMaxHp({
                    player: from,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
            } else {
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const zhanji = sgs.Skill({
    name: 'sp.pangtong.zhanji',
});

zhanji.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                room.getCurrentPhase()?.isOwner(player, Phase.Play) &&
                data.has_filter(
                    (d, c) =>
                        d.toArea === player.handArea &&
                        d.reason === MoveCardReason.Draw
                ) &&
                data.reason !== this.name
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

pangtong.addSkill(guolun);
pangtong.addSkill(songsang);
pangtong.addSkill(zhanji, true);
