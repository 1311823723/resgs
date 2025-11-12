import { CardColor } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const sunce = sgs.General({
    name: 'spsunce',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const liantao = sgs.Skill({
    name: 'spsunce.liantao',
});

liantao.addEffect(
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
                            prompt: `连讨：你可以一名角色令他声明一个颜色。然后你将此颜色的手牌依次当【决斗】对其使用`,
                            thinkPrompt: '连讨',
                        },
                    };
                },
                choose: () => {
                    const options = ['color1', 'color2'];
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
                            prompt: `连讨：请声明一个颜色`,
                            thinkPrompt: `连讨`,
                        },
                    };
                },
                choose2: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const color = context.color;
                    return {
                        selectors: {
                            option: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                                filter(item, selected) {
                                    return (
                                        item.color === color &&
                                        from.canUseCard(
                                            room.createVirtualCard(
                                                'juedou',
                                                [item],
                                                undefined,
                                                true,
                                                false
                                            ),
                                            [target],
                                            'spsunce.liantao'
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `连讨：请选择一张牌当【决斗】对${target.gameName}使用`,
                            thinkPrompt: `连讨`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = room.getResult(req, 'option').result as string[];
            if (result.includes('color1')) {
                return CardColor.Red;
            }
            if (result.includes('color2')) {
                return CardColor.Black;
            }
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const color = context.cost as CardColor;
            await room.showCards({
                player: from,
                cards: from.getHandCards(),
                source: data,
                reason: this.name,
            });
            let damage = 0;
            let dying = false;
            while (
                !dying &&
                from
                    .getHandCards()
                    .find(
                        (v) =>
                            v.color === color &&
                            from.canUseCard(
                                room.createVirtualCard(
                                    'juedou',
                                    [v],
                                    undefined,
                                    true,
                                    false
                                ),
                                [target],
                                this.name
                            )
                    )
            ) {
                context.color = color;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose2'),
                        context,
                    },
                });
                const card = room.getResultCards(req).at(0);
                if (!card) break;
                const juedou = room.createVirtualCard(
                    'juedou',
                    [card],
                    undefined,
                    true,
                    false
                );
                juedou.transform = this;
                const use = await room.usecard({
                    from,
                    targets: [target],
                    card: juedou,
                    source: data,
                    reason: this.name,
                });
                if (!use) break;
                room.getHistorys(
                    sgs.DataType.DamageEvent,
                    (v) => v.channel === use.card && v.from === from,
                    use
                ).forEach((v) => {
                    damage += v.number;
                });
                dying = room.hasHistorys(
                    sgs.DataType.DyingEvent,
                    (v) => v.player === from || v.player === target,
                    use
                );
            }
            if (damage === 0) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                await room.addEffect('liantao.delay', from);
            } else {
                await room.drawCards({
                    player: from,
                    count: damage,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const liantao_delay = sgs.StateEffect({
    name: 'liantao.delay',
    mark: ['mark.liantao'],
    [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
        if (this.isOwner(from) && card.name === 'sha') {
            return true;
        }
    },
    [StateEffectType.MaxHand_Correct](from) {
        if (this.isOwner(from)) {
            return 1;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

sunce.addSkill(liantao);

sgs.loadTranslation({
    ['mark.liantao']: '连讨',
});
