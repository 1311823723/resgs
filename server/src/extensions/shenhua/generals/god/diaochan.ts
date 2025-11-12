import { CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import {
    GiveCardsData,
    MoveData,
} from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const diaochan = sgs.General({
    name: 'god.god_diaochan',
    kingdom: 'god',
    hp: 3,
    gender: Gender.Female,
});

export const meihun = sgs.Skill({
    name: 'god.god_diaochan.meihun',
});

meihun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        audio: [
            `diaochan/god.diaochan/meihun1`,
            `diaochan/god.diaochan/meihun2`,
        ],
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'sha' &&
                data.current?.target === player
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const hands = from.getHandCards();
                    const options = [
                        CardSuit.Spade,
                        CardSuit.Heart,
                        CardSuit.Club,
                        CardSuit.Diamond,
                    ].map((v) => {
                        return `suit${v}`;
                    });
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from && item.hasCardsInArea()
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '魅魂：你可以声明一个花色并选择一名其他角色，他需要交给你一张你声明的花色的牌',
                            thinkPrompt: '魅魂',
                        },
                    };
                },
                choose_give: () => {
                    const target = context.targets.at(0);
                    const suit = context.suit as CardSuit;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === suit;
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `魅魂：请交出一张${sgs.getTranslation(
                                `suit${suit}`
                            )}牌`,
                            thinkPrompt: '魅魂',
                        },
                    };
                },
                choose_drop: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '魅魂',
                                    timebar: room.responseTime,
                                    prompt: '魅魂，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '魅魂',
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const result = context.req_result.results.option.result.at(
                -1
            ) as string;
            if (result) {
                const suit = Number(result.at(-1));
                context.suit = suit;
                const cards = target
                    .getSelfCards()
                    .filter((v) => v.suit === suit);
                if (cards.length > 0) {
                    const req = await room.doRequest({
                        player: target,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_give'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req);
                    await room.giveCards({
                        from: target,
                        to: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                } else if (target.hasCanDropCards('h', from, 1, this.name)) {
                    sgs.DataType.WatchHandData.temp(
                        from,
                        target.getHandCards()
                    );
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_drop'),
                            context,
                        },
                    });
                    sgs.DataType.WatchHandData.temp_end(
                        from,
                        target.getHandCards()
                    );
                    const cards = room.getResultCards(req);
                    await room.dropCards({
                        player: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

meihun.addEffect(
    sgs.TriggerEffect({
        audio: [
            `diaochan/god.diaochan/meihun3`,
            `diaochan/god.diaochan/meihun4`,
        ],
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
                    const hands = from.getHandCards();
                    const options = [
                        CardSuit.Spade,
                        CardSuit.Heart,
                        CardSuit.Club,
                        CardSuit.Diamond,
                    ].map((v) => {
                        return `suit${v}`;
                    });
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from && item.hasCardsInArea()
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '魅魂：你可以声明一个花色并选择一名其他角色，他需要交给你一张你声明的花色的牌',
                            thinkPrompt: '魅魂',
                        },
                    };
                },
                choose_give: () => {
                    const target = context.targets.at(0);
                    const suit = context.suit as CardSuit;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                                filter(item, selected) {
                                    return item.suit === suit;
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `魅魂：请交出一张${sgs.getTranslation(
                                `suit${suit}`
                            )}牌`,
                            thinkPrompt: '魅魂',
                        },
                    };
                },
                choose_drop: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getHandCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '魅魂',
                                    timebar: room.responseTime,
                                    prompt: '魅魂，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '魅魂',
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const result = context.req_result.results.option.result.at(
                -1
            ) as string;
            if (result) {
                const suit = Number(result.at(-1));
                context.suit = suit;
                const cards = target
                    .getSelfCards()
                    .filter((v) => v.suit === suit);
                if (cards.length > 0) {
                    const req = await room.doRequest({
                        player: target,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_give'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req);
                    await room.giveCards({
                        from: target,
                        to: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                } else if (target.hasCanDropCards('h', from, 1, this.name)) {
                    sgs.DataType.WatchHandData.temp(
                        from,
                        target.getHandCards()
                    );
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_drop'),
                            context,
                        },
                    });
                    sgs.DataType.WatchHandData.temp_end(
                        from,
                        target.getHandCards()
                    );
                    const cards = room.getResultCards(req);
                    await room.dropCards({
                        player: from,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const huoxin = sgs.Skill({
    name: 'god.god_diaochan.huoxin',
});

huoxin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const cards = from.getHandCards();
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 2,
                                selectable: cards,
                                filter(item, selected) {
                                    if (selected.length === 1) {
                                        return item.suit === selected[0].suit;
                                    }
                                    return selected.length <= 2;
                                },
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 2,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `惑心：你可以展示两张花色相同的手牌并交给两名其他角色（按照你的选择顺序，第一张交给第一个选择的角色；第二张交给第二个选择的角色）`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards, targets } = context;
            const gives: GiveCardsData[] = [];
            cards.forEach((v, i) => {
                const to = targets[i];
                if (!to) return;
                gives.push(
                    room.createEventData(sgs.DataType.GiveCardsData, {
                        from: from,
                        to,
                        cards: [v],
                        source: data,
                        reason: this.name,
                    })
                );
            });
            return await room.moveCards({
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
        async effect(room, data, context) {
            const {
                from,
                targets: [target1, target2],
            } = context;
            if (target1.canPindian([target2], this.name)) {
                const pindian = await room.pindian({
                    from: target1,
                    targets: [target2],
                    source: data,
                    reason: this.name,
                    reqOptions: {
                        prompt: `@huoxin`,
                        thinkPrompt: this.name,
                    },
                });
                pindian?.lose.forEach((v) => {
                    const mark = v.getMark<number>('mark.meihuo', 0) ?? 0;
                    v.setMark('mark.meihuo', mark + 1, {
                        visible: true,
                        source: this.name,
                    });
                });
            }
        },
    })
);

huoxin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.TurnStart,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                data.player !== player &&
                (data.player.getMark<number>('mark.meihuo') ?? 0) >= 2
            );
        },
        context(room, player, data: TurnEvent) {
            return {
                targets: [data.player],
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            target.removeMark('mark.meihuo');
            target.setProperty('controlId', from.playerId);
            target.setMark('mark.huoxin.exec', true);
            room.sendLog('!@log:huoxin');
            return true;
        },

        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data: TurnEvent) {
                    if (data.player.hasMark('mark.huoxin.exec')) {
                        data.player.setProperty(
                            'controlId',
                            data.player.playerId
                        );
                        room.sendLog('!@log:huoxin');
                    }
                },
            },
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data: TurnEvent) {
                    room.playerAlives.forEach((v) => {
                        if (v.hasMark('mark.huoxin.exec')) {
                            v.setProperty('controlId', data.player.playerId);
                        }
                    });
                    room.sendLog('!@log:huoxin');
                },
            },
        ],
    })
);

diaochan.addSkill(meihun);
diaochan.addSkill(huoxin);

sgs.loadTranslation({
    ['@huoxin']: '惑心：请选择一张拼点牌',
    ['mark.meihuo']: '魅惑',
});
