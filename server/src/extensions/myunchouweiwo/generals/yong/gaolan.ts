import { GameCard } from '../../../../core/card/card';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent, UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const gaolan = sgs.General({
    name: 'gaolan',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const jungong = sgs.Skill({
    name: 'gaolan.jungong',
});

jungong.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                maxTimes: -1,
                count:
                    room.getHistorys(
                        sgs.DataType.UseSkillEvent,
                        (v) => v.use_skill === this,
                        data
                    ).length + 1,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.count;
                    const options = [
                        {
                            text: 'jungong.lose',
                            values: [{ type: 'number', value: count }],
                        },
                        {
                            text: 'jungong.drop',
                            values: [{ type: 'number', value: count }],
                        },
                    ];
                    if (from.hp < count) {
                        options[0].text = '!' + options[0].text;
                    }
                    if (
                        from
                            .getSelfCards()
                            .filter((v) =>
                                from.canDropCard(v, 'gaolan.jungong')
                            ).length < count
                    ) {
                        options[1].text = '!' + options[1].text;
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options as any,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `峻攻：你可以选择一项，然后视为使用一张无距离限制的【杀】`,
                            thinkPrompt: `峻攻`,
                        },
                    };
                },
                choose_drop: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            card: room.createDropCards(
                                from,
                                {
                                    step: 1,
                                    count,
                                    selectable: from.getSelfCards(),
                                },
                                false
                            ),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `却敌：请弃置一张基本牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                target_limit: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardTimesLimit: true,
                                excluesCardDistanceLimit: true,
                            }),
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = (context.count ?? 0) as number;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('jungong.lose')) {
                return await room.losehp({
                    player: from,
                    number: count,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('jungong.drop')) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_drop'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                return await room.dropCards({
                    player: from,
                    cards,
                    source: data,
                    reason: this.name,
                });
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            let use: UseCardEvent;
            if (
                from.canUseCard({ name: 'sha' }, undefined, this.name, {
                    excluesCardDistanceLimit: true,
                    excluesCardTimesLimit: true,
                })
            ) {
                use = (await room.preUseCard({
                    from: from,
                    card: room.createVirtualCardByNone('sha'),
                    targetSelector: {
                        selectorId: this.getSelectorName('target_limit'),
                        context,
                    },
                    reqOptions: {
                        canCancle: false,
                    },
                    source: data,
                    reason: this.name,
                })) as UseCardEvent;
            }
            const is_damage =
                use &&
                room.hasHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.from === from && v.channel === use.card,
                    use
                );
            if (is_damage) {
                this.setInvalids(this.name, true);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseStart,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                },
            },
        ],
    })
);

export const dengli = sgs.Skill({
    name: 'gaolan.dengli',
});

dengli.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: [EventTriggers.AssignTargeted, EventTriggers.BecomeTargeted],
        can_trigger(room, player, data: UseCardEvent) {
            if (this.isOwner(player) && data.card && data.card.name === 'sha') {
                if (
                    data.trigger === EventTriggers.AssignTargeted &&
                    data.current?.target
                ) {
                    return (
                        data.from === player &&
                        player.hp === data.current.target.hp
                    );
                }
                if (data.trigger === EventTriggers.BecomeTargeted) {
                    return (
                        data.current?.target === player &&
                        player.hp === data.from.hp
                    );
                }
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

gaolan.addSkill(jungong);
gaolan.addSkill(dengli);

sgs.loadTranslation({
    ['jungong.lose']: '失去{0}点体力',
    ['jungong.drop']: '弃置{0}张牌',
});
