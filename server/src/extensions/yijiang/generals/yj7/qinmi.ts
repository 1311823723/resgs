import { CardColor, CardPut, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const qinmi = sgs.General({
    name: 'qinmi',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const jianzheng = sgs.Skill({
    name: 'qinmi.jianzheng',
});

jianzheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.AssignTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from &&
                data.from.rangeOf(player) &&
                data.card &&
                data.card.name === 'sha' &&
                !data.targetList.find((v) => v.target === player)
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
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `谏征，你可以将一张手牌置入牌堆顶，取消所有目标`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const move = await room.moveCards({
                move_datas: [
                    {
                        cards,
                        toArea: room.drawArea,
                        reason: MoveCardReason.PutTo,
                        animation: false,
                        puttype: CardPut.Down,
                    },
                ],
                source: data,
                reason: this.name,
            });
            if (move) {
                room.drawArea.remove(cards);
                room.drawArea.add(cards.reverse(), 'top');
                return true;
            }
        },
        async effect(room, data: UseCardEvent, context) {
            const { from, cards } = context;
            await data.cancle(data.targets);
            if (data.card.color !== CardColor.Black) {
                await data.becomTarget([from]);
            }
        },
    })
);

export const zhuandui = sgs.Skill({
    name: 'qinmi.zhuandui',
});

zhuandui.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: [EventTriggers.AssignTargeted, EventTriggers.BecomeTargeted],
        can_trigger(room, player, data: UseCardEvent) {
            if (this.isOwner(player) && data.card && data.card.name === 'sha') {
                if (data.trigger === EventTriggers.AssignTargeted) {
                    return (
                        data.current.target &&
                        data.from === player &&
                        player.canPindian([data.current.target], this.name)
                    );
                }
                if (data.trigger === EventTriggers.BecomeTargeted) {
                    return (
                        data.from &&
                        data.current.target === player &&
                        player.canPindian([data.from], this.name)
                    );
                }
            }
        },
        context(room, player, data: UseCardEvent) {
            if (data.trigger === EventTriggers.AssignTargeted) {
                return {
                    targets: [data.current.target],
                };
            }
            if (data.trigger === EventTriggers.BecomeTargeted) {
                return {
                    targets: [data.from],
                };
            }
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.pindian({
                from,
                targets: [target],
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@zhuandui`,
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            const pindian = context.cost as PindianEvent;
            if (pindian.win === from) {
                if (data.trigger === EventTriggers.AssignTargeted) {
                    await data.targetCantResponse([target]);
                }
                if (data.trigger === EventTriggers.BecomeTargeted) {
                    await data.invalidCurrent();
                }
            }
        },
    })
);

export const tianbian = sgs.Skill({
    name: 'qinmi.tianbian',
});

tianbian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.Pindian,
        can_trigger(room, player, data: PindianEvent) {
            return (
                this.isOwner(player) &&
                data.cards.has(player) &&
                !data.cards.get(player)
            );
        },
        async cost(room, data: PindianEvent, context) {
            const { from } = context;
            const count = 1;
            const cards = await room.getNCards(count);
            await room.puto({
                player: from,
                cards,
                toArea: room.processingArea,
                animation: false,
                puttype: CardPut.Down,
                cardVisibles: [from],
                source: data,
                reason: this.name,
            });
            data.cards.set(from, cards.at(0));
            return cards && cards.length;
        },
    })
);

tianbian.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.PindianShow,
        can_trigger(room, player, data: PindianEvent) {
            return (
                this.isOwner(player) &&
                data.cards.get(player) &&
                data.cards.get(player).suit === CardSuit.Heart
            );
        },
        async cost(room, data: PindianEvent, context) {
            const { from } = context;
            data.cards.get(from).setMark('mark.tianbian', true);
            return true;
        },
    })
);

tianbian.addEffect(
    sgs.StateEffect({
        [StateEffectType.Regard_CardData](
            card,
            property: 'number',
            source: number
        ) {
            if (property !== 'number') return;
            if (card.hasMark('mark.tianbian')) {
                return 13;
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PindianEnd,
                async on_exec(room, data: PindianEvent) {
                    data.cards.forEach((v) => {
                        if (v) {
                            v.removeMark('mark.tianbian');
                        }
                    });
                },
            },
        ],
    })
);

qinmi.addSkill(jianzheng);
qinmi.addSkill(zhuandui);
qinmi.addSkill(tianbian);

sgs.loadTranslation({
    ['@zhuandui']: '专对，请选择一张牌拼点',
});
