import { GameCard } from '../../../../core/card/card';
import {
    CardColor,
    CardNumber,
    CardPut,
    CardSubType,
    CardSuit,
    CardType,
} from '../../../../core/card/card.types';
import { VirtualCard } from '../../../../core/card/vcard';
import { EventTriggers } from '../../../../core/event/triggers';
import {
    NeedPlayCardData,
    PrePlayCardData,
} from '../../../../core/event/types/event.play';
import {
    NeedUseCardData,
    PreUseCardData,
    UseEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';

export const yuji = sgs.General({
    name: 'yuji',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

const guhuo = sgs.Skill({
    name: 'yuji.guhuo',
});

guhuo.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedUseCard2,
        can_trigger(room, player, data: NeedUseCardData) {
            if (this.isOwner(player) && player.hasHandCards()) {
                const canuses = [
                    ...room.cardNamesToType.get(CardType.Basic),
                    ...room.cardNamesToSubType.get(CardSubType.InstantScroll),
                ].filter((v) => data.has(v));
                return canuses.length > 0;
            }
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
                    const canuses = context.canuses as {
                        name: string;
                        method?: number;
                    }[];
                    let vcards: VirtualCard[] = [];
                    [
                        ...room.cardNamesToType.get(CardType.Basic),
                        ...room.cardNamesToSubType.get(
                            CardSubType.InstantScroll
                        ),
                    ].forEach((v) => {
                        if (canuses.find((c) => c.name === v)) {
                            vcards.push(
                                room.createVirtualCard(
                                    v,
                                    [],
                                    undefined,
                                    true,
                                    false
                                )
                            );
                        }
                    });
                    vcards.forEach((v, i) => {
                        v.custom.method = 1;
                        v.custom.canuse = from.canUseCard(
                            v,
                            undefined,
                            this.name
                        );
                    });
                    return {
                        selectors: {
                            vcard: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vcards.map((v) => v.vdata),
                                filter(item, selected) {
                                    return item.custom.canuse;
                                },
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                        this._use_or_play_vcard.clearSubCard();
                                        this._use_or_play_vcard.addSubCard(
                                            this.selectors.card
                                                .result as GameCard[]
                                        );
                                        this._use_or_play_vcard.set();
                                        this._use_or_play_vcard.sourceData.suit =
                                            CardSuit.None;
                                        this._use_or_play_vcard.sourceData.color =
                                            CardColor.None;
                                        this._use_or_play_vcard.sourceData.number =
                                            CardNumber.None;
                                    }
                                },
                            }),
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `蛊惑，你可以将一张手牌当任意基本牌或普通锦囊牌使用，其他角色依次选择是否质疑你`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data: PreUseCardData, context) {
            const { from } = context;
            //将所有实体牌扣置入处理区
            await this.room.moveCards({
                move_datas: [
                    {
                        cards: data.card.subcards,
                        toArea: this.room.processingArea,
                        reason: MoveCardReason.Use,
                        animation: true,
                        puttype: CardPut.Down,
                        viewas: data.card.vdata,
                        label: this.name,
                    },
                ],
                source: data,
                reason: 'use',
            });
            const responses = room.sortResponse(
                room.playerAlives.filter((v) => v !== from)
            );
            for (const player of responses) {
                if (player.hp > 0) {
                    await room.chooseYesOrNo(
                        player,
                        {
                            prompt: '@guhuo',
                            thinkPrompt: this.name,
                        },
                        async () => {
                            player.setMark('mark.guhuo.zhiyi', true, {
                                visible: true,
                                source: this.name,
                            });
                        }
                    );
                }
            }
            data.card.subcards.forEach((v) => v.turnTo(CardPut.Up));
            data.card.set();
            if (data.card.subcards.length === 1) {
                const card = data.card.subcards.at(0);
                const truely =
                    card.name === data.card.name &&
                    (card.name === 'sha'
                        ? data.card.attr.length
                            ? data.card.attr.every((v) => card.hasAttr(v))
                            : true
                        : true);
                const zhijis = room.sortResponse(
                    room.playerAlives.filter((v) =>
                        v.hasMark('mark.guhuo.zhiyi')
                    )
                );
                if (truely) {
                    for (const player of zhijis) {
                        await room.losehp({
                            player,
                            source: data,
                            reason: this.name,
                        });
                    }
                } else {
                    for (const player of zhijis) {
                        await room.drawCards({
                            player,
                            source: data,
                            reason: this.name,
                        });
                    }
                }
                room.players.forEach((v) => v.removeMark('mark.guhuo.zhiyi'));
                if (zhijis.length === 0) return;

                if (
                    zhijis.length > 0 &&
                    truely &&
                    card.suit === CardSuit.Heart
                ) {
                    return;
                }
            }
            data.cancel = true;
        },
    })
);

