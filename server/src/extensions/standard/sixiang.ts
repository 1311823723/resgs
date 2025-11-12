import {
    CardColor,
    CardPut,
    CardSuit,
    CardType,
    VirtualCardData,
} from '../../core/card/card.types';
import { EventTriggers } from '../../core/event/triggers';
import { NeedPlayCardData } from '../../core/event/types/event.play';
import { PhaseEvent, TurnEvent } from '../../core/event/types/event.turn';
import { NeedUseCardData } from '../../core/event/types/event.use';
import { GameRoom } from '../../core/room/room';
import {
    PriorityType,
    TriggerEffectContext,
} from '../../core/skill/skill.types';

export const sixiang_zhuque = sgs.Skill({
    name: 'sixiang.mark.zhuque',
});

sixiang_zhuque.addEffect(
    sgs.TriggerEffect({
        mark: ['mark.zhuque'],
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return item.type !== CardType.Basic;
                                },
                            }),
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '朱雀：你可以弃置一张非基本牌，对一名角色造成伤害（杀死反贼不摸牌）',
                            thinkPrompt: '朱雀',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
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
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@zhuque',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            await room.damage({
                from,
                to,
                source: data,
                reason: this.name,
            });
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        this.player.setMark(this.name, count + 1, {
                            type: 'img',
                            visible: true,
                            url: '@yexinjia',
                        });
                        room.broadcast({
                            type: 'MsgPlayCardMoveAni',
                            data: [
                                {
                                    cards: [
                                        {
                                            name: '@zhuque',
                                            suit: CardSuit.None,
                                            number: -1,
                                            color: CardColor.None,
                                            subcards: [],
                                            custom: {},
                                            attr: [],
                                        },
                                    ],
                                    fromArea: this.player.handArea.areaId,
                                    toArea: room.processingArea.areaId,
                                    movetype: CardPut.Up,
                                    puttype: CardPut.Up,
                                    animation: true,
                                    moveVisibles: [],
                                    cardVisibles: [],
                                    isMove: false,
                                    label: {
                                        text: '#Move_Use',
                                        values: [
                                            {
                                                type: 'player',
                                                value: this.player.playerId,
                                            },
                                        ],
                                    },
                                },
                            ],
                        });
                    }
                },
            },
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        if (count < 2) {
                            this.player.removeMark(this.name);
                        } else {
                            this.player.setMark(this.name, count - 1, {
                                type: 'img',
                                visible: true,
                                url: '@yexinjia',
                            });
                        }
                    }
                },
            },
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

export const sixiang_xuanwu = sgs.Skill({
    name: 'sixiang.mark.xuanwu',
});

sixiang_xuanwu.addEffect(
    sgs.TriggerEffect({
        mark: ['mark.xuanwu'],
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.NeedUseCard3,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('tao', 0)
            );
        },
        context(room, player, data: NeedUseCardData) {
            return {
                canuses: data.cards,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const use_tao = context.canuses.find(
                        (v) => v.name === 'tao'
                    );
                    const tao = room.createVirtualCardByNone(
                        'tao',
                        undefined,
                        false
                    );
                    tao.custom.method = use_tao.method ?? 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return true;
                                },
                                onChange(type, item) {
                                    if (type === 'add') tao.addSubCard(item);
                                    if (type === 'remove') tao.delSubCard(item);
                                    tao.set();
                                    this._use_or_play_vcard = tao;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '玄武：你可以将一张牌当【桃】使用',
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@xuanwu',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        this.player.setMark(this.name, count + 1, {
                            type: 'img',
                            visible: true,
                            url: '@yexinjia',
                        });
                        room.broadcast({
                            type: 'MsgPlayCardMoveAni',
                            data: [
                                {
                                    cards: [
                                        {
                                            name: '@xuanwu',
                                            suit: CardSuit.None,
                                            number: -1,
                                            color: CardColor.None,
                                            subcards: [],
                                            custom: {},
                                            attr: [],
                                        },
                                    ],
                                    fromArea: this.player.handArea.areaId,
                                    toArea: room.processingArea.areaId,
                                    movetype: CardPut.Up,
                                    puttype: CardPut.Up,
                                    animation: true,
                                    moveVisibles: [],
                                    cardVisibles: [],
                                    isMove: false,
                                    label: {
                                        text: '#Move_Use',
                                        values: [
                                            {
                                                type: 'player',
                                                value: this.player.playerId,
                                            },
                                        ],
                                    },
                                },
                            ],
                        });
                    }
                },
            },
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        if (count < 2) {
                            this.player.removeMark(this.name);
                        } else {
                            this.player.setMark(this.name, count - 1, {
                                type: 'img',
                                visible: true,
                                url: '@yexinjia',
                            });
                        }
                    }
                },
            },
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

