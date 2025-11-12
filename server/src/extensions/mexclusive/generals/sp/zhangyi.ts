import {
    CardAttr,
    CardColor,
    CardNumber,
    CardSuit,
    CardType,
    VirtualCardData,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { Gender } from '../../../../core/general/general.type';

export const zhangyi = sgs.General({
    name: 'zhangyi',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const zhiyi = sgs.Skill({
    name: 'zhangyi.zhiyi',
});

zhiyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data) {
            if (this.isOwner(player)) {
                return room.hasHistorys(
                    sgs.DataType.UseCardEvent,
                    (v) => v.from === player && v.card?.type === CardType.Basic,
                    room.currentTurn
                )
                    ? true
                    : room.hasHistorys(
                          sgs.DataType.PlayCardEvent,
                          (v) =>
                              v.from === player &&
                              v.card?.type === CardType.Basic,
                          room.currentTurn
                      )
                    ? true
                    : room.hasHistorys(
                          sgs.DataType.UseCardToCardEvent,
                          (v) =>
                              v.from === player &&
                              v.card?.type === CardType.Basic,
                          room.currentTurn
                      );
            }
        },
        getSelectors(room, context) {
            return {
                viewuse: () => {
                    const from = context.from;
                    const canuses = (context.canuses ??
                        []) as VirtualCardData[];
                    canuses.forEach((v) => {
                        v.subcards.length = 0;
                        v.color = CardColor.None;
                        v.suit = CardSuit.None;
                        v.number = CardNumber.None;
                        v.custom.method = 1;
                        v.custom.canuse = from.canUseCard(
                            v,
                            undefined,
                            this.name,
                            { excluesToCard: true, excluesCardTimesLimit: true }
                        );
                    });
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: canuses,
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
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `执义，你可以视为使用一张本回合使用或打出过的基本牌，或者点击取消摸一张牌`,
                            thinkPrompt: '执义',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards: VirtualCardData[] = [];
            room.getPeriodHistory(room.currentTurn).forEach((v) => {
                const _data = v.data;
                if (
                    (_data.is(sgs.DataType.UseCardEvent) ||
                        _data.is(sgs.DataType.PlayCardEvent) ||
                        _data.is(sgs.DataType.UseCardToCardEvent)) &&
                    _data.from === from &&
                    _data.card &&
                    _data.card.type === CardType.Basic
                ) {
                    cards.push(_data.card.vdata);
                }
            });
            if (cards.length) {
                context.canuses = cards;
                const use = await room.preUseCard({
                    from,
                    can_use_cards: [
                        ...new Set(
                            cards.map((v) => {
                                return {
                                    name: v.name,
                                };
                            })
                        ),
                    ],
                    cardSelector: {
                        selectorId: this.getSelectorName('viewuse'),
                        context,
                    },
                    reqOptions: {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `@zhiyi`,
                        thinkPrompt: this.name,
                    },
                    source: data,
                    reason: this.name,
                });
                if (!use) {
                    await room.drawCards({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
            }
            return true;
        },
    })
);

zhangyi.addSkill(zhiyi);

sgs.loadTranslation({
    ['@zhiyi']:
        '执义，你可以视为使用一张本回合使用或打出过的基本牌，或者点击取消摸一张牌',
});
