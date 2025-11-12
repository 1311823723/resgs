import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { OpenEvent } from '../../../../core/event/types/event.state';
import { Gender } from '../../../../core/general/general.type';

export const zhangchunhua = sgs.General({
    name: 'xl.zhangchunhua',
    kingdom: 'wei',
    hp: 1.5,
    gender: Gender.Female,
    isWars: true,
});

export const guojue = sgs.Skill({
    name: 'xl.zhangchunhua.guojue',
});

guojue.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.Opened,
        can_trigger(room, player, data: OpenEvent) {
            if (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.generals.includes(this.skill.sourceGeneral)
            ) {
                const open = room.getHistorys(
                    sgs.DataType.OpenEvent,
                    (v) =>
                        v !== data &&
                        v.generals.includes(this.skill.sourceGeneral)
                );
                return open.length < 1;
            }
        },
        getSelectors(room, context) {
            return {
                choose: () => {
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
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `果决：请选择一名其他角色，对他造成1点伤害`,
                            thinkPrompt: '果决',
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
            const target = room.getResultPlayers(req).at(0);
            if (target) {
                context.targets = [target];
                return true;
            }
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            return await room.damage({
                from,
                to,
                source: data,
                reason: this.name,
            });
        },
    })
);

guojue.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return (
                this.isOwner(player) &&
                data.player !== player &&
                data.getDamage()?.from === player &&
                data.player.hasCanDropCards('he', player, 1, this.name)
            );
        },
        context(room, player, data: DyingEvent) {
            return { targets: [data.player] };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '果决',
                                    timebar: room.responseTime,
                                    prompt: '果决，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '果决',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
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
    })
);

export const shangshi = sgs.Skill({
    name: 'xl.zhangchunhua.shangshi',
});

shangshi.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.InflictDamaged,
        auto_log: 1,
        auto_directline: 1,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && player === data.to;
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = from.losshp;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [0, 1],
                                filter(item, selected) {
                                    return from !== item;
                                },
                                onChange(type, item, selected) {
                                    if (this.selectors.card) {
                                        if (type === 'remove') {
                                            this.selectors.card.count = 1;
                                            this.selectors.card.result.length = 0;
                                        }
                                        if (type === 'add') {
                                            this.selectors.card.count = 2;
                                            this.selectors.card.result.length = 0;
                                        }
                                    }
                                },
                            }),
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    if (
                                        !this.selectors.player ||
                                        this.selectors.player.result.length ===
                                            0
                                    ) {
                                        return from.canDropCard(item);
                                    }
                                    return item.area === from.handArea;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `伤逝：你可以弃置一张牌或者将两张手牌交给一名其他角色，然后摸${count}张牌`,
                            thinkPrompt: `伤逝`,
                        },
                    };
                },
            };
        },
        async cost(room, data: DamageEvent, context) {
            const {
                from,
                targets: [target],
                cards,
            } = context;
            if (target) {
                return await room.giveCards({
                    from,
                    to: target,
                    cards,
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
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: from.losshp,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhangchunhua.addSkill(guojue);
zhangchunhua.addSkill(shangshi);
