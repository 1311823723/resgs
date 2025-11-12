import { AreaType } from '../../../../core/area/area.type';
import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const fazheng = sgs.General({
    name: 'olex.fazheng',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const enyuan = sgs.Skill({
    name: 'olex.fazheng.enyuan',
});

enyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                !this.isOwner(player) &&
                data.getCards(
                    (d, c) =>
                        d.toArea === this.player.handArea &&
                        (d.fromArea.type === AreaType.Hand ||
                            d.fromArea.type === AreaType.Equip) &&
                        d.fromArea.player === player
                ).length > 1
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const target = context.targets.at(0);
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: {
                            text: `是否发动[b]眩惑[/b]，令{0}摸一张牌`,
                            values: [
                                { type: 'player', value: target.playerId },
                            ],
                        },
                    });
                },
            };
        },
        context(room, player, data: DamageEvent) {
            return {
                from: this.player,
                targets: [player],
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
            } = context;
            return await room.drawCards({
                player: target,
                source: data,
                reason: this.name,
            });
        },
    })
);

enyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.InflictDamaged,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && data.from && data.to === player;
        },
        context(room, player, data: DamageEvent) {
            return {
                targets: [data.from],
                maxTimes: data.number,
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                                filter(item, selected) {
                                    return item.color === CardColor.Red;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `恩怨：你需要交给${sgs.getTranslation(
                                this.player.gameName
                            )}一张红色手牌，否则失去1点体力`,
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
            if (target) {
                const req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                const give = await room.giveCards({
                    from: target,
                    to: from,
                    movetype: CardPut.Up,
                    cards,
                    source: data,
                    reason: this.name,
                });
                if (!give) {
                    await room.losehp({
                        player: target,
                        source: data,
                        reason: this.name,
                    });
                }
                return true;
            }
        },
    })
);

export const xuanhuo = sgs.Skill({
    name: 'olex.fazheng.xuanhuo',
});

xuanhuo.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
        trigger: EventTriggers.DrawPhaseEnd,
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
                                count: 2,
                                selectable: from.getSelfCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 2,
                                filter(item, selected) {
                                    if (selected.length === 0) {
                                        return item !== from;
                                    }
                                    if (selected.length === 1) {
                                        return selected[0].canUseCard(
                                            { name: 'sha', method: 1 },
                                            [item],
                                            'olex.fazheng.xuanhuo',
                                            {
                                                excluesCardDistanceLimit: true,
                                                excluesCardTimesLimit: true,
                                            }
                                        );
                                    }
                                    return false;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `眩惑，你可以将两张牌交给一名其他角色，令其选择让你获得其两张牌或者对你选择的第二个角色使用无距离限制的【杀】`,
                            thinkPrompt: '眩惑',
                        },
                    };
                },
                target_limit: () => {
                    const target = context.targets.at(1);
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardDistanceLimit: true,
                                excluesCardTimesLimit: true,
                                filter(item, selected) {
                                    return selected.length === 0
                                        ? item === target
                                        : true;
                                },
                            }),
                        },
                    };
                },
                choose_card: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 2,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '眩惑',
                                    timebar: room.responseTime,
                                    prompt: '眩惑：请选择两张牌获得',
                                    buttons: ['confirm'],
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '眩惑',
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
            return await room.giveCards({
                from,
                to: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target, to],
            } = context;
            const use = await room.needUseCard({
                from: target,
                cards: [{ name: 'sha' }],
                targetSelector: {
                    selectorId: this.getSelectorName('target_limit'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    prompt: {
                        text: `@xuanhuo`,
                        values: [
                            { type: 'player', value: to.playerId },
                            { type: 'player', value: from.playerId },
                        ],
                    },
                    thinkPrompt: this.name,
                },
                source: data,
                reason: this.name,
            });
            if (!use) {
                sgs.DataType.WatchHandData.temp(from, target.getHandCards());
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_card'),
                        context,
                    },
                });
                sgs.DataType.WatchHandData.temp_end(
                    from,
                    target.getHandCards()
                );
                const cards = room.getResultCards(req);
                await room.obtainCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

fazheng.addSkill(enyuan);
fazheng.addSkill(xuanhuo);

sgs.loadTranslation({
    ['@xuanhuo']:
        '眩惑：你可以对{0}使用一张无距离限制的【杀】。或点击取消，{1}获得你的两张牌',
});
