import { GameCard } from '../../../core/card/card';
import { CardType, CardSubType } from '../../../core/card/card.types';
import { CustomString } from '../../../core/custom/custom.type';
import { EventTriggers } from '../../../core/event/triggers';
import { UseCardEvent } from '../../../core/event/types/event.use';
import { TriggerEffect } from '../../../core/skill/effect';

export const guohechaiqiao_1v1_choose = sgs.TriggerEffect({
    name: 'guohechaiqiao_1v1_choose',
    getSelectors(room, context) {
        const from = context.from;
        return {
            choose_option: () => {
                const from = context.from;
                const target = context.targets.at(0);
                const options = ['handArea', 'equipArea'];
                if (
                    !target.hasCanDropCards('h', from, 1, 'guohechaiqiao_1v1')
                ) {
                    options[0] = '!' + options[0];
                }
                if (
                    !target.hasCanDropCards('e', from, 1, 'guohechaiqiao_1v1')
                ) {
                    options[1] = '!' + options[1];
                }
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
                        prompt: `过河拆桥：你要弃置${target.gameName}哪个区域的牌`,
                        thinkPrompt: `过河拆桥`,
                    },
                };
            },
            choose: () => {
                const target = context.targets.at(0);
                const count = context.count;
                const pos = context.pos ?? 'h';
                let selectable: GameCard[],
                    data_rows: {
                        title: CustomString;
                        cards: GameCard[];
                    }[];
                if (pos === 'h') {
                    selectable = target.getHandCards();
                    data_rows = target.getCardsToArea('h');
                }
                if (pos === 'e') {
                    selectable = target.getEquipCards();
                    data_rows = target.getCardsToArea('e');
                }
                return {
                    selectors: {
                        cards: room.createDropCards(from, {
                            step: 1,
                            count,
                            selecte_type: 'rows',
                            selectable,
                            data_rows,
                            windowOptions: {
                                title: '过河拆桥',
                                timebar: room.responseTime,
                                prompt: '过河拆桥，请选择一张牌',
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: '',
                        thinkPrompt: '过河拆桥',
                    },
                };
            },
        };
    },
});

export const guohechaiqiao_1v1 = sgs.CardUse({
    name: 'guohechaiqiao_1v1',
    method: 1,
    trigger: EventTriggers.PlayPhaseProceeding,
    effects: [guohechaiqiao_1v1_choose.name],
    target(room, from, card) {
        return room.createChoosePlayer({
            count: 1,
            filter(item, selected) {
                return from !== item && item.hasCardsInArea(true);
            },
        });
    },
    async effect(room, target, data: UseCardEvent) {
        const { from, current } = data;
        const count = data.data.choose_count ?? 1;
        const s = room.getData<TriggerEffect>('guohechaiqiao_1v1_choose');
        const area = await room.doRequest({
            player: from,
            get_selectors: {
                selectorId: s.getSelectorName('choose_option'),
                context: { from, targets: [current.target] },
            },
        });
        const result = room.getResult(area, 'option').result as string[];
        let pos = 'h';
        if (result.includes('handArea')) {
            sgs.DataType.WatchHandData.temp(
                from,
                current.target.getHandCards()
            );
            pos = 'h';
        }
        if (result.includes('equipArea')) {
            pos = 'e';
        }
        const req = await room.doRequest({
            player: from,
            get_selectors: {
                selectorId: s.getSelectorName('choose'),
                context: {
                    from,
                    targets: [current.target],
                    count,
                    pos,
                },
            },
        });
        sgs.DataType.WatchHandData.temp_end(
            from,
            current.target.getHandCards()
        );
        const cards = room.getResultCards(req);
        await room.dropCards({
            player: from,
            cards,
            source: data,
            reason: this.name,
        });
    },
});

sgs.setCardData('guohechaiqiao_1v1', {
    type: CardType.Scroll,
    subtype: CardSubType.InstantScroll,
    length: 4,
    rhyme: 'ao',
    url: 'guohechaiqiao',
    audio: 'guohechaiqiao',
});
