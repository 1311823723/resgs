import { GameCard } from '../../../../core/card/card';
import { CardColor, CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import {
    WindowItemDatas,
    MoveCardReason,
} from '../../../../core/room/room.types';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const jiangwei = sgs.General({
    name: 'ex.jiangwei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const tiaoxin = sgs.Skill({
    name: 'ex.jiangwei.tiaoxin',
});

tiaoxin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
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
                            prompt: `挑衅：你可以选择一名角色，令其选择是否对你使用【杀】`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                target_limit: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                filter(item, selected) {
                                    return selected.length === 0
                                        ? item === from
                                        : true;
                                },
                            }),
                        },
                    };
                },
                choose_card: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '挑衅',
                                    timebar: room.responseTime,
                                    prompt: '挑衅：请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const use = await room.needUseCard({
                from: target,
                cards: [{ name: 'sha' }],
                targetSelector: {
                    selectorId: this.getSelectorName('target_limit'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    prompt: `@tiaoxin`,
                    thinkPrompt: this.name,
                },
                source: data,
                reason: this.name,
            });
            if (!use) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_card'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const zhiji = sgs.Skill({
    name: 'ex.jiangwei.zhiji',
});

zhiji.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Awake],
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        awakeCondition(room, player, data) {
            return !player.hasHandCards();
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const options = ['awake.draw', 'awake.recover'];
                    const draw = room.createEventData(
                        sgs.DataType.DrawCardsData,
                        {
                            player: from,
                            count: 2,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!draw.check()) options[0] = '!' + options[0];
                    const recover = room.createEventData(
                        sgs.DataType.RecoverHpEvent,
                        {
                            player: from,
                            number: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!recover.check()) options[1] = '!' + options[1];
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
                            prompt: `志继，请选择一项`,
                            thinkPrompt: `志继`,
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
            const result = room.getResult(req, 'option').result as string[];
            if (result.includes('awake.draw')) {
                return await room.drawCards({
                    player: from,
                    count: 2,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('awake.recover')) {
                return await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.changeMaxHp({
                player: from,
                number: -1,
                source: data,
                reason: this.name,
            });
            await room.addSkill('ex.jiangwei.guanxing', from, {
                source: this.name,
                showui: 'default',
            });
        },
    })
);

export const guanxing = sgs.Skill({
    name: 'ex.jiangwei.guanxing',
});

guanxing.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: [
            EventTriggers.ReadyPhaseStarted,
            EventTriggers.EndPhaseStarted,
        ],
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                if (
                    data.trigger === EventTriggers.EndPhaseStarted &&
                    !this.skill?.getData('end_trigger')
                ) {
                    return false;
                }
                const guanxing = room.skills.find(
                    (v) =>
                        v !== this.skill &&
                        v.name.includes('guanxing') &&
                        v.sourceGeneral === this.player.head &&
                        v.isOpen()
                );
                return !guanxing;
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = room.aliveCount < 4 ? 3 : 5;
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
            return cards;
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = context.cost as GameCard[];
            const datas: WindowItemDatas = { type: 'items', datas: [] };
            datas.datas.push({ title: 'cards_top', items: [] });
            datas.datas.push({ title: 'cards_bottom', items: [] });
            cards.forEach((v) => {
                datas.datas[0].items.push({
                    title: 'cards_top',
                    card: v.id,
                });
                datas.datas[1].items.push({
                    title: 'cards_bottom',
                    card: undefined,
                });
            });
            const req = await room.sortCards(
                from,
                cards,
                [
                    {
                        title: 'cards_top',
                        max: cards.length,
                    },
                    {
                        title: 'cards_bottom',
                        max: cards.length,
                    },
                ],
                {
                    canCancle: false,
                    showMainButtons: false,
                    prompt: this.name,
                    thinkPrompt: this.name,
                }
            );
            const result = req.result.sort_result;
            this.skill?.setData(
                'end_trigger',
                result[1].items.length === cards.length
            );
            await room.moveCards({
                move_datas: [
                    {
                        cards: [...result[0].items, ...result[1].items],
                        toArea: room.drawArea,
                        reason: MoveCardReason.PutTo,
                        animation: false,
                        puttype: CardPut.Down,
                    },
                ],
                source: data,
                reason: this.name,
            });
            room.drawArea.remove(result[0].items);
            room.drawArea.add(result[0].items.reverse(), 'top');
        },
        lifecycle: [
            {
                trigger: EventTriggers.EndPhaseEnd,
                async on_exec(room, data) {
                    this.skill?.setData('end_trigger', false);
                },
            },
        ],
    })
);

jiangwei.addSkill(tiaoxin);
jiangwei.addSkill(zhiji);
jiangwei.addSkill(guanxing, true);

sgs.loadTranslation({
    ['@tiaoxin']: '挑衅：你需要使用一张【杀】，否则被弃置一张牌',
});
