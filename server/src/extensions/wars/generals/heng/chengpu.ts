import { GameCard } from '../../../../core/card/card';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const chengpu = sgs.General({
    name: 'xl.chengpu',
    kingdom: 'wu',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const huxun = sgs.Skill({
    name: 'xl.chengpu.huxun',
});

huxun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data) {
            if (this.isOwner(player)) {
                const dyings = room.getHistorys(
                    sgs.DataType.DyingEvent,
                    (v) =>
                        v.player !== player && v.getDamage()?.from === player,
                    room.currentTurn
                );
                return dyings.length > 0;
            }
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: context.handles,
                            }),
                        },
                        options: {
                            canCancle: true,
                            prompt: '虎勋：你可以选择一项执行',
                            showMainButtons: false,
                            thinkPrompt: '虎勋',
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const handles = ['huxun.add', 'huxun.move'];
            const max = Math.max(...room.playerAlives.map((v) => v.hp));
            const maxs = room.playerAlives.filter((v) => v.hp === max);
            if (maxs.length === 1 && maxs.at(0) === from) {
                handles[0] = '!' + handles[0];
            }
            if (
                !room.playerAlives.find(
                    (v) =>
                        v.getEquipCards().length > 0 ||
                        v.getJudgeCards().length > 0
                )
            ) {
                handles[1] = '!' + handles[0];
            }
            if (handles.every((v) => v.at(0) === '!')) return false;
            context.handles = handles;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context: {
                        handles,
                    },
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            return result.at(0);
        },
        async effect(room, data, context) {
            const { from } = context;
            const choose = context.choose as string;
            if (choose === 'huxun.add') {
                await room.changeMaxHp({
                    player: from,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
                await room.recoverhp({
                    player: from,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
            }
            if (choose === 'huxun.move') {
                await room.moveFiled(
                    from,
                    'ej',
                    {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: '@huxun',
                        thinkPrompt: this.name,
                    },
                    data,
                    this.name
                );
            }
        },
    })
);

export const yuancong = sgs.Skill({
    name: 'xl.chengpu.yuancong',
});

yuancong.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseEnd,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                !data.isOwner(player) &&
                room.sameAsKingdom(player, data.executor) &&
                !room.hasHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.from === data.executor,
                    data
                )
            );
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `元从：你可以交给${from.gameName}一张牌，然后他可以使用一张牌`,
                            thinkPrompt: `元从`,
                        },
                    };
                },
                choose2_targetlimit: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardTimesLimit: true,
                                excluesToCard: true,
                            }),
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const {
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
            return cards.length ? cards : undefined;
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const cards = context.choose as GameCard[];
            return await room.giveCards({
                from: target,
                to: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.preUseCard({
                from,
                can_use_cards: from.getHandCards().map((v) => {
                    return {
                        name: v.name,
                        method: 1,
                    };
                }),
                targetSelector: {
                    selectorId: this.getSelectorName('choose2_targetlimit'),
                    context,
                },
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@yuancong`,
                    thinkPrompt: this.name,
                    canCancle: true,
                },
            });
        },
    })
);

sgs.loadTranslation({
    ['huxun.add']: '增加一点体力上限并回复1点体力',
    ['huxun.move']: '移动场上的一张牌',
    ['@huxun']: '虎勋：移动场上的一张牌',
    ['@yuancong']: '元从：你可以使用一张牌',
});

chengpu.addSkill(huxun);
chengpu.addSkill(yuancong);
