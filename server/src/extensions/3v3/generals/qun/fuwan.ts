import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const fuwan = sgs.General({
    name: '3v3.fuwan',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const moukui = sgs.Skill({
    name: '3v3.fuwan.moukui',
});

moukui.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.card &&
                data.card.name === 'sha'
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const options = ['moukui.draw', 'moukui.drop', 'beishui'];
                    if (
                        from
                            .getHandCards()
                            .filter((v) => from.canDropCard(v, 'fuwan.moukui'))
                            .length === 0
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
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `谋溃：你可以选择一项`,
                            thinkPrompt: `谋溃`,
                        },
                    };
                },
                choose: () => {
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
                                    title: '谋溃',
                                    timebar: room.responseTime,
                                    prompt: '谋溃，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '谋溃',
                        },
                    };
                },
            };
        },
        async effect(room, data: UseCardEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('beishui') || result.includes('moukui.draw')) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('beishui') || result.includes('moukui.drop')) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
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
            if (result.includes('beishui')) {
                const effect = await room.addEffect('moukui.delay', from);
                effect.setData('target', target);
                effect.setData('data', data);
            }
        },
    })
);

export const moukui_delay = sgs.TriggerEffect({
    name: 'moukui.delay',
    trigger: EventTriggers.UseCardEnd1,
    context(room, player, data) {
        return {
            targets: [this.getData('target')],
        };
    },
    getSelectors(room, context) {
        return {
            choose: () => {
                const from = context.from;
                const target = context.targets.at(0);
                return {
                    selectors: {
                        cards: room.createDropCards(target, {
                            step: 1,
                            count: 1,
                            selecte_type: 'rows',
                            selectable: from.getSelfCards(),
                            data_rows: from.getCardsToArea('he'),
                            windowOptions: {
                                title: '谋溃',
                                timebar: room.responseTime,
                                prompt: '谋溃，请选择一张牌',
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: '',
                        thinkPrompt: '谋溃',
                    },
                };
            },
        };
    },
    can_trigger(room, player, data: UseCardEvent) {
        if (this.isOwner(player) && this.getData('data') === data) {
            const target = this.getData('target') as GamePlayer;
            return room.hasHistorys(
                sgs.DataType.DyingEvent,
                (v) => {
                    if (v.player === target) {
                        const damage = v.getDamage();
                        return (
                            damage &&
                            damage.from === player &&
                            damage.to === target &&
                            damage.channel === data.card
                        );
                    }
                },
                data
            );
        }
    },
    async cost(room, data, context) {
        const {
            targets: [target],
        } = context;
        const req = await room.doRequest({
            player: target,
            get_selectors: {
                selectorId: this.getSelectorName('choose'),
                context,
            },
        });
        const cards = room.getResultCards(req);
        await this.removeSelf();
        return await room.dropCards({
            player: target,
            cards,
            source: data,
            reason: this.name,
        });
    },
    lifecycle: [
        {
            trigger: EventTriggers.UseCardEnd3,
            async on_exec(room, data) {
                if (this.getData('data') === data) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

fuwan.addSkill(moukui);