export const sixiang_qinglong = sgs.Skill({
    name: 'sixiang.mark.qinglong',
});

sixiang_qinglong.addEffect(
    sgs.TriggerEffect({
        mark: ['mark.qinglong'],
        auto_log: 1,
        auto_directline: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.TurnStarted,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.judgeCards.find(
                    (v) =>
                        v.name === 'lebusishu' || v.name === 'bingliangcunduan'
                )
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 2,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `青龙：你可以弃置两张手牌，然后弃置一张判定区里的牌`,
                            thinkPrompt: '青龙',
                        },
                    };
                },
                choose: () => {
                    const selectable = context.vcards;
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `青龙：请弃置一张判定区里的牌`,
                            thinkPrompt: '青龙',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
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
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@qinglong',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            const vcards = from.judgeCards
                .filter(
                    (v) =>
                        v.name === 'lebusishu' || v.name === 'bingliangcunduan'
                )
                .map((v) => v.vdata);
            if (vcards.length) {
                context.vcards = vcards;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const card = room
                    .getResult(req, 'card')
                    .result.at(0) as VirtualCardData;
                if (card) {
                    const vcard = from.judgeCards.find((v) => v.id === card.id);
                    if (vcard) {
                        await room.puto({
                            player: from,
                            cards: vcard.subcards,
                            toArea: room.discardArea,
                            source: data,
                            movetype: CardPut.Up,
                            reason: this.name,
                        });
                    }
                }
            }
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        this.player.setMark(this.name, count + 1, {
                            type: 'img',
                            visible: true,
                            url: '@yexinjia',
                        });
                        room.broadcast({
                            type: 'MsgPlayCardMoveAni',
                            data: [
                                {
                                    cards: [
                                        {
                                            name: '@qinglong',
                                            suit: CardSuit.None,
                                            number: -1,
                                            color: CardColor.None,
                                            subcards: [],
                                            custom: {},
                                            attr: [],
                                        },
                                    ],
                                    fromArea: this.player.handArea.areaId,
                                    toArea: room.processingArea.areaId,
                                    movetype: CardPut.Up,
                                    puttype: CardPut.Up,
                                    animation: true,
                                    moveVisibles: [],
                                    cardVisibles: [],
                                    isMove: false,
                                    label: {
                                        text: '#Move_Use',
                                        values: [
                                            {
                                                type: 'player',
                                                value: this.player.playerId,
                                            },
                                        ],
                                    },
                                },
                            ],
                        });
                    }
                },
            },
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        if (count < 2) {
                            this.player.removeMark(this.name);
                        } else {
                            this.player.setMark(this.name, count - 1, {
                                type: 'img',
                                visible: true,
                                url: '@yexinjia',
                            });
                        }
                    }
                },
            },
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

export const sixiang_baihu = sgs.Skill({
    name: 'sixiang.mark.baihu',
});

function baihu_shan_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const shan = room.createVirtualCardByNone('shan', undefined, false);
    shan.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getSelfCards(),
                filter(item, selected) {
                    return true;
                },
                onChange(type, item) {
                    if (type === 'add') shan.addSubCard(item);
                    if (type === 'remove') shan.delSubCard(item);
                    shan.set();
                    this._use_or_play_vcard = shan;
                },
            }),
        },
        options: {
            canCancle: true,
            showMainButtons: true,
            prompt: '白虎：你可以将一牌当【闪】',
        },
    };
}

sixiang_baihu.addEffect(
    sgs.TriggerEffect({
        mark: ['mark.baihu'],
        auto_log: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.NeedUseCard3,
        can_trigger(room, player, data: NeedUseCardData) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('shan');
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return baihu_shan_choose(room, context);
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@baihu',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        this.player.setMark(this.name, count + 1, {
                            type: 'img',
                            visible: true,
                            url: '@yexinjia',
                        });
                        room.broadcast({
                            type: 'MsgPlayCardMoveAni',
                            data: [
                                {
                                    cards: [
                                        {
                                            name: '@baihu',
                                            suit: CardSuit.None,
                                            number: -1,
                                            color: CardColor.None,
                                            subcards: [],
                                            custom: {},
                                            attr: [],
                                        },
                                    ],
                                    fromArea: this.player.handArea.areaId,
                                    toArea: room.processingArea.areaId,
                                    movetype: CardPut.Up,
                                    puttype: CardPut.Up,
                                    animation: true,
                                    moveVisibles: [],
                                    cardVisibles: [],
                                    isMove: false,
                                    label: {
                                        text: '#Move_Use',
                                        values: [
                                            {
                                                type: 'player',
                                                value: this.player.playerId,
                                            },
                                        ],
                                    },
                                },
                            ],
                        });
                    }
                },
            },
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data) {
                    if (this.player) {
                        const count = this.player.getMark<number>(this.name, 0);
                        if (count < 2) {
                            this.player.removeMark(this.name);
                        } else {
                            this.player.setMark(this.name, count - 1, {
                                type: 'img',
                                visible: true,
                                url: '@yexinjia',
                            });
                        }
                    }
                },
            },
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

