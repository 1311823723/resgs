import { CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';

export const maojie = sgs.General({
    name: 'maojie',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const bingqing = sgs.Skill({
    name: 'maojie.bingqing',
});

bingqing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.UseCardEnd3,
        can_trigger(room, player, data: UseEvent) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.suit
            ) {
                const phase = room.getCurrentPhase();
                if (phase.isOwner(player, Phase.Play)) {
                    const suits = player.getMark<CardSuit[]>(this.name) ?? [];
                    return !suits.includes(data.card.suit);
                }
            }
        },
        getSelectors(room, context) {
            return {
                choose_draw: () => {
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
                            prompt: `秉清：你可以选择一名角色，他摸两张牌`,
                            thinkPrompt: '秉清',
                        },
                    };
                },
                choose_drop: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item.hasCanDropCards(
                                        'hej',
                                        from,
                                        1,
                                        'maojie.bingqing'
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秉清：你可以选择一名角色，弃置他区域里的一张牌`,
                            thinkPrompt: '秉清',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('hej'),
                                windowOptions: {
                                    title: '秉清',
                                    timebar: room.responseTime,
                                    prompt: '秉清，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '秉清',
                        },
                    };
                },
                choose_damage: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `秉清：你可以选择一名其他角色，对他造成1点伤害`,
                            thinkPrompt: '秉清',
                        },
                    };
                },
            };
        },
        async choose(room, data: UseEvent, context) {
            const { from } = context;
            const suits = from.getMark<CardSuit[]>(this.name) ?? [];
            suits.push(data.card.suit);
            from.setMark(this.name, suits, {
                visible: true,
                type: '[suit]',
            });
            if (suits.length > 1) {
                if (suits.length === 2) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_draw'),
                            context,
                        },
                    });
                    context.targets = room.getResultPlayers(req);
                    if (context.targets?.length) {
                        return 1;
                    }
                }
                if (suits.length === 3) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_drop'),
                            context,
                        },
                    });
                    context.targets = room.getResultPlayers(req);
                    if (context.targets?.length) {
                        return 2;
                    }
                }
                if (suits.length === 4) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose_damage'),
                            context,
                        },
                    });
                    context.targets = room.getResultPlayers(req);
                    if (context.targets?.length) {
                        return 3;
                    }
                }
            }
            return false;
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const choose = context.choose as number;
            if (choose === 1) {
                return await room.drawCards({
                    player: target,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
            if (choose === 2) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                return await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
            if (choose === 3) {
                return await room.damage({
                    from,
                    to: target,
                    source: data,
                    reason: this.name,
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
                async on_exec(room, data) {
                    this.player.removeMark(this.name);
                },
            },
        ],
    })
);

maojie.addSkill(bingqing);
