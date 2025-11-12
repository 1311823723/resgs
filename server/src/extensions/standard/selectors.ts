import { GameCard } from '../../core/card/card';
import {
    CardPut,
    CardSubType,
    CardType,
    VirtualCardData,
} from '../../core/card/card.types';
import { ContextJsonData } from '../../core/choose/choose.json';
import {
    ChooseData,
    GameRequest,
    RequestOptionData,
} from '../../core/choose/choose.types';
import {
    ChooseCardData,
    ChooseVCardData,
} from '../../core/choose/types/choose.card';
import { ChoosePlayerData } from '../../core/choose/types/choose.player';
import { CustomString } from '../../core/custom/custom.type';
import { General } from '../../core/general/general';
import { GamePlayer } from '../../core/player/player';
import { GameRoom } from '../../core/room/room';
import { WindowItemDatas } from '../../core/room/room.types';
import { PriorityType, StateEffectType } from '../../core/skill/skill.types';

type PlayCardContext = {
    //打出牌用到的数据
    req: GameRequest;
    from: GamePlayer;
    can_play_cards: string[];
    options: RequestOptionData;
    card_selector: {
        selectorId: string;
        context: ContextJsonData;
    };
    can_use_skills: {
        selectorId: string;
        context: ContextJsonData;
    }[];
    reason: string;
};
function playcard(room: GameRoom, context: PlayCardContext) {
    const from = context.from;
    const req = context.req as GameRequest;
    if (!from) return { selectors: {}, options: {} };
    if (!context.options) context.options = {};
    const selectors: { [key: string]: ChooseData } = {};
    const can_play_cards = context.can_play_cards ?? [];
    const _card =
        context.card_selector &&
        room.getSelectors(
            context.card_selector.selectorId,
            context.card_selector.context.json
                ? room.toData_Context(context.card_selector.context)
                : (context.card_selector.context as any)
        );
    const _card_key =
        _card?.selectors &&
        Object.keys(_card.selectors).find(
            (v) =>
                _card.selectors[v].type === 'card' ||
                _card.selectors[v].type === 'vcard'
        );
    const cardSelector =
        _card_key && (_card.selectors[_card_key] as ChooseCardData);
    if (!req._use_or_play_vcard) {
        req._use_or_play_vcard = room.createVirtualCardByNone(
            'sha',
            undefined,
            false
        );
        req._use_or_play_vcard.custom.base = true;
    }
    //定义卡牌选择方法
    const card: ChooseCardData | ChooseVCardData = { type: 'card' };
    if (cardSelector) card.type = cardSelector.type;
    card.step = 1;
    card.count = cardSelector?.count ?? 1;
    card.selectable = cardSelector?.selectable ?? from.getHandCards();
    if (
        lodash.isEmpty(lodash.difference(card.selectable, from.getHandCards()))
    ) {
        //加入如手牌般使用的卡牌
        const cards = room.cards.filter((v) =>
            room
                .getStates(StateEffectType.LikeHandToPlay, [from, v])
                .some((s) => s)
        );
        card.selectable.push(...cards);
    }
    card.filter = function (item, selected) {
        if (cardSelector) {
            return cardSelector.filter?.call(this, item, selected) ?? true;
        } else {
            return !!can_play_cards.find((v) => {
                if (
                    this.player.room.hasMark('wars.aozhan') &&
                    (v === 'sha' || v === 'shan')
                ) {
                    (this as any)['__aozhan'] = v;
                    return item.name === v || item.name === 'aozhan';
                }
                (this as any)['__aozhan'] = undefined;
                return item.name === v;
            });
        }
    };
    card.onChange = function (type, item, selected) {
        if (!item) return;
        if (cardSelector) {
            cardSelector.onChange?.call(this, type, item, selected);
        } else {
            this._use_or_play_vcard.clearSubCard();
            this._use_or_play_vcard.addSubCard(selected);
            this._use_or_play_vcard.set();
            let name = item.name;
            if (name === 'aozhan') {
                const canuse = can_play_cards.find(
                    (v) => v === 'sha' || v === 'shan'
                );
                name = canuse ?? 'sha';
            }
            this._use_or_play_vcard.sourceData.name = name;
        }
        delete this.selectors.target;
        const canuse = from.canPlayCard(
            this._use_or_play_vcard,
            context.reason
        );
        if (!canuse) {
            this.selectors.target = {
                type: 'player',
                step: 9,
                count: 1,
                filter() {
                    return false;
                },
            };
            this.selectors.target.result = [];
        }
    };
    // card.canConfirm = function (selected) {
    //     if (
    //         cardSelector &&
    //         (cardSelector.canConfirm?.call(this, selected) ?? true)
    //     )
    //         return false;
    //     return from.canPlayCard(this._use_or_play_vcard, context.reason);
    // };
    selectors.card = card;

    return {
        selectors,
        options: context.options ?? {},
    };
}

