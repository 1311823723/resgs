import { CardColor, CardPut, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { PriorityType } from '../../../../core/skill/skill.types';

export const xiahoudun = sgs.General({
    name: '3v3.xiahoudun',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const ganglie = sgs.Skill({
    name: '3v3.xiahoudun.ganglie',
});

ganglie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.InflictDamaged,
        auto_directline: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const others = from.getOhterCampPlayers();
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return others.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '刚烈：你可以选择一名并判定。红色，你对其造成1点伤害；黑色，你弃置其一张牌',
                            thinkPrompt: '刚烈',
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
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '刚烈',
                                    timebar: room.responseTime,
                                    prompt: '刚烈，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '刚烈',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.judge({
                player: from,
                isSucc(result) {
                    return true;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const judge = context.cost as JudgeEvent;
            if (target && target.alive && judge.success) {
                if (judge.result.color === CardColor.Red) {
                    await room.damage({
                        from,
                        to: target,
                        source: data,
                        reason: this.name,
                    });
                }
                if (
                    judge.result.color === CardColor.Black &&
                    target.hasCanDropCards('he', from, 1, this.name)
                ) {
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context,
                        },
                    });
                    const cards = room.getResultCards(req);
                    await room.dropCards({
                        player: target,
                        cards,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

export const qingjian = sgs.Skill({
    name: '3v3.xiahoudun.qingjian',
});

qingjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.has_obtain(player) &&
                data.reason !== 'drawphase'
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, 2],
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `清俭：你可以将至多两张牌置于武将牌上；你的回合结束后，可以将这些牌交给其他角色或弃置`,
                            thinkPrompt: '清俭',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            await room.puto({
                player: from,
                cards,
                toArea: from.upArea,
                puttype: CardPut.Up,
                source: data,
                reason: this.name,
            });
            cards.forEach((v) => v.setMark('mark.qingjian', true));
            from.setMark('mark.qingjian', true, {
                visible: true,
                source: this.name,
                type: 'cards',
                areaId: from.upArea.areaId,
            });
            this.setInvalids(this.name, true);
            return true;
        },
        lifecycle: [
            {
                trigger: EventTriggers.CircleEnd,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

qingjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasUpOrSideCards('mark.qingjian')
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const selfs = from.getSelfCampPlayers();
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return (
                                        item !== from && selfs.includes(item)
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `清俭：请选择一名己方其他角色将所有“清俭”牌交给他，或点击取消弃置所有“清俭”牌`,
                            thinkPrompt: `清俭`,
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
            return target ?? true;
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = from.getUpOrSideCards('mark.qingjian');
            const target = context.choose as GamePlayer | boolean;
            if (typeof target === 'boolean') {
                return await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            } else {
                room.directLine(from, [target]);
                return await room.giveCards({
                    from,
                    to: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

xiahoudun.addSkill(ganglie);
xiahoudun.addSkill(qingjian);

sgs.loadTranslation({
    ['mark.qingjian']: '清俭',
});
