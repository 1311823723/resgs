import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const wangji = sgs.General({
    name: 'wangji',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const qizhi = sgs.Skill({
    name: 'wangji.qizhi',
});

qizhi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                player.inturn &&
                data.from === player &&
                data.isFirstTarget &&
                data.targetCount < room.aliveCount &&
                data.card &&
                (data.card.type === CardType.Basic ||
                    data.card.type === CardType.Scroll)
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: data.targets,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const targets = context.targets;
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        !targets.includes(item) &&
                                        item.hasCanDropCards(
                                            'he',
                                            from,
                                            1,
                                            'wangji.qizhi'
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `奇制：你可以选择一名角色弃置他的一张牌并令其摸一张牌`,
                            thinkPrompt: '奇制',
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    const from = context.from;
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '奇制',
                                    timebar: room.responseTime,
                                    prompt: '奇制，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '奇制',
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
            await room.drawCards({
                player: target,
                source: data,
                reason: this.name,
            });
            const mark = from.getMark<number>('mark.qizhi') ?? 0;
            from.setMark('mark.qizhi', mark + 1, {
                visible: true,
                source: this.name,
            });
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.player?.removeMark('mark.qizhi');
                },
            },
        ],
    })
);

export const jinqu = sgs.Skill({
    name: 'wangji.jinqu',
});

jinqu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `进趋：请弃置${count}张手牌`,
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
                count: 2,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const mark = from.getMark<number>('mark.qizhi') ?? 0;
            if (mark === 0) {
                await room.dropCards({
                    player: from,
                    cards: from.getHandCards(),
                    source: data,
                    reason: this.name,
                });
            } else if (from.getHandCards().length > mark) {
                context.count = from.getHandCards().length - mark;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

wangji.addSkill(qizhi);
wangji.addSkill(jinqu);

sgs.loadTranslation({
    ['mark.qizhi']: '奇制',
});
