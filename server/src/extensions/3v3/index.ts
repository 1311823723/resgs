import { CardPut } from '../../core/card/card.types';
import { EventData } from '../../core/event/data';
import { EventTriggers } from '../../core/event/triggers';
import { DieEvent } from '../../core/event/types/event.die';
import { PhaseEvent } from '../../core/event/types/event.turn';
import { UseCardEvent } from '../../core/event/types/event.use';
import { General } from '../../core/general/general';
import { GamePlayer } from '../../core/player/player';
import { GameRoom } from '../../core/room/room';
import { TriggerEffect } from '../../core/skill/effect';
import { PriorityType, StateEffectType } from '../../core/skill/skill.types';

export const game_3v3_rules = sgs.Skill({
    name: 'game_3v3_rules',
});
game_3v3_rules.addEffect('base_selectors');
game_3v3_rules.addEffect('gamerule_obtain_skill');
game_3v3_rules.addEffect('gamerule_init_handcard');
game_3v3_rules.addEffect('gamerule_judgephase');
game_3v3_rules.addEffect('gamerule_drawphase');
game_3v3_rules.addEffect('gamerule_dropphase');
game_3v3_rules.addEffect('gamerule_mvp');

/** 分配座次和身份 */
game_3v3_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_3v3_AssignRoles',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.AssignRoles,
        can_trigger() {
            return true;
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: [
                                    '3v3.cool',
                                    '3v3.warm',
                                    '3v3.random',
                                ],
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 3,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '请选择一个阵营，并为该阵营选择三名玩家，按照选择顺序依次为主帅，左前锋，右前锋（未被选择的三名玩家为另外一个阵营）',
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose2: () => {
                    const targets = context.targets;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 3,
                                filter(item, selected) {
                                    return targets.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: '请分配本方阵营的身份，按照选择顺序依次为主帅，左前锋，右前锋',
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose_turn: () => {
                    return {
                        selectors: {
                            general: {
                                type: 'general',
                                step: 1,
                                count: 1,
                                selectable: room.getGenerals(
                                    context.generals as string[]
                                ),
                                filter(item, selected) {
                                    return !item.hasMark('3v3.action');
                                },
                                selecte_type: 'win',
                                windowOptions: {
                                    title: `请选择一名行动角色`,
                                    timebar: room.options.chooseGeneralTIme,
                                    buttons: ['confirm'],
                                },
                            },
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '',
                            ms: room.options.chooseGeneralTIme,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const player = room.playerAlives[0];
            //选择阵营模式和队友
            // const req = await room.doRequest({
            //     player,
            //     get_selectors: {
            //         selectorId: this.getSelectorName('choose'),
            //         context,
            //     },
            // });
            // const team1 = room.getResultPlayers(req);
            // let camp = req.result.results.option.result.at(0) as string;

            // context.targets = room.players.filter((v) => !team1.includes(v));
            // const req2 = await room.doRequest({
            //     player,
            //     get_selectors: {
            //         selectorId: this.getSelectorName('choose2'),
            //         context,
            //     },
            // });
            // const team2 = room.getResultPlayers(req2);

            const players: GamePlayer[] = [];

            // if (camp === '3v3.random') {
            //     camp = ['3v3.cool', '3v3.warm'][sgs.utils.randomInt(0, 1)];
            // }

            // if (camp === '3v3.cool') {
            //     team1[0].role = 'cool_zhushuai';
            //     team1[1].role = 'cool_qianfeng';
            //     team1[2].role = 'cool_qianfeng';

            //     team2[0].role = 'warm_zhushuai';
            //     team2[1].role = 'warm_qianfeng';
            //     team2[2].role = 'warm_qianfeng';
            //     players.push(
            //         ...[
            //             team1[0],
            //             team1[2],
            //             team2[1],
            //             team2[0],
            //             team2[2],
            //             team1[1],
            //         ]
            //     );
            // } else {
            //     team2[0].role = 'cool_zhushuai';
            //     team2[1].role = 'cool_qianfeng';
            //     team2[2].role = 'cool_qianfeng';

            //     team1[0].role = 'warm_zhushuai';
            //     team1[1].role = 'warm_qianfeng';
            //     team1[2].role = 'warm_qianfeng';
            // players.push(
            //     ...[team2[0], team2[2], team1[1], team1[0], team1[2], team1[1]]
            // );

            // }
            const role = [
                'cool_zhushuai',
                'cool_qianfeng',
                'cool_qianfeng',
                'warm_zhushuai',
                'warm_qianfeng',
                'warm_qianfeng',
            ];
            room.sortPlayers().forEach((player, i) => {
                player.role = role[i];
            });
            players.push(
                room.players.find((v) => v.role === 'cool_zhushuai'),
                room.players.findLast((v) => v.role === 'cool_qianfeng'),
                room.players.findLast((v) => v.role === 'warm_qianfeng'),
                room.players.find((v) => v.role === 'warm_zhushuai'),
                room.players.find((v) => v.role === 'warm_qianfeng'),
                room.players.find((v) => v.role === 'cool_qianfeng')
            );
            players.forEach((player, i) => {
                player.setProperty('seat', i + 1);
                player.setProperty('general_mode', 'single');
                player.setProperty('camp_mode', 'role');
                player.setProperty('headOpen', true);
                player.setProperty('deputyOpen', true);
                player.setProperty('role', player.role);
                player.setProperty('rolePut', CardPut.Up);
                if (player.role === 'warm_zhushuai') {
                    player.initHandCard++;
                }
            });
            await room.delay(0.1);
            room.setProperty('updateSeat', 1);
            await room.delay(1);

            if (room.getData('3v3_tongshuai')) {
                room.setMark('3v3_tongshuai', true);
            }

            return true;
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    room.setData('3v3.choose', this);
                },
            },
        ],
    })
);

