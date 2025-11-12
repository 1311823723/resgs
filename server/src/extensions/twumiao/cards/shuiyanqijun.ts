import { CardType, CardSubType } from '../../../core/card/card.types';
import { DamageType } from '../../../core/event/event.types';
import { EventTriggers } from '../../../core/event/triggers';
import { UseCardEvent } from '../../../core/event/types/event.use';
import { TriggerEffect } from '../../../core/skill/effect';

export const shuiyanqijun_sp_choose = sgs.TriggerEffect({
    name: 'shuiyanqijun_sp_choose',
    getSelectors(room, context) {
        return {
            choose: () => {
                const from = context.from;
                return {
                    selectors: {
                        card: room.createDropCards(from, {
                            step: 1,
                            count: 1,
                            selectable: from.getSelfCards(),
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `水淹七军：请弃置一张牌`,
                        thinkPrompt: `水淹七军`,
                    },
                };
            },
        };
    },
});

export const shuiyanqijun_sp = sgs.CardUse({
    name: 'shuiyanqijun_sp',
    method: 1,
    trigger: EventTriggers.PlayPhaseProceeding,
    effects: [shuiyanqijun_sp_choose.name],
    target(room, from, card) {
        return room.createChoosePlayer({
            count: [1, 2],
            filter(item, selected) {
                return true;
            },
        });
    },
    async onuse(room, data: UseCardEvent) {
        data.baseDamage = 1;
        data.canSort = false;
    },
    async effect(room, target, data: UseCardEvent) {
        const { from, current } = data;
        await room.damage({
            from,
            to: current.target,
            damageType: DamageType.Thunder,
            channel: data.card,
            source: data,
            reason: this.name,
        });
        if (data.targetList.findIndex((v) => v.index === current.index) !== 1) {
            await room.drawCards({
                player: current.target,
                source: data,
                reason: this.name,
            });
        } else {
            if (
                current.target.hasCanDropCards(
                    'he',
                    current.target,
                    1,
                    this.name
                )
            ) {
                const s = room.getData<TriggerEffect>('shuiyanqijun_sp_choose');
                const req = await room.doRequest({
                    player: current.target,
                    get_selectors: {
                        selectorId: s.getSelectorName('choose'),
                        context: { effect: s, from: current.target },
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: current.target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        }
    },
});

sgs.setCardData('shuiyanqijun_sp', {
    type: CardType.Scroll,
    subtype: CardSubType.InstantScroll,
    length: 4,
    rhyme: 'un',
    damage: true,
    url: 'shuiyanqijun',
    audio: 'shuiyanqijun',
});
