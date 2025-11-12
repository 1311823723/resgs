import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';

export const lusu = sgs.General({
    name: '3v3.lusu',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const tamo = sgs.Skill({
    name: '3v3.lusu.tamo',
});

tamo.addEffect(
    sgs.TriggerEffect({
        assets: [
            {
                url: 'animation/generlas/shenlusu/skill/SS_jn_shenlusu.json',
                type: 'SPINE',
            },
            {
                url: 'resources/room/cc_ani/shenlusu_skill.lh',
                type: 'HIERARCHY',
            },
        ],
        auto_log: 1,
        trigger: EventTriggers.GameStartReady,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const count = context.count;
                    const targets = context.targets;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return targets.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `榻谟：请选择本局游戏第${count}个行动的角色`,
                            thinkPrompt: '榻谟',
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const targets = room.playerAlives;
            const cool = targets.filter((v) => v.role.includes('cool'));
            const warm = targets.filter((v) => v.role.includes('warm'));
            const order: GamePlayer[] = [];
            for (let i = 0; i < targets.length; i++) {
                context.count = i + 1;
                if (i % 2 === 0) {
                    context.targets = cool;
                } else {
                    context.targets = warm;
                }
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                let player = room.getResultPlayers(req).at(0);
                if (!player) {
                    player =
                        context.targets[
                            sgs.utils.randomInt(0, context.targets.length - 1)
                        ];
                }
                if (player) {
                    order.push(player);
                    lodash.remove(context.targets, (v) => v === player);
                }
            }
            room.setData('3v3.lusu.tamo', order);
            return true;
        },
        async effect(room, data, context) {
            room.broadcast({
                type: 'MsgPlayGlobalAni',
                ani: 'shenlusu_skill',
            });
            await room.delay(5);
        },
    })
);

export const dingzhou = sgs.Skill({
    name: '3v3.lusu.dingzhou',
});

dingzhou.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 2,
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `定州，你可以将两张牌交给一名其他角色，然后获得其区域里的一张牌`,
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
                                selectable: target.getSelfCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '定州',
                                    timebar: room.responseTime,
                                    prompt: '定州，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '定州',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const {
                from,
                cards,
                targets: [target],
            } = context;
            return await room.giveCards({
                from,
                to: target,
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
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

lusu.addSkill(tamo);
lusu.addSkill(dingzhou);