//选择武将
game_3v3_rules.addEffect(
    sgs.TriggerEffect({
        name: 'gamerule_3v3_choose_general',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.ChooseGeneral,
        can_trigger() {
            return true;
        },
        getSelectors(room, context) {
            return {
                choose_general: () => {
                    const from = room.getPlayer(context.current);
                    const count = context.count;
                    const datas = context.datas;
                    return {
                        selectors: {
                            general: {
                                type: 'general',
                                step: 1,
                                count,
                                selectable: room.getGenerals(
                                    context.generals as string[]
                                ),
                                selecte_type: '3v3',
                                windowOptions: {
                                    id: context.windowId,
                                    buttons: ['confirm'],
                                },
                                data_3v3: datas,
                            },
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '选择武将牌',
                            ms: room.options.chooseGeneralTIme,
                        },
                    };
                },
                choose: () => {
                    const step = context.step;
                    let tip = '主帅(你)';
                    if (step === 1) {
                        tip = '左前锋';
                    }
                    if (step === 2) {
                        tip = '右前锋';
                    }
                    return {
                        selectors: {
                            general: {
                                type: 'general',
                                step: 1,
                                count: 1,
                                selectable: room.getGenerals(
                                    context.generals as string[]
                                ),
                                filter(item, selected) {
                                    return !item.hasMark('mark.3v3.stage');
                                },
                                selecte_type: 'win',
                                windowOptions: {
                                    title: `请为${tip}选择一张武将牌`,
                                    timebar: room.options.chooseGeneralTIme,
                                    buttons: ['confirm'],
                                },
                            },
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '选择武将牌',
                            ms: room.options.chooseGeneralTIme,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const names = sgs.utils.shuffle(room.generalNames).slice();
            room.generalArea.shuffle();
            if (names.length < 16) {
                await room.gameOver([], 'InsufficientQuantityGeneral');
                return;
            }
            const generals: string[] = names.slice(0, 16);
            const selectable = generals.map((v) => {
                const gs = room.getGeneralByName(v);
                const id = gs[sgs.utils.randomInt(0, gs.length - 1)].id;
                return id;
            });
            const datas = {
                type: '3v3',
                selectable,
                xianshou: [],
                houshou: [],
            };
            const window = room.window({
                create: true,
                data: datas as any,
                options: {
                    title: '@3v3choosegeneral',
                    prompt: '@3v3wait',
                },
            });
            await room.delay(2);

            const xianshou = room.players.find(
                (v) => v.role === 'warm_zhushuai'
            );
            const houshou = room.players.find(
                (v) => v.role === 'cool_zhushuai'
            );

            const choose: [GamePlayer, number][] = [
                [xianshou, 1],
                [houshou, 2],
                [xianshou, 2],
                [houshou, 2],
                [xianshou, 2],
                [houshou, 2],
                [xianshou, 2],
                [houshou, 2],
                [xianshou, 1],
            ];

            context.windowId = window;
            context.generals = selectable;
            context.windowId = window;

            for (const data of choose) {
                const current = data[0];
                const count = data[1];
                context.current = current.playerId;
                context.count = count;
                context.datas = datas;
                room.window({
                    data: datas as any,
                    options: {
                        id: window,
                        title: '@3v3choosegeneral',
                        timebar: room.options.chooseGeneralTIme,
                        prompt: {
                            text: '@3v3choose_prompt',
                            values: [
                                {
                                    type: 'player',
                                    value: current.playerId,
                                },
                                {
                                    type: 'number',
                                    value: count,
                                },
                            ],
                        },
                        buttons: ['confirm'],
                    },
                });
                const req = await room.doRequest({
                    player: current,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_general'),
                        context,
                    },
                });
                const result = req.result.results.general.result as General[];
                result.forEach((general) => {
                    if (current === xianshou) {
                        datas.xianshou.push(general.id);
                    } else {
                        datas.houshou.push(general.id);
                    }
                    lodash.remove(context.generals, (g) => g === general.id);
                });
            }

            for (const player of room.players) {
                if (player === xianshou) {
                    player.setMark('3v3_generals', datas.xianshou);
                } else if (player === houshou) {
                    player.setMark('3v3_generals', datas.houshou);
                }
            }
            room.window({
                data: datas as any,
                options: {
                    id: window,
                    title: '@3v3choosegeneral',
                    timebar: room.options.chooseGeneralTIme,
                    prompt: '@3v3choose_complete',
                },
            });
            await room.delay(1.5);

            room.window({
                close: true,
                options: {
                    id: window,
                },
            });

            //双方同时选择登场武将
            for (let i = 0; i < 3; i++) {
                const reqs = await room.doRequestAll(
                    [xianshou, houshou].map((player) => {
                        const selectable = player.getMark('3v3_generals');
                        return {
                            player,
                            get_selectors: {
                                selectorId: this.getSelectorName('choose'),
                                context: {
                                    generals: selectable,
                                    step: i,
                                },
                            },
                        };
                    })
                );
                reqs.forEach((v) => {
                    const result = v.result.results.general.result as General[];
                    room.generalArea.remove(result);
                    v.player.handArea.add(result);
                    if (result.length < 1) {
                        result.push(room.getGeneral('default.shibingn'));
                    }
                    result[0].setMark('mark.3v3.stage', true);
                    if (i === 0) {
                        v.player._head = result[0].id;
                    } else if (i === 1) {
                        v.player.left._head = result[0].id;
                    } else if (i === 2) {
                        v.player.right._head = result[0].id;
                    }
                });
            }

            return true;
        },
    })
);

//初始化属性
game_3v3_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_3v3_init_property',
        trigger: EventTriggers.InitProperty,
        priorityType: PriorityType.GlobalRule,
        can_trigger() {
            return true;
        },
        async cost(room, data) {
            for (const player of room.players) {
                let maxhp = player.head.sourceData.isWars
                        ? player.head.hpmax * 2
                        : player.head.hpmax,
                    hp = player.head.sourceData.isWars
                        ? player.head.hp * 2
                        : player.head.hp,
                    shield = player.head.shield;

                if (hp > maxhp) hp = maxhp;
                if (player.role.includes('zhushuai')) {
                    hp++;
                    maxhp++;
                }
                player.setProperty('_head', player._head);
                player.setProperty('seat', player.seat);
                player.setProperty('maxhp', maxhp);
                player.setProperty('hp', hp);
                player.setProperty('inthp', hp);
                player.setProperty('shield', shield);
                player.setProperty('kingdom', player.head.kingdom);
            }

            return true;
        },
    })
);

