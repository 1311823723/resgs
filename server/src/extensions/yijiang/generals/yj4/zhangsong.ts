import { GameCard } from '../../../../core/card/card';
import { EventTriggers } from '../../../../core/event/triggers';
import { ShowCardsData } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';

export const zhangsong = sgs.General({
    name: 'zhangsong',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const qiangzhi = sgs.Skill({
    name: 'zhangsong.qiangzhi',
});

qiangzhi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `强识：你可以选择一名其他角色，展示他的一张手牌，本回合你使用相同类型的牌时摸一张牌`,
                            thinkPrompt: `强识`,
                        },
                    };
                },
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('h'),
                                windowOptions: {
                                    title: '强识',
                                    timebar: room.responseTime,
                                    prompt: '强识，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '强识',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.showCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cost = context.cost as ShowCardsData;
            const card = cost.cards.at(0);
            if (card) {
                const effect = await room.addEffect('qiangzhi.delay', from);
                effect.setData('card', card);
            }
        },
    })
);

export const qiangzhi_delay = sgs.TriggerEffect({
    name: 'qiangzhi.delay',
    trigger: EventTriggers.CardBeUse,
    can_trigger(room, player, data: UseEvent) {
        if (this.isOwner(player) && data.from === player && data.card) {
            const card = this.getData('card') as GameCard;
            return card && card.type === data.card.type;
        }
    },
    async choose(room, data, context) {
        const { from } = context;
        return await room.chooseYesOrNo(from, {
            prompt: '@qiangzhi',
            thinkPrompt: '@@qiangzhi',
        });
    },
    async cost(room, data, context) {
        const { from } = context;
        return await room.drawCards({
            player: from,
            source: data,
            reason: this.name,
        });
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
        {
            trigger: EventTriggers.onObtain,
            async on_exec(room, data) {
                const card = this.getData('card') as GameCard;
                if (this.player && card) {
                    this.player.setMark('mark.qiangzhi', `type` + card.type, {
                        visible: true,
                        source: this.name,
                    });
                }
            },
        },
        {
            trigger: EventTriggers.onLose,
            async on_exec(room, data) {
                if (this.player) {
                    this.player.removeMark('mark.qiangzhi');
                }
            },
        },
    ],
});

export const xiantu = sgs.Skill({
    name: 'zhangsong.xiantu',
});

xiantu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.executor !== player;
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 2,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `献图：你可以选择摸两张牌并将两张牌交给${target.gameName}`,
                            thinkPrompt: `献图`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            await room.giveCards({
                from,
                to: target,
                cards,
                source: data,
                reason: this.name,
            });
            await room.addEffect('xiantu.delay', from);
        },
    })
);

export const xiantu_delay = sgs.TriggerEffect({
    name: 'xiantu.delay',
    trigger: EventTriggers.PlayPhaseEnd,
    can_trigger(room, player, data: PhaseEvent) {
        return (
            this.isOwner(player) &&
            !room.hasHistorys(
                sgs.DataType.DieEvent,
                (v) => v.killer === data.executor,
                data
            )
        );
    },
    async cost(room, data, context) {
        const { from } = context;
        return await room.losehp({
            player: from,
            source: data,
            reason: this.name,
        });
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

zhangsong.addSkill(qiangzhi);
zhangsong.addSkill(xiantu);

sgs.loadTranslation({
    ['mark.qiangzhi']: '强识',
    ['@qiangzhi']: '强识：是否摸一张牌',
    ['@@qiangzhi']: '强识',
});
