import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const zhoufang = sgs.General({
    name: 'zhoufang',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const duanfa = sgs.Skill({
    name: 'zhoufang.duanfa',
});

duanfa.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                (this.getMark<number>('duanfa') ?? 0) < player.maxhp
            );
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
                maxCount: player.maxhp - (this.getMark<number>('duanfa') ?? 0),
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.maxCount;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [1, count],
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.color === CardColor.Black;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `断发，你可以弃置至多${count}张黑色牌，然后摸等量的牌`,
                            thinkPrompt: '断发',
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
            const { from, cards } = context;
            const mark = this.getMark<number>('duanfa') ?? 0;
            this.setMark('duanfa', mark + cards.length);
            await room.drawCards({
                player: from,
                count: cards.length,
                source: data,
                reason: this.name,
            });
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
                async on_exec(room, data) {
                    this.removeMark('duanfa');
                },
            },
        ],
    })
);

export const youdi = sgs.Skill({
    name: 'zhoufang.youdi',
});

youdi.addEffect(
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
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from &&
                                        from.hasCanDropCards(
                                            'h',
                                            item,
                                            1,
                                            'zhoufang.youdi'
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `诱敌：你可以选择一名其他角色令其弃置你的一张手牌`,
                            thinkPrompt: '诱敌',
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: from.getHandCards(),
                                data_rows: from.getCardsToArea('h'),
                                windowOptions: {
                                    title: '诱敌',
                                    timebar: room.responseTime,
                                    prompt: '诱敌，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '诱敌',
                        },
                    };
                },
                choose2: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '诱敌',
                                    timebar: room.responseTime,
                                    prompt: '诱敌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '诱敌',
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
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.dropCards({
                player: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cost = context.cost as MoveCardEvent;
            const card = cost.getCards((d) => true).at(0);
            if (card) {
                if (card.color !== CardColor.Black) {
                    await room.drawCards({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
                if (card.name !== 'sha') {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose2'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req);
                    await room.obtainCards({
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

zhoufang.addSkill(duanfa);
zhoufang.addSkill(youdi);
