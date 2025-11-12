import { CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const huoyi = sgs.General({
    name: '3v3.huoyi',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const canpi = sgs.Skill({
    name: '3v3.huoyi.canpi',
});

canpi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.QianFeng],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                !!player
                    .getSelfCampPlayers()
                    .find((v) => v.role.includes('zhushuai'))
            );
        },
        context(room, player, data) {
            return {
                targets: [
                    player
                        .getSelfCampPlayers()
                        .find((v) => v.role.includes('zhushuai')),
                ],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [0, 2],
                                selectable: from.getSelfCards(),
                            }),
                            option: room.createChooseOptions({
                                step: 2,
                                count: 1,
                                selectable: ['canpi.recover', 'canpi.draw'],
                                filter(item, selected) {
                                    const count =
                                        this.selectors['card'].result.length;

                                    return count === 0 || count === 2;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `参毗：你可以弃置两张牌(可不选，改为失去1点体力)，并选择一项令${target.gameName}执行`,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            context.cards = room.getResultCards(req);
            if (result.includes('canpi.recover')) {
                return 'canpi.recover';
            }
            if (result.includes('canpi.draw')) {
                return 'canpi.draw';
            }
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            if (cards.length) {
                return await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            } else {
                return await room.losehp({
                    player: from,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            const choose = context.choose as string;
            if (choose === 'canpi.recover') {
                await room.recoverhp({
                    player: target,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
                await room.restore({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
            if (choose === 'canpi.draw') {
                await room.drawCards({
                    player: target,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

canpi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.QianFeng],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return (
                this.isOwner(player) &&
                data.player ===
                    player
                        .getSelfCampPlayers()
                        .find((v) => v.role.includes('zhushuai'))
            );
        },
        context(room, player, data) {
            return {
                targets: [
                    player
                        .getSelfCampPlayers()
                        .find((v) => v.role.includes('zhushuai')),
                ],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [0, 2],
                                selectable: from.getSelfCards(),
                            }),
                            option: room.createChooseOptions({
                                step: 2,
                                count: 1,
                                selectable: ['canpi.recover', 'canpi.draw'],
                                filter(item, selected) {
                                    const count =
                                        this.selectors['player'].result.length;

                                    return count === 0 || count === 2;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `参毗：你可以弃置两张牌(可不选，改为失去1点体力)，并选择一项令${target.gameName}执行`,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            context.cards = room.getResultCards(req);
            if (result.includes('canpi.recover')) {
                return 'canpi.recover';
            }
            if (result.includes('canpi.draw')) {
                return 'canpi.draw';
            }
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            if (cards.length) {
                return await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            } else {
                return await room.losehp({
                    player: from,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const {
                targets: [target],
            } = context;
            const choose = context.choose as string;
            if (choose === 'canpi.recover') {
                await room.recoverhp({
                    player: target,
                    number: 1,
                    source: data,
                    reason: this.name,
                });
                await room.restore({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
            if (choose === 'canpi.draw') {
                await room.drawCards({
                    player: target,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const weidou = sgs.Skill({
    name: '3v3.huoyi.weidou',
});

weidou.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.BecomeTargeted,
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                                filter(item, selected) {
                                    return item.type === CardType.Basic;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `偎斗，你需要弃置一张基本牌，否则【杀】对${context.from?.gameName}无效`,
                            thinkPrompt: `偎斗`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.current.target === player &&
                data.from &&
                player.isOtherCamp(data.from) &&
                data.from.hp >= player.hp
            );
        },
        async cost(room, data: UseCardEvent, context) {
            context.targets = [data.from];
            const req = await room.doRequest({
                player: data.from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            const drop = await room.dropCards({
                player: data.from,
                cards,
                source: data,
                reason: this.name,
            });
            if (!drop) {
                await data.invalidCurrent();
            }
            return true;
        },
    })
);

huoyi.addSkill(canpi);
huoyi.addSkill(weidou);

sgs.loadTranslation({
    ['canpi.recover']: '回复1点体力并复原',
    ['canpi.draw']: '摸两张牌',
});
