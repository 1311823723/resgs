import { CardPut } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { DamageEvent } from '../../../core/event/types/event.damage';
import { PlayCardEvent } from '../../../core/event/types/event.play';
import { PhaseEvent } from '../../../core/event/types/event.turn';
import { UseEvent } from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../core/skill/skill.types';

export const luxun = sgs.General({
    name: 'wumiao.luxun',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const xiongmu = sgs.Skill({
    name: 'wumiao.luxun.xiongmu',
});

xiongmu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.CircleStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const cards = from.getSelfCards();
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, cards.length],
                                selectable: cards,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `雄幕：你可以将任意张牌随机置于弃牌堆中，然后获得等量张点数为8的牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: from.maxhp - from.getHandCards().length,
                source: data,
                reason: this.name,
            });
            return true;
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
            const cards = room.getResultCards(req);
            if (cards.length) {
                let count = cards.length;
                await room.puto({
                    player: from,
                    cards,
                    toArea: room.drawArea,
                    animation: false,
                    puttype: CardPut.Down,
                    source: data,
                    reason: this.name,
                });
                room.drawArea.shuffle(cards);
                const gains = room.drawArea.get(
                    count,
                    sgs.DataType.GameCard,
                    'random',
                    (v) => v.number === 8
                );
                if (gains.length < count) {
                    count -= gains.length;
                    gains.push(
                        ...room.discardArea.get(
                            count,
                            sgs.DataType.GameCard,
                            'random',
                            (v) => v.number === 8
                        )
                    );
                }
                await room.obtainCards({
                    player: from,
                    cards: gains,
                    source: data,
                    reason: this.name,
                });
                gains.forEach((card) => {
                    if (card.area === from.handArea) {
                        card.setMark('mark.xiongmu', true, { visible: true });
                    }
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.CircleEnd,
                async on_exec(room, data) {
                    this.player.getHandCards().forEach((v) => {
                        v.removeMark('mark.xiongmu');
                    });
                },
            },
        ],
    })
);

xiongmu.addEffect(
    sgs.StateEffect({
        [StateEffectType.MaxHand_Exclude](from, card) {
            return (
                this.isOwner(from) &&
                card &&
                card.area === from.handArea &&
                card.hasMark('mark.xiongmu')
            );
        },
    })
);

xiongmu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.InflictDamage2,
        can_trigger(room, player, data: DamageEvent) {
            if (
                this.isOwner(player) &&
                data.to === player &&
                player.getHandCards().length <= player.maxhand &&
                data.number > 0
            ) {
                const uses = room.getHistorys(
                    sgs.DataType.UseSkillEvent,
                    (v) => v.use_skill === this,
                    room.currentTurn
                );
                return uses.length < 1;
            }
        },
        async cost(room, data: DamageEvent, context) {
            data.number--;
            return true;
        },
    })
);

export const zhangcai = sgs.Skill({
    name: 'wumiao.luxun.zhangcai',
});

zhangcai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: [EventTriggers.CardBeUse, EventTriggers.CardBePlay],
        can_trigger(room, player, data: UseEvent | PlayCardEvent) {
            if (
                this.isOwner(player) &&
                data.card &&
                data.from &&
                data.from === player
            ) {
                if (this.player.getMark('ruxian_level')) {
                    return data.card.number > 0 && data.card.number < 14;
                } else {
                    return data.card.number === 8;
                }
            }
        },
        async cost(room, data: UseEvent | PlayCardEvent, context) {
            const { from } = context;
            const count = Math.max(
                1,
                from.getHandCards().filter((v) => v.number === data.card.number)
                    .length
            );
            return await room.drawCards({
                player: from,
                count,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const ruxian = sgs.Skill({
    name: 'wumiao.luxun.ruxian',
});

ruxian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `儒贤：你可以令“彰才”改为所有点数均可触发摸牌直到你的下回合开始`,
                    });
                },
            };
        },
        async cost(room, data: UseEvent | PlayCardEvent, context) {
            const { from } = context;
            from.setMark('ruxian_level', true, { visible: true });
            return true;
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnStart,
                async on_exec(room, data) {
                    this.player.removeMark('ruxian_level');
                },
            },
        ],
    })
);

luxun.addSkill(xiongmu);
luxun.addSkill(zhangcai);
luxun.addSkill(ruxian);

sgs.loadTranslation({
    ['ruxian_level']: '儒贤',
    ['mark.xiongmu']: '雄幕',
});