sixiang_baihu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.NeedPlayCard3,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return data.from === player && data.has('shan');
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return baihu_shan_choose(room, context);
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@baihu',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

function baihu_sha_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const sha = room.createVirtualCardByNone('sha', undefined, false);
    sha.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getSelfCards(),
                filter(item, selected) {
                    return true;
                },
                onChange(type, item) {
                    if (type === 'add') sha.addSubCard(item);
                    if (type === 'remove') sha.delSubCard(item);
                    sha.set({ attr: [] });
                    this._use_or_play_vcard = sha;
                },
            }),
        },
        options: {
            canCancle: true,
            showMainButtons: true,
            prompt: '白虎：你可以将一张牌当【杀】',
        },
    };
}

sixiang_baihu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.NeedUseCard3,
        can_trigger(room, player, data: NeedUseCardData) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('sha');
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return baihu_sha_choose(room, context);
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@baihu',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

sixiang_baihu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.NeedPlayCard3,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return data.from === player && data.has('sha');
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return baihu_sha_choose(room, context);
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;
            room.broadcast({
                type: 'MsgPlayCardMoveAni',
                data: [
                    {
                        cards: [
                            {
                                name: '@baihu',
                                suit: CardSuit.None,
                                number: -1,
                                color: CardColor.None,
                                subcards: [],
                                custom: {},
                                attr: [],
                            },
                        ],
                        fromArea: from.handArea.areaId,
                        toArea: room.processingArea.areaId,
                        movetype: CardPut.Up,
                        puttype: CardPut.Up,
                        animation: true,
                        moveVisibles: [],
                        cardVisibles: [],
                        isMove: false,
                        label: {
                            text: '#Move_Use',
                            values: [{ type: 'player', value: from.playerId }],
                        },
                    },
                ],
            });
            if (this.skill) {
                await this.skill.removeSelf();
            } else {
                await this.removeSelf();
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnd,
                async on_exec(room, data) {
                    if (!room.playerAlives.find((v) => v.role === 'fanzei')) {
                        if (this.skill) {
                            await this.skill.removeSelf();
                        } else {
                            await this.removeSelf();
                        }
                    }
                },
            },
        ],
    })
);

sgs.loadTranslation({
    ['mark.zhuque']: '四象[朱雀]',
    ['mark.xuanwu']: '四象[玄武]',
    ['mark.qinglong']: '四象[青龙]',
    ['mark.baihu']: '四象[白虎]',
    ['@method:sixiang.mark.baihu0']: '使用【闪】',
    ['@method:sixiang.mark.baihu1']: '打出【闪】',
    ['@method:sixiang.mark.baihu2']: '使用【杀】',
    ['@method:sixiang.mark.baihu3']: '打出【杀】',
    ['sixiang.mark.zhuque']: '朱雀',
    ['@desc:sixiang.mark.zhuque']:
        '出牌阶段，你可以弃一枚“朱雀”并弃置一张牌，然后对一名角色造成1点伤害。以此法杀死反贼时，不执行奖惩。\n一名角色的回合开始时，若场上所有反贼均死亡，你弃此标记',
    ['sixiang.mark.xuanwu']: '玄武',
    ['@desc:sixiang.mark.xuanwu']:
        '你可以弃一枚“玄武”，将一张牌当【桃】使用。\n一名角色的回合开始时，若场上所有反贼均死亡，你弃此标记',
    ['sixiang.mark.qinglong']: '青龙',
    ['@desc:sixiang.mark.qinglong']:
        '回合开始时，你可以弃一枚“青龙”并弃置两张牌，然后弃置你判定区里的一张【乐不思蜀】或【兵粮寸断】。\n一名角色的回合开始时，若场上所有反贼均死亡，你弃此标记',
    ['sixiang.mark.baihu']: '白虎',
    ['@desc:sixiang.mark.baihu']:
        '你可以弃一枚“白虎”，将一张牌当【杀】或【闪】使用。\n一名角色的回合开始时，若场上所有反贼均死亡，你弃此标记',
});