//多目标锦囊选择顺序
game_3v3_rules.addEffect(
    sgs.TriggerEffect({
        name: 'gamerule_3v3_scorl',
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.DeclareUseCard,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                data.is(sgs.DataType.UseCardEvent) &&
                data.from === player &&
                data.card &&
                (data.card.name === 'nanmanruqin' ||
                    data.card.name === 'wanjianqifa' ||
                    data.card.name === 'wugufengdeng' ||
                    data.card.name === 'taoyuanjieyi')
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: ['3v3.shun', '3v3.ni'],
                            }),
                        },
                        options: {
                            canCancle: false,
                            prompt: '请选择此牌的结算顺序',
                            showMainButtons: false,
                            thinkPrompt: '',
                        },
                    };
                },
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = req.result.results.option.result.at(0) as string;
            if (result === '3v3.shun') {
                data.clockwise = true;
                data.sort();
            }
            return true;
        },
    })
);

/** 击杀奖惩 */
game_3v3_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_3v3_RewardAndPunish',
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return (
                player === data.killer &&
                data.player.role.includes('qianfeng') &&
                player.alive
            );
        },
        async cost(room, data: DieEvent, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: 'reward',
            });
        },
    })
);

//游戏结束
game_3v3_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_3v3_gameover',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.ConfirmRole,
        can_trigger(room, player, data: DieEvent) {
            return data.player.role.includes('zhushuai');
        },
        async cost(room, data: DieEvent, context) {
            await room.gameOver(
                room.players.filter((v) => v.isOtherCamp(data.player)),
                this.name
            );
        },
    })
);