type PindianContext = {
    from: GamePlayer;
    options: RequestOptionData;
};
function pindian(room: GameRoom, context: PindianContext) {
    const from = context.from;
    if (!from) return { selectors: {}, options: {} };
    if (!context.options) context.options = {};
    const selectors: { [key: string]: ChooseData } = {};
    //定义卡牌选择方法
    const card: ChooseCardData = { type: 'card' };
    card.step = 1;
    card.count = 1;
    card.selectable = from.getHandCards();
    card.filter = function (item, selected) {
        return true;
    };
    selectors.card = card;

    return {
        selectors,
        options: context.options ?? {},
    };
}

export const base_selectors = sgs.TriggerEffect({
    name: 'base_selectors',
    priorityType: PriorityType.None,
    getSelectors(room, context) {
        return {
            use_card: () => {
                return room.createUseCard(context as any);
            },
            play_card: () => {
                return playcard(room, context as any);
            },
            watch_hand: () => {
                const target = context.targets.at(0);
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count: 0,
                            selectable: context.cards,
                            selecte_type: 'rows',
                            data_rows: [
                                {
                                    title: 'handArea',
                                    cards: context.cards,
                                },
                            ],
                            windowOptions: {
                                title: {
                                    text: 'watch_hand_title',
                                    values: [
                                        {
                                            type: 'player',
                                            value: target?.playerId,
                                        },
                                    ],
                                },
                                timebar: 8,
                                buttons: ['confirm'],
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: '',
                        ms: 8,
                    },
                };
            },
            watch_general: () => {
                const target = context.targets.at(0);
                const pos = context.pos;
                const generals = room.getGenerals(context.generals);
                if (context.req.isSelf) {
                    const his_generals =
                        room.getData<Set<General>>('watch_generals');
                    if (!his_generals) {
                        const set = new Set();
                        generals.forEach((v) => set.add(v));
                        room.setData('watch_generals', set);
                    } else {
                        generals.forEach((v) => his_generals.add(v));
                        room.setData('watch_generals', his_generals);
                    }
                }
                return {
                    selectors: {
                        general: room.createChooseGeneral({
                            step: 1,
                            count: 0,
                            selecte_type: 'win',
                            selectable: room.getGenerals(context.generals),
                            windowOptions: {
                                title: {
                                    text: `watch_general_title${
                                        !!target ? 2 : 1
                                    }`,
                                    values: [
                                        {
                                            type: 'player',
                                            value: target?.playerId,
                                        },
                                        { type: 'string', value: pos },
                                    ],
                                },
                                timebar: 8,
                                buttons: ['confirm'],
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: '',
                        ms: 8,
                    },
                };
            },
            yesorno: () => {
                return {
                    selectors: {
                        option: room.createChooseOptions({
                            step: 1,
                            count: 1,
                            selectable: ['yes', 'no'],
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: context.prompt ?? '',
                        thinkPrompt: context.thinkPrompt ?? '',
                    },
                };
            },
            use_skill: () => {
                return room.createCac(context.options);
            },
            choose_pindian: () => {
                return pindian(room, context as any);
            },
            move_filed: () => {
                const pos = context.pos as string;
                const cards = context.cards;
                return {
                    selectors: {
                        target: room.createChoosePlayer({
                            step: 1,
                            count: 2,
                            filter(item, selected) {
                                if (selected.length === 0) return true;
                                const sel = selected[0];
                                let e_bool = false;
                                let j_bool = false;
                                if (pos.includes('e')) {
                                    const selfequips = sel.getEquipCards();
                                    const itemequips = item.getEquipCards();
                                    if (
                                        cards &&
                                        cards.length &&
                                        !selfequips.some((v) =>
                                            cards.includes(v)
                                        ) &&
                                        !itemequips.some((v) =>
                                            cards.includes(v)
                                        )
                                    ) {
                                        e_bool = false;
                                    } else {
                                        if (
                                            selfequips.length === 0 &&
                                            itemequips.length > 0
                                        ) {
                                            e_bool = true;
                                        }
                                        if (
                                            selfequips.length > 0 &&
                                            itemequips.length === 0
                                        ) {
                                            e_bool = true;
                                        }
                                        if (!e_bool) {
                                            e_bool =
                                                itemequips.some((v1) =>
                                                    selfequips.every(
                                                        (v2) =>
                                                            v1.subtype !==
                                                            v2.subtype
                                                    )
                                                ) ||
                                                selfequips.some((v1) =>
                                                    itemequips.every(
                                                        (v2) =>
                                                            v1.subtype !==
                                                            v2.subtype
                                                    )
                                                );
                                        }
                                    }
                                }
                                if (pos.includes('j')) {
                                    const selfejudges = sel.judgeCards;
                                    const itemjudges = item.judgeCards;
                                    if (
                                        cards &&
                                        cards.length &&
                                        !selfejudges.some((v) =>
                                            v.subcards.find((s) =>
                                                cards.includes(s)
                                            )
                                        ) &&
                                        !itemjudges.some((v) =>
                                            v.subcards.find((s) =>
                                                cards.includes(s)
                                            )
                                        )
                                    ) {
                                        j_bool = false;
                                    } else {
                                        if (
                                            selfejudges.length === 0 &&
                                            itemjudges.length > 0
                                        ) {
                                            j_bool = true;
                                        }
                                        if (
                                            selfejudges.length > 0 &&
                                            itemjudges.length === 0
                                        ) {
                                            j_bool = true;
                                        }
                                        if (!j_bool) {
                                            j_bool =
                                                itemjudges.some((v1) =>
                                                    selfejudges.every(
                                                        (v2) =>
                                                            v1.name !== v2.name
                                                    )
                                                ) ||
                                                selfejudges.some((v1) =>
                                                    itemjudges.every(
                                                        (v2) =>
                                                            v1.name !== v2.name
                                                    )
                                                );
                                        }
                                    }
                                }
                                return e_bool || j_bool;
                            },
                        }),
                    },
                    options: context.options,
                };
            },
            move_filed_card: () => {
                const targets = context.targets;
                const pos = context.pos as string;
                const cards = context.cards;
                const selectable: GameCard[] = [];
                const datas: {
                    title: CustomString;
                    items: {
                        title: CustomString;
                        card: GameCard;
                    }[];
                }[] = [];
                datas.push({
                    title: targets.at(0)?.gameName,
                    items: [],
                });
                datas.push({
                    title: targets.at(1)?.gameName,
                    items: [],
                });
                if (pos.includes('e')) {
                    const equips1 = targets[0]
                        ?.getEquipCards()
                        ?.filter(
                            (v) =>
                                !targets[1]
                                    ?.getEquipCards()
                                    ?.find((v2) => v2.subtype === v.subtype)
                        );
                    const equips2 = targets[1]
                        ?.getEquipCards()
                        ?.filter(
                            (v) =>
                                !targets[0]
                                    ?.getEquipCards()
                                    ?.find((v2) => v2.subtype === v.subtype)
                        );
                    selectable.push(...equips1, ...equips2);
                    //武器
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '武器',
                            card: targets
                                .at(i)
                                ?.equipCards.find(
                                    (c) => c.subtype === CardSubType.Weapon
                                ),
                        });
                    });
                    //防具
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '防具',
                            card: targets
                                .at(i)
                                ?.equipCards.find(
                                    (c) => c.subtype === CardSubType.Armor
                                ),
                        });
                    });
                    //sp
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '特殊坐骑',
                            card: targets
                                .at(i)
                                ?.equipCards.find(
                                    (c) =>
                                        c.subtype === CardSubType.SpecialMount
                                ),
                        });
                    });
                    //+1
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '防御坐骑',
                            card: targets
                                .at(i)
                                ?.equipCards.find(
                                    (c) =>
                                        c.subtype === CardSubType.DefensiveMount
                                ),
                        });
                    });
                    //-1
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '进攻坐骑',
                            card: targets
                                .at(i)
                                ?.equipCards.find(
                                    (c) =>
                                        c.subtype === CardSubType.OffensiveMount
                                ),
                        });
                    });
                    //宝物
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '宝物',
                            card: targets
                                .at(i)
                                ?.equipCards.find(
                                    (c) => c.subtype === CardSubType.Treasure
                                ),
                        });
                    });
                }
                if (pos.includes('j')) {
                    const judges1 = targets[0]?.judgeCards?.filter(
                        (v) =>
                            !targets[1]?.judgeCards?.find(
                                (v2) => v2.name === v.name
                            )
                    );
                    const judges2 = targets[1]?.judgeCards?.filter(
                        (v) =>
                            !targets[0]?.judgeCards?.find(
                                (v2) => v2.name === v.name
                            )
                    );
                    judges1.forEach((v) => {
                        selectable.push(...v.subcards);
                    });
                    judges2.forEach((v) => {
                        selectable.push(...v.subcards);
                    });
                    //乐不思蜀
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '乐不思蜀',
                            card: targets
                                .at(i)
                                ?.judgeCards.find((c) => c.name === 'lebusishu')
                                ?.subcards[0],
                        });
                    });
                    //兵粮寸断
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '兵粮寸断',
                            card: targets
                                .at(i)
                                ?.judgeCards.find(
                                    (c) => c.name === 'bingliangcunduan'
                                )?.subcards[0],
                        });
                    });
                    //闪电
                    datas.forEach((v, i) => {
                        v.items.push({
                            title: '闪电',
                            card: targets
                                .at(i)
                                ?.judgeCards.find((c) => c.name === 'shandian')
                                ?.subcards[0],
                        });
                    });
                }
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count: 1,
                            selectable,
                            filter(item, selected) {
                                if (cards && cards.length) {
                                    return cards.includes(item);
                                } else {
                                    return true;
                                }
                            },
                            selecte_type: 'items',
                            data_items: datas,
                            windowOptions: {
                                title: context.options?.prompt,
                                timebar: room.responseTime,
                                prompt: '选择一张牌移动到另一名角色对应的位置',
                                buttons: ['confirm'],
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: context.options?.prompt,
                        thinkPrompt: context.options?.thinkPrompt,
                    },
                };
            },
            sort_cards: () => {
                const cards = context.cards;
                const areas = context.areas as {
                    title: string;
                    max: number;
                    condition: number;
                }[];
                const datas: {
                    title: CustomString;
                    items: {
                        title: CustomString;
                        card: GameCard;
                    }[];
                }[] = [];
                const _cards = cards.slice();
                areas.forEach((v) => {
                    const d = {
                        title: v.title,
                        items: [],
                        condition: v.condition,
                    };
                    for (let i = 0; i < v.max; i++) {
                        d.items.push({ title: v.title, card: _cards.shift() });
                    }
                    datas.push(d);
                });
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count: 0,
                            selectable: cards,
                            selecte_type: 'drags',
                            data_items: datas,
                            windowOptions: {
                                title: context.options?.prompt,
                                timebar: room.responseTime,
                                prompt: '请拖动卡牌调整顺序',
                                buttons: ['confirm'],
                            },
                        }),
                    },
                    options: context.options,
                };
            },
            choose_command: () => {
                const commands = context.commands;
                return {
                    selectors: {
                        command: room.createChooseCommand({
                            step: 1,
                            count: 1,
                            selectable: commands,
                        }),
                    },
                    options: context.options,
                };
            },
            choose_command_yon: () => {
                const command = context.command;
                return {
                    selectors: {
                        option: room.createChooseOptions({
                            step: 1,
                            count: 1,
                            selectable: ['yes', 'no'],
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: `@junling${command}`,
                        thinkPrompt: '@@junling',
                    },
                };
            },
            choose_command_1: () => {
                return {
                    selectors: {
                        player: room.createChoosePlayer({
                            step: 1,
                            count: 1,
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `@junling1.res`,
                        thinkPrompt: '@@junling',
                    },
                };
            },
            choose_command_2: () => {
                const from = context.from;
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count: Math.min(2, from.getSelfCards().length),
                            selectable: from.getSelfCards(),
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `@junling2.res`,
                        thinkPrompt: '@@junling',
                    },
                };
            },
            choose_command_6: () => {
                const from = context.from;
                const hands = from.getHandCards();
                const equips = from.getEquipCards();
                let count = 0;
                if (hands.length > 0) count++;
                if (equips.length > 0) count++;
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count,
                            selectable: from.getSelfCards(),
                            filter(item, selected) {
                                if (selected.length === 0) return true;
                                if (selected.length === 1) {
                                    if (hands.includes(selected[0]))
                                        return equips.includes(item);
                                    if (equips.includes(selected[0]))
                                        return hands.includes(item);
                                }
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `@junling6.res`,
                        thinkPrompt: '@@junling',
                    },
                };
            },
            remove_handle: () => {
                const count = context.count;
                const cards = room.reserveArea.cards.filter(
                    (v) => v.put === CardPut.Up
                );
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count,
                            selecte_type: 'rows',
                            selectable: cards,
                            data_rows: [
                                {
                                    title: '明区',
                                    cards,
                                },
                            ],
                            windowOptions: {
                                title: '后备区',
                                timebar: room.responseTime,
                                prompt: `请将${count}张后备区中明区的牌置入弃牌堆`,
                                buttons: ['confirm'],
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: ``,
                        thinkPrompt: '后备区',
                    },
                };
            },

            choose_command_80: () => {
                return {
                    selectors: {
                        player: room.createChoosePlayer({
                            step: 1,
                            count: 1,
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `@junling80.res`,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_85: () => {
                const from = context.from;
                const count = from.chained ? 2 : 1;
                return {
                    selectors: {
                        card: room.createDropCards(from, {
                            step: 1,
                            count: count,
                            selectable: from.getSelfCards(),
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `妙计6：请弃置${count}张牌`,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_86: () => {
                const from = context.from;
                const hands = from.getHandCards();
                const equips = from.getEquipCards();
                let count = 0;
                if (hands.length > 0) count++;
                if (equips.length > 0) count++;
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count,
                            selectable: from.getSelfCards(),
                            filter(item, selected) {
                                if (selected.length === 0) return true;
                                if (selected.length === 1) {
                                    if (hands.includes(selected[0]))
                                        return equips.includes(item);
                                    if (equips.includes(selected[0]))
                                        return hands.includes(item);
                                }
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `@junling86.res`,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_87: () => {
                const from = context.from;
                return {
                    selectors: {
                        card: room.createDropCards(from, {
                            step: 1,
                            count: [1, 2],
                            selectable: from.getSelfCards(),
                            canConfirm(selected) {
                                return (
                                    !!selected.find(
                                        (v) => v.type === CardType.Scroll
                                    ) || selected.length === 2
                                );
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `@junling87.res`,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_89: () => {
                const from = context.from;
                const to = context.targets.at(0);
                return {
                    selectors: {
                        cards: room.createDropCards(from, {
                            step: 1,
                            count: 1,
                            selecte_type: 'rows',
                            selectable: to.getHandCards(),
                            data_rows: to.getCardsToArea('h'),
                            windowOptions: {
                                title: '妙计10',
                                timebar: room.responseTime,
                                prompt: '妙计10：请弃置1张牌',
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_90: () => {
                const from = context.from;
                return {
                    selectors: {
                        card: room.createChooseCard({
                            step: 1,
                            count: 3,
                            selectable: from.getHandCards(),
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `妙计11：请重铸三张牌`,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_90_1: () => {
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
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `妙计11：请弃置一张手牌`,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
            choose_command_91: () => {
                const from = context.from;
                const to = context.targets.at(0);
                return {
                    selectors: {
                        cards: room.createDropCards(from, {
                            step: 1,
                            count: 1,
                            selecte_type: 'rows',
                            selectable: to.getSelfCards(),
                            data_rows: to.getCardsToArea('he'),
                            windowOptions: {
                                title: '妙计12',
                                timebar: room.responseTime,
                                prompt: '妙计12：请选择1张牌弃置',
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        thinkPrompt: '@@miaoji',
                    },
                };
            },
        };
    },
    can_trigger(room, player, data) {
        return false;
    },
});

sgs.loadTranslation({
    ['@playphase']: '出牌阶段，请选择一张牌',
    ['@@playphase']: '出牌阶段',

    ['watch_hand_title']: '观看{0}的手牌',
    ['@watch_hand']: '',
    ['@@watch_hand']: '观看手牌',

    ['watch_general_title1']: '观看武将牌',
    ['watch_general_title2']: '观看{0}的{1}',
    ['@watch_general']: '',
    ['@@watch_general']: '观看武将牌',
});
