import { result } from 'lodash';
import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { FlashCardsData } from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import {
    PreUseCardData,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { CardPut } from '../../../../core/card/card.types';

export const sunyi = sgs.General({
    name: '1v1.sunyi',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const guolie = sgs.Skill({
    name: '1v1.sunyi.guolie',
});

guolie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BeOffset,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.name === 'sha'
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = await room.getNCards(1);
            return await room.flashCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: PhaseEvent, context) {
            const { from } = context;
            const flash = context.cost as FlashCardsData;
            const card = flash.cards.at(0);
            const vcard = room.createVirtualCardByOne(card);
            if (from.canUseCard(vcard)) {
                await room.preUseCard({
                    from,
                    card: vcard,
                    source: data,
                    reason: this.name,
                    reqOptions: {
                        canCancle: false,
                        prompt: `@guolie`,
                        thinkPrompt: this.name,
                    },
                });
            } else if (card.name === 'sha') {
                await room.obtainCards({
                    player: from,
                    cards: [card],
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const hunbi = sgs.Skill({
    name: '1v1.sunyi.hunbi',
});

hunbi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.Death,
        can_trigger(room, player, data: DieEvent) {
            if (this.isOwner(player) && data.player === player) {
                const other = room.players.find((v) => v !== player);
                if (other) {
                    const generals = room
                        .getGenerals(
                            other.getMark<string[]>('1v1_generals') ?? []
                        )
                        .filter((v) => v.getMark('1v1.liufang'));
                    return generals.length < 3;
                }
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            await room.addEffect('hunbi.delay', from);
            return true;
        },
    })
);

export const hunbi_delay = sgs.TriggerEffect({
    name: 'hunbi.delay',
    trigger: EventTriggers.OnStaged,
    can_trigger(room, player, data: TurnEvent) {
        return this.isOwner(player) && data.player === player;
    },
    getSelectors(room, context) {
        return {
            choose: () => {
                const from = context.from;
                const options = ['hunbi.use', 'hunbi.draw', 'hunbi.liufang'];
                if (!from.canUseCard({ name: 'juedou' })) {
                    options[0] = '!' + options[0];
                }
                const draw = room.createEventData(sgs.DataType.DrawCardsData, {
                    player: from,
                    count: 1,
                    reason: this.name,
                    source: undefined,
                });
                if (!draw.check()) options[1] = '!' + options[1];
                return {
                    selectors: {
                        option: room.createChooseOptions({
                            step: 1,
                            count: 1,
                            selectable: options,
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: `魂弼，请以选择一项`,
                        thinkPrompt: `魂弼`,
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
        const result = room.getResult(req, 'option').result.at(0);
        if (result === 'hunbi.use') {
            return await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('juedou'),
                source: data,
                reason: this.name,
                reqOptions: {
                    canCancle: false,
                    thinkPrompt: this.name,
                },
                useNow: false,
            });
        }
        return result;
    },
    async cost(room, data, context) {
        const { from } = context;
        const result = context.choose as PreUseCardData | string;

        if (typeof result === 'string') {
            if (result === 'hunbi.draw') {
                return await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
            if (result === 'hunbi.liufang') {
                const other = room.players.find((v) => v !== from);
                if (other) {
                    const generals = room.getGenerals(
                        other.getMark<string[]>('1v1_generals') ?? []
                    );
                    for (let i = 0; i < 2; i++) {
                        if (
                            generals.filter((v) => v.getMark('1v1.liufang'))
                                .length >= 3
                        )
                            break;
                        sgs.utils.shuffle(generals);
                        const to = generals.find(
                            (v) =>
                                !v.getMark('1v1.staged') &&
                                !v.getMark('1v1.liufang')
                        );
                        if (to) {
                            to.setMark('1v1.liufang', true);
                            room.broadcast({
                                type: 'MsgPlayCardMoveAni',
                                data: [
                                    {
                                        cards: [to.id],
                                        fromArea: room.drawArea.areaId,
                                        toArea: this.room.processingArea.areaId,
                                        movetype: CardPut.Up,
                                        puttype: CardPut.Up,
                                        animation: true,
                                        moveVisibles: [],
                                        cardVisibles: [],
                                        isMove: false,
                                        label: {
                                            text: '#1V1LiuFang',
                                            values: [
                                                {
                                                    type: 'string',
                                                    value: '',
                                                },
                                            ],
                                        },
                                        log: {
                                            text: '#1V1LiuFang',
                                            values: [
                                                {
                                                    type: 'string',
                                                    value: to.trueName,
                                                },
                                            ],
                                        },
                                    },
                                ],
                            });
                        }
                    }
                    room.setProperty('ui_1v1', room.ui_1v1 + 1);
                }
                return true;
            }
        } else {
            return await result.handleUse();
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.OnStaged,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

sunyi.addSkill(guolie);
sunyi.addSkill(hunbi);

sgs.loadTranslation({
    ['@guolie']: '请选择此牌目标',
    ['hunbi.use']: '使用【决斗】',
    ['hunbi.draw']: '摸一张牌',
    ['hunbi.liufang']: '令对手执行两次流放',
});
