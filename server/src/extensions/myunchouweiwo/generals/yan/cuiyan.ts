import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const cuiyan = sgs.General({
    name: 'cuiyan',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const yajun = sgs.Skill({
    name: 'cuiyan.yajun',
});

yajun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            data.ratedDrawnum++;
            return true;
        },
    })
);

yajun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.canPindian([], this.name) &&
                player
                    .getHandCards()
                    .filter((v) =>
                        room.hasHistorys(
                            sgs.DataType.MoveCardEvent,
                            (h) =>
                                h.has_filter(
                                    (d, c) =>
                                        c === v && d.toArea === player.handArea
                                ),
                            room.currentTurn
                        )
                    ).length > 0
            );
        },
        getSelectors(room, context) {
            const skill = this;
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return from.canPindian([item], skill.name);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `雅俊：你可以选择角色，与他拼点`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                pindian: () => {
                    const cards = context.cards;
                    return {
                        selectors: {
                            target: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `雅俊：请选择一张牌拼点`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
                    const cards = context.cards;
                    return {
                        selectors: {
                            target: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `雅俊：你可以将一张拼点牌置于牌堆顶`,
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
            } = context;
            context.cards = from
                .getHandCards()
                .filter((v) =>
                    room.hasHistorys(
                        sgs.DataType.MoveCardEvent,
                        (h) =>
                            h.has_filter(
                                (d, c) => c === v && d.toArea === from.handArea
                            ),
                        room.currentTurn
                    )
                );
            const selectors = new Map();
            selectors.set(from, {
                selectorId: this.getSelectorName('pindian'),
                context,
            });
            return await room.pindian({
                from,
                targets: [target],
                selectors,
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@yajun`,
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const pindian = context.cost as PindianEvent;
            if (pindian.lose.includes(from)) {
                await room.addEffect('yajun.delay', from);
            }
            if (pindian.win === from) {
                context.cards = [...pindian.cards.values()].filter(
                    (v) => v.area === room.discardArea
                );
                if (!context.cards.length) return;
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

export const yajun_delay = sgs.StateEffect({
    name: 'yajun.delay',
    mark: ['mark.yajun'],
    [StateEffectType.MaxHand_Correct](from) {
        if (this.isOwner(from)) {
            return -1;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const zundi = sgs.Skill({
    name: 'cuiyan.zundi',
});

zundi.addEffect(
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
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `尊嫡：你可以弃置一张牌，并选择一名角色，令其判定`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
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
            const judge = await room.judge({
                player: target,
                isSucc(result) {
                    return true;
                },
                source: data,
                reason: this.name,
            });
            if (judge && judge.result) {
                if (judge.result.color === CardColor.Black) {
                    await room.drawCards({
                        player: target,
                        count: 3,
                        source: data,
                        reason: this.name,
                    });
                }
                if (judge.result.color === CardColor.Red) {
                    await room.moveFiled(
                        target,
                        'ej',
                        {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '@zundi',
                            thinkPrompt: this.name,
                        },
                        data,
                        this.name
                    );
                }
            }
        },
    })
);

cuiyan.addSkill(yajun);
cuiyan.addSkill(zundi);

sgs.loadTranslation({
    ['@yajun']: '雅俊：请选择一张牌拼点',
    ['mark.yajun']: '雅俊',
    ['@zundi']: '尊嫡：你可以移动场上的一张牌',
});