guhuo.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.NeedPlayCard2,
        can_trigger(room, player, data: NeedPlayCardData) {
            if (this.isOwner(player) && player.hasHandCards()) {
                const canuses = [
                    ...room.cardNamesToType.get(CardType.Basic),
                    ...room.cardNamesToSubType.get(CardSubType.InstantScroll),
                ].filter((v) => data.has(v));
                return canuses.length > 0;
            }
        },
        context(room, player, data: NeedPlayCardData) {
            return {
                canuses: data.cards,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const canuses = context.canuses as string[];
                    let vcards: VirtualCard[] = [];
                    [
                        ...room.cardNamesToType.get(CardType.Basic),
                        ...room.cardNamesToSubType.get(
                            CardSubType.InstantScroll
                        ),
                    ].forEach((v) => {
                        if (canuses.find((c) => c === v)) {
                            vcards.push(
                                room.createVirtualCard(
                                    v,
                                    [],
                                    undefined,
                                    true,
                                    false
                                )
                            );
                        }
                    });
                    vcards.forEach((v, i) => {
                        v.custom.method = 1;
                        v.custom.canuse = from.canUseCard(
                            v,
                            undefined,
                            this.name
                        );
                    });
                    return {
                        selectors: {
                            vcard: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vcards.map((v) => v.vdata),
                                filter(item, selected) {
                                    return item.custom.canuse;
                                },
                                onChange(type, item) {
                                    if (type === 'add') {
                                        this._use_or_play_vcard =
                                            room.createVirtualCardByData(
                                                item,
                                                false
                                            );
                                        this._use_or_play_vcard.clearSubCard();
                                        this._use_or_play_vcard.addSubCard(
                                            this.selectors.card
                                                .result as GameCard[]
                                        );
                                        this._use_or_play_vcard.set();
                                        this._use_or_play_vcard.sourceData.suit =
                                            CardSuit.None;
                                        this._use_or_play_vcard.sourceData.color =
                                            CardColor.None;
                                        this._use_or_play_vcard.sourceData.number =
                                            CardNumber.None;
                                    }
                                },
                            }),
                            card: room.createChooseCard({
                                step: 2,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `蛊惑，你可以将一张手牌当任意基本牌或普通锦囊牌打出，其他角色依次选择是否质疑你`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data: PrePlayCardData, context) {
            const { from } = context;
            //将所有实体牌扣置入处理区
            await this.room.moveCards({
                move_datas: [
                    {
                        cards: data.card.subcards,
                        toArea: this.room.processingArea,
                        reason: MoveCardReason.Use,
                        animation: true,
                        puttype: CardPut.Down,
                        viewas: data.card.vdata,
                        label: this.name,
                    },
                ],
                source: data,
                reason: 'use',
            });
            const responses = room.sortResponse(
                room.playerAlives.filter((v) => v !== from)
            );
            for (const player of responses) {
                if (player.hp > 0) {
                    await room.chooseYesOrNo(
                        player,
                        {
                            prompt: '@guhuo',
                            thinkPrompt: this.name,
                        },
                        async () => {
                            player.setMark('mark.guhuo.zhiyi', true, {
                                visible: true,
                                source: this.name,
                            });
                        }
                    );
                }
            }
            data.card.subcards.forEach((v) => v.turnTo(CardPut.Up));
            data.card.set();
            if (data.card.subcards.length === 1) {
                const card = data.card.subcards.at(0);
                const truely =
                    card.name === data.card.name &&
                    (card.name === 'sha'
                        ? data.card.attr.length
                            ? data.card.attr.every((v) => card.hasAttr(v))
                            : true
                        : true);
                const zhijis = room.sortResponse(
                    room.playerAlives.filter((v) =>
                        v.hasMark('mark.guhuo.zhiyi')
                    )
                );
                if (truely) {
                    for (const player of zhijis) {
                        await room.losehp({
                            player,
                            source: data,
                            reason: this.name,
                        });
                    }
                } else {
                    for (const player of zhijis) {
                        await room.drawCards({
                            player,
                            source: data,
                            reason: this.name,
                        });
                    }
                }
                for (const player of zhijis) {
                    player.removeMark('mark.guhuo.zhiyi');
                }
                if (zhijis.length === 0) return;

                if (
                    zhijis.length > 0 &&
                    truely &&
                    card.suit === CardSuit.Heart
                ) {
                    return;
                }
            }
            data.cancel = true;
        },
    })
);

yuji.addSkill(guhuo);

sgs.loadTranslation({
    ['@guhuo']: '是否质疑蛊惑',
    ['mark.guhuo.zhiyi']: '质疑',
});
