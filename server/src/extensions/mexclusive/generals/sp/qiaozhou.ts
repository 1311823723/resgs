import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { FlashCardsData } from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const qiaozhou = sgs.General({
    name: 'qiaozhou',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const zhiming = sgs.Skill({
    name: 'qiaozhou.zhiming',
});

zhiming.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: [EventTriggers.ReadyPhaseEnd, EventTriggers.DropPhaseEnd],
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `知命：你可以将一张牌置于牌堆顶`,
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
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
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
        },
    })
);

export const xingbu = sgs.Skill({
    name: 'qiaozhou.xingbu',
});

xingbu.addEffect(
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
                    const count = context.count;
                    let prompt = '';
                    if (count === 3) {
                        prompt =
                            '五星连珠效果(摸牌阶段多摸两张牌；出牌阶段多使用一张【杀】)';
                    } else if (count === 2) {
                        prompt =
                            '白虹贯日效果(出牌阶段少使用一张【杀】)；跳过弃牌阶段)';
                    } else if (count <= 1) {
                        prompt = '焚惑守心效果(准备阶段弃置一张手牌)';
                    }
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `星卜：请选择一名角色，获得` + prompt,
                            thinkPrompt: '星卜',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = await room.getNCards(3);
            return await room.flashCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cost = context.cost as FlashCardsData;
            const cards = cost.cards;
            let count = 0;
            cards.forEach((v) => {
                if (v.color === CardColor.Red) {
                    count++;
                }
            });
            context.count = count;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req).at(0);
            if (target) {
                room.directLine(from, [target]);
                target.setMark(
                    'mark.xingbu',
                    `xingbu${count <= 1 ? 1 : count}`,
                    {
                        visible: true,
                    }
                );
                if (count === 3) {
                    await room.addEffect('xingbu.delay.3.1', target);
                    await room.addEffect('xingbu.delay.3.2', target);
                }
                if (count === 2) {
                    await room.addEffect('xingbu.delay.2.1', target);
                    await room.addEffect('xingbu.delay.2.2', target);
                }
                if (count <= 1) {
                    await room.addEffect('xingbu.delay.1', target);
                }
            }
        },
    })
);

export const xingbu_delay3_1 = sgs.TriggerEffect({
    name: 'xingbu.delay.3.1',
    trigger: EventTriggers.DrawPhaseProceeding,
    can_trigger(room, player, data: PhaseEvent) {
        return this.isOwner(player) && data.isOwner(player);
    },
    async cost(room, data: PhaseEvent, context) {
        data.ratedDrawnum += 2;
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    this.player.removeMark('mark.xingbu');
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const xingbu_delay3_2 = sgs.StateEffect({
    name: 'xingbu.delay.3.2',
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return 1;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    this.player.removeMark('mark.xingbu');
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const xingbu_delay2_1 = sgs.StateEffect({
    name: 'xingbu.delay.2.1',
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return -1;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    this.player.removeMark('mark.xingbu');
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const xingbu_delay2_2 = sgs.TriggerEffect({
    name: 'xingbu.delay.2.2',
    trigger: EventTriggers.DropPhaseStart,
    can_trigger(room, player, data: PhaseEvent) {
        return this.isOwner(player) && data.isOwner(player) && !data.isComplete;
    },
    async cost(room, data: PhaseEvent, context) {
        return data.skip();
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    this.player.removeMark('mark.xingbu');
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const xingbu_delay1 = sgs.TriggerEffect({
    name: 'xingbu.delay.1',
    trigger: EventTriggers.ReadyPhaseStarted,
    can_trigger(room, player, data: PhaseEvent) {
        return (
            this.isOwner(player) &&
            data.isOwner(player) &&
            player.hasCanDropCards('h', player, 1, this.name)
        );
    },
    getSelectors(room, context) {
        return {
            choose: () => {
                const from = context.from;
                return {
                    selectors: {
                        card: room.createDropCards(from, {
                            step: 1,
                            count: 1,
                            selectable: from.getHandCards(),
                        }),
                    },
                    options: {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: '焚惑守心：请弃置一张手牌',
                        thinkPrompt: '焚惑守心',
                    },
                };
            },
        };
    },
    async cost(room, data: PhaseEvent, context) {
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
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    this.player.removeMark('mark.xingbu');
                    await this.removeSelf();
                }
            },
        },
    ],
});

qiaozhou.addSkill(zhiming);
qiaozhou.addSkill(xingbu);

sgs.loadTranslation({
    ['mark.xingbu']: '星卜',
    ['xingbu1']: '焚惑守心',
    ['xingbu2']: '白虹贯日',
    ['xingbu3']: '五星连珠',
});
