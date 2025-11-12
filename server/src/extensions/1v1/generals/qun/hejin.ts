import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const hejin = sgs.General({
    name: '1v1.hejin',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const mouzhu = sgs.Skill({
    name: '1v1.hejin.mouzhu',
});

mouzhu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                !!room.players.find((v) => v !== player && v.hasHandCards())
            );
        },
        context(room, player, data) {
            return {
                targets: [
                    room.players.find((v) => v !== player && v.hasHandCards()),
                ],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `谋诛：你可以令对手交给你一张手牌`,
                    });
                },
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: target.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `谋诛：请交给${from.gameName}一张手牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose_use: () => {
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: context.handles,
                            }),
                        },
                        options: {
                            canCancle: false,
                            prompt: '谋诛：请选择一项',
                            showMainButtons: false,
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
            const cards = room.getResultCards(req);
            return await room.giveCards({
                from: target,
                to: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (from.getHandCards().length > target.getHandCards().length) {
                const handles = ['mouzhu.usesha', 'mouzhu.usejuedou'];
                if (!target.canUseCard({ name: 'sha' }, [from], this.name)) {
                    handles[0] = '!' + handles[0];
                }
                if (!target.canUseCard({ name: 'juedou' }, [from], this.name)) {
                    handles[1] = '!' + handles[1];
                }
                if (!handles.every((v) => v.at(0) === '!')) {
                    context.handles = handles;
                }
                const req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_use'),
                        context: {
                            handles,
                        },
                    },
                });
                const result = room.getResult(req, 'option').result as string[];
                if (result.includes('mouzhu.usesha')) {
                    await room.preUseCard({
                        from: target,
                        card: room.createVirtualCardByNone('sha'),
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            canCancle: false,
                            thinkPrompt: this.name,
                        },
                    });
                }
                if (result.includes('mouzhu.usejuedou')) {
                    await room.preUseCard({
                        from: target,
                        card: room.createVirtualCardByNone('juedou'),
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            canCancle: false,
                            thinkPrompt: this.name,
                        },
                    });
                }
            }
        },
    })
);

export const yanhuo = sgs.Skill({
    name: '1v1.hejin.yanhuo',
});

yanhuo.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.Death,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.hasCardsInArea() &&
                !!room.players.find(
                    (v) =>
                        v !== player &&
                        v.hasCanDropCards('he', player, 1, this.name)
                )
            );
        },
        context(room, player, data) {
            return {
                targets: [
                    room.players.find((v) => v !== player && v.hasHandCards()),
                ],
            };
        },
        getSelectors(room, context) {
            return {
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
                                    title: '延祸',
                                    timebar: room.responseTime,
                                    prompt: `延祸：请选择一张牌`,
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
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
            const count = from.getSelfCards().length;
            for (let i = 0; i < count; i++) {
                if (target.hasCanDropCards('he', from, 1, this.name)) {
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
                } else {
                    break;
                }
            }
        },
    })
);

hejin.addSkill(mouzhu);
hejin.addSkill(yanhuo);

sgs.loadTranslation({
    ['mouzhu.usesha']: '使用【杀】',
    ['mouzhu.usejuedou']: '使用【决斗】',
});