//统率互通手牌
game_3v3_rules.addEffect(
    sgs.StateEffect({
        [StateEffectType.FieldCardEyes](from, to) {
            return (
                from.room.hasMark('3v3_tongshuai') &&
                from.isSelfCamp(to.area?.player)
            );
        },
    })
);

export const mode_3v3 = sgs.GameMode({
    name: '3v3',
    maxPlayer: 6,
    settings: [],
    rules: game_3v3_rules,
    async mainProcess(room, turn, last) {
        if (room.turnCount === 0) {
            if (!room.getData('3v3.lusu.tamo')) {
                turn.player = room.playerAlives.find(
                    (v) => v.role === 'cool_zhushuai'
                );
                if (!turn.player) return;
            }
            room.setProperty('circleCount', 1);
            await room.trigger(EventTriggers.CircleStarted, turn);
            turn.isCircleStart = true;
            return;
        }
        //新一轮处理
        if (room.playerAlives.every((v) => v.hasMark('3v3.action'))) {
            if (last) {
                await room.trigger(EventTriggers.CircleEnd, last);
                last.isCircleEnd = true;
            }
            room.setProperty('circleCount', room.circleCount + 1);
            await room.trigger(EventTriggers.CircleStarted, turn);
            turn.isCircleStart = true;
            room.players.forEach((v) => {
                v.removeMark('3v3.action');
                v.head.removeMark('3v3.action');
            });
        }
        //鲁肃
        if (room.getData('3v3.lusu.tamo')) {
            const players = room.getData<GamePlayer[]>('3v3.lusu.tamo');
            while (true) {
                const current = players.shift();
                if (current.alive) {
                    players.push(current);
                    turn.player = current;
                    break;
                }
            }
            return;
        }
        //前锋联动
        if (room.getData('3v3.check.qianfeng')) {
            if (!last) return;
            const player = room.playerAlives.find(
                (v) => v.role === last.player.role && v !== last.player
            );
            if (player && !player.hasMark('3v3.action')) {
                turn.player = player;
                room.removeData('3v3.check.qianfeng');
                return;
            }
            room.removeData('3v3.check.qianfeng');
        }
        const action = room.getData<string>('3v3.action') ?? 'warm';
        let onwer =
            action === 'cool'
                ? room.playerAlives.find((v) => v.role === 'cool_zhushuai')
                : room.playerAlives.find((v) => v.role === 'warm_zhushuai');

        if (onwer.getSelfCampPlayers().every((v) => v.hasMark('3v3.action'))) {
            onwer = room.playerAlives.find(
                (v) => v !== onwer && v.role.includes('zhushuai')
            );
        }

        //由主帅选择一个本轮未执行过回合的角色
        const effect = room.getData('3v3.choose') as TriggerEffect;
        if (!effect) return;
        const req = await room.doRequest({
            player: onwer,
            get_selectors: {
                selectorId: effect.getSelectorName('choose_turn'),
                context: {
                    generals: onwer.getSelfCampPlayers().map((v) => v._head),
                },
            },
        });

        const result = req.result.results.general.result.at(0);

        let player = room.playerAlives.find((v) => v.head === result);
        if (!player) return;
        if (!player.role.includes('zhushuai')) {
            room.setData('3v3.check.qianfeng', true);
        }
        room.setData(
            '3v3.action',
            onwer.role.includes('cool') ? 'warm' : 'cool'
        );
        turn.player = player;
    },
});

export * from './generals';
export * from './cards';

sgs.loadTranslation({
    [game_3v3_rules.name]: '',
    ['3v3.cool']: '冷色方',
    ['3v3.warm']: '暖色方',
    ['3v3.random']: '随机',
    ['3v3.shun']: '顺时针结算',
    ['3v3.ni']: '逆时针结算',
    ['3v3.action']: '已行动',
    ['@3v3choosegeneral']: '选择武将牌',
    ['@3v3wait']: '等待选将',
    ['@3v3choose_prompt']: '等待{0}选择{1}张武将牌',
    ['@3v3choose_complete']: '选择完成',
});
