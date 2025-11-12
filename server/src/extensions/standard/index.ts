import { AreaType } from '../../core/area/area.type';
import { GameCard } from '../../core/card/card';
import { CardColor, CardPut, CardSuit } from '../../core/card/card.types';
import { GameState } from '../../core/enums';
import { EventTriggers } from '../../core/event/triggers';
import { DieEvent } from '../../core/event/types/event.die';
import { PhaseEvent, TurnEvent } from '../../core/event/types/event.turn';
import { General } from '../../core/general/general';
import { GamePlayer } from '../../core/player/player';
import { PriorityType, StateEffectType } from '../../core/skill/skill.types';

/** 游戏开始时获得所有武将牌上的技能 */
export const gamerule_obtain_skill = sgs.TriggerEffect({
    name: 'gamerule_obtain_skill',
    trigger: EventTriggers.ChooseGeneralAfter,
    priorityType: PriorityType.GlobalRule,
    can_trigger() {
        return true;
    },
    async cost(room, data) {
        for (const player of room.playerAlives) {
            if (player.head) {
                for (const skill_name of player.head.skills) {
                    if (skill_name.at(0) === '~' && player.role !== 'zhugong')
                        continue;
                    await room.addSkill(skill_name, player, {
                        source: 'head_general',
                        showui: 'default',
                        log: false,
                    });
                }
            }
            if (player.deputy) {
                for (const skill_name of player.deputy.skills) {
                    if (skill_name.at(0) === '~' && player.role !== 'zhugong')
                        continue;
                    await room.addSkill(skill_name, player, {
                        source: 'deputy_general',
                        showui: 'default',
                        log: false,
                    });
                }
            }
        }
        if (room.options.settings.zuobi) {
            await room.addSkill('debug.zuobi', undefined, {
                source: 'debug',
                showui: 'other',
                log: false,
            });
        }
        return true;
    },
});

/** 游戏开始时分发起始手牌 */
export const gamerule_init_handcard = sgs.TriggerEffect({
    name: 'gamerule_init_handcard',
    trigger: EventTriggers.InitHandCard,
    priorityType: PriorityType.GlobalRule,
    can_trigger() {
        return true;
    },
    async cost(room, data) {
        room.drawArea.shuffle();
        for (const player of room.players) {
            await room.drawCards({
                player,
                count: player.initHandCard,
                source: data,
                reason: this.name,
                triggerNot: true,
            });
        }
        return true;
    },
    async effect(room, data, context) {
        // 手气卡
        const count = room.options.luckyCardCount;
        if (count < 1) return;
        await new Promise((resolve) => {
            room.setData('luck_card_resolve', resolve);
            room.playerAlives.forEach((player) => {
                player.setData('lucky_card', count);
                room.broadcast({
                    type: 'MsgLuckyCard',
                    player: player.playerId,
                    times: count,
                });
            });
            setTimeout(() => {
                room.removeData('luck_card_resolve');
                room.playerAlives.forEach((player) => {
                    player.removeData('lucky_card');
                    room.broadcast({
                        type: 'MsgLuckyCard',
                        player: player.playerId,
                        times: 0,
                    });
                });
                resolve(void 0);
            }, (room.responseTime + 1) * 1000);
        });
        await room.delay(1);
    },
});

/** 判定阶段 */
export const gamerule_judgephase = sgs.TriggerEffect({
    name: 'gamerule_judgephase',
    trigger: EventTriggers.JudgePhaseProceeding,
    priorityType: PriorityType.Rule,
    can_trigger(room, player, data: PhaseEvent) {
        return (
            data.is(sgs.DataType.PhaseEvent) &&
            data.executor === player &&
            player.judgeCards.length > 0
        );
    },
    async cost(room, data: PhaseEvent, context) {
        const { from } = context;
        const cards = from.judgeCards.slice();
        while (cards.length > 0) {
            await room.usecardsp({
                targets: from,
                card: cards.pop(),
                source: data,
                reason: this.name,
            });
        }
        return true;
    },
});

/** 摸牌阶段 */
export const gamerule_drawphase = sgs.TriggerEffect({
    name: 'gamerule_drawphase',
    trigger: EventTriggers.DrawPhaseProceeding,
    priorityType: PriorityType.Rule,
    can_trigger(room, player, data: PhaseEvent) {
        return (
            data.is(sgs.DataType.PhaseEvent) &&
            data.executor === player &&
            data.ratedDrawnum > 0
        );
    },
    async cost(room, data: PhaseEvent, context) {
        const { from } = context;
        await room.drawCards({
            player: from,
            count: data.ratedDrawnum,
            source: data,
            reason: 'drawphase',
        });
        from.mvp_score.card += data.ratedDrawnum * 0.1;
        return true;
    },
});

/** 弃牌阶段 */
export const gamerule_dropphase = sgs.TriggerEffect({
    name: 'gamerule_dropphase',
    trigger: EventTriggers.DropPhaseProceeding,
    priorityType: PriorityType.Rule,
    can_trigger(room, player, data: PhaseEvent) {
        return (
            data.is(sgs.DataType.PhaseEvent) &&
            data.executor === player &&
            player
                .getHandCards()
                .filter(
                    (v) =>
                        !room
                            .getStates(StateEffectType.MaxHand_Exclude, [
                                player,
                                v,
                            ])
                            .some((t) => t)
                ).length > player.maxhand
        );
    },
    getSelectors(room, context) {
        const from = context.from;
        const count = context.count as number;
        return {
            choose: () => {
                const cards = from
                    .getHandCards()
                    .filter(
                        (v) =>
                            !room
                                .getStates(StateEffectType.MaxHand_Exclude, [
                                    from,
                                    v,
                                ])
                                .some((t) => t)
                    );
                return {
                    selectors: {
                        card: room.createDropCards(from, {
                            step: 1,
                            count: count,
                            selectable: cards,
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `弃牌阶段：你需要弃置${count}张牌`,
                        thinkPrompt: '弃牌阶段',
                        ms: Math.min(
                            35,
                            room.responseTime + Math.floor(cards.length / 4)
                        ),
                    },
                };
            },
        };
    },
    async cost(room, data: PhaseEvent, context) {
        const { from } = context;
        const hands = from
            .getHandCards()
            .filter(
                (v) =>
                    !room
                        .getStates(StateEffectType.MaxHand_Exclude, [from, v])
                        .some((t) => t)
            );
        const count = hands.length - from.maxhand;
        context.count = count;
        const req = await room.doRequest({
            player: from,
            get_selectors: {
                selectorId: this.getSelectorName('choose'),
                context,
            },
        });
        const cards = req.result.results.card.result as GameCard[];
        await room.dropCards({
            player: from,
            cards,
            source: data,
            reason: this.name,
        });
        return true;
    },
});

export const gamerule_mvp = sgs.TriggerEffect({
    name: 'gamerule_mvp',
    trigger: [
        EventTriggers.CauseDamaged, //伤害分
        EventTriggers.LoseHp, //流失体力
        EventTriggers.RecoverHpAfter, //回复分
        EventTriggers.MoveCardAfter1, //得到牌分
        EventTriggers.Death, //记录击杀
        EventTriggers.BeOffset,
    ],
    priorityType: PriorityType.GlobalRule,
    can_trigger(room, player, data) {
        return true;
    },
    async effect(room, data, context) {
        const skill = room.skills.find((v) => v.name === data.reason);
        if (data.is(sgs.DataType.DamageEvent) && data.from) {
            data.from.mvp_score.damage += data.number;
            if (skill && skill.player) {
                skill.player.mvp_score.damage += data.number / 2;
            }
        }
        if (data.is(sgs.DataType.LoseHpEvent) && data.player) {
            if (skill && skill.player && skill.player !== data.player) {
                data.player.mvp_score.losehp += data.number;
            }
        }
        if (data.is(sgs.DataType.RecoverHpEvent) && data.player) {
            data.player.mvp_score.recover += data.number;
            if (skill && skill.player) {
                skill.player.mvp_score.recover += data.number;
            }
        }
        if (
            data.is(sgs.DataType.MoveCardEvent) &&
            data.reason !== 'gamerule_drawphase' &&
            skill &&
            skill.player
        ) {
            const count = data.getCards(
                (d, c) => d.toArea.type === AreaType.Hand
            ).length;
            skill.player.mvp_score.recover += count * 0.2;
        }
        if (data.is(sgs.DataType.DamageEvent) && data.from) {
            data.from.mvp_score.card += data.number;
            if (skill && skill.player) {
                skill.player.mvp_score.card += data.number / 2;
            }
        }
        if (
            data.is(sgs.DataType.DieEvent) &&
            data.killer &&
            data.killer !== data.player
        ) {
            data.killer.mvp_score.kill += 5;
        }
        if (
            (data.is(sgs.DataType.UseCardEvent) ||
                data.is(sgs.DataType.UseCardToCardEvent)) &&
            data.from &&
            data.card
        ) {
        }
    },
});

//身份模式
export const game_role_rules = sgs.Skill({
    name: 'game_role_rules',
});
game_role_rules.addEffect('base_selectors');
game_role_rules.addEffect('gamerule_obtain_skill');
game_role_rules.addEffect('gamerule_init_handcard');
game_role_rules.addEffect('gamerule_judgephase');
game_role_rules.addEffect('gamerule_drawphase');
game_role_rules.addEffect('gamerule_dropphase');
game_role_rules.addEffect('gamerule_mvp');

const role_pool = [
    [],
    [],
    ['fanzei'],
    ['fanzei', 'neijian'],
    ['zhongchen', 'fanzei', 'neijian'],
    ['zhongchen', 'fanzei', 'fanzei', 'neijian'],
    ['zhongchen', 'fanzei', 'fanzei', 'fanzei', 'neijian'],
    ['zhongchen', 'zhongchen', 'fanzei', 'fanzei', 'fanzei', 'neijian'],
    [
        'zhongchen',
        'zhongchen',
        'fanzei',
        'fanzei',
        'fanzei',
        'fanzei',
        'neijian',
    ],
    [
        'zhongchen',
        'zhongchen',
        'fanzei',
        'fanzei',
        'fanzei',
        'fanzei',
        'neijian',
        'neijian',
    ],
    [
        'zhongchen',
        'zhongchen',
        'zhongchen',
        'fanzei',
        'fanzei',
        'fanzei',
        'fanzei',
        'neijian',
        'neijian',
    ],
];

/** 分配座次和身份 */
game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_role_AssignRoles',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.AssignRoles,
        can_trigger() {
            return true;
        },
        async cost(room, data, context) {
            const pool = role_pool[room.playerCount]?.slice();
            if (!pool) {
                await room.gameOver([], 'Error');
                return;
            }
            sgs.utils.shuffle(pool);
            pool.unshift('zhugong');
            room.players.forEach((player, i) => {
                player.setProperty('seat', player.seat);
                player.setProperty(
                    'general_mode',
                    room.options.settings.deputy ? 'dual' : 'single'
                );
                player.setProperty('camp_mode', 'role');
                player.setProperty('headOpen', true);
                player.setProperty('deputyOpen', true);
                player.setProperty('role', pool[i] ?? 'fanzei');
                if (pool[i] === 'zhugong') {
                    player.setProperty('rolePut', CardPut.Up);
                }
            });
            room.setProperty(
                'roleList',
                JSON.stringify(['none', 'zhongchen', 'fanzei', 'neijian'])
            );

            return true;
        },
    })
);

/** 选择武将 */
game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_role_ChooseGeneral',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.ChooseGeneral,
        can_trigger(room) {
            return true;
        },
        getSelectors(room, context) {
            return {
                choose_general: () => {
                    const count = context.count ?? 1;
                    if (count === 1) {
                        return {
                            selectors: {
                                general: {
                                    type: 'general',
                                    step: 1,
                                    count: 1,
                                    selectable: room.getGenerals(
                                        context.generals as string[]
                                    ),
                                    selecte_type: 'win',
                                    windowOptions: {
                                        title: '请选择一张武将牌',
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
                    } else {
                        return {
                            selectors: {
                                general: {
                                    type: 'general',
                                    step: 1,
                                    count: 2,
                                    selectable: room.getGenerals(
                                        context.generals as string[]
                                    ),
                                    selecte_type: 'dual',
                                    windowOptions: {
                                        title: '请选择两张武将牌',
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
                    }
                },
            };
        },
        async cost(room, data, context) {
            const choose_count = room.options.settings.deputy ? 2 : 1;
            const names = sgs.utils.shuffle(room.generalNames).slice();
            room.generalArea.shuffle();
            //主公选将
            const zhugong = room.players.find((v) => v.role === 'zhugong');
            const zhugong_generals: string[] = [];
            const count = room.options.chooseGeneralCount;
            //所有主公武将
            const lords = [
                ...room.generals.values().filter((v) => v.sourceData.lord),
            ];
            sgs.utils.shuffle(lords);
            for (let i = 0; i < lords.length; i++) {
                const truename = lords[i].trueName;
                if (!zhugong_generals.includes(truename)) {
                    zhugong_generals.push(truename);
                    lodash.remove(names, (name) => name === truename);
                    if (
                        zhugong_generals.length === 3 &&
                        room.options.settings.datamode === 'role_rank'
                    ) {
                        break;
                    }
                }
            }
            //给主公备选数量+1的武将
            const zhugong_count =
                room.options.settings.datamode === 'role_rank'
                    ? count - 2
                    : count + 1;
            if (names.length < zhugong_count) {
                await room.gameOver([], 'InsufficientQuantityGeneral');
                return;
            }
            for (let a = 0; a < zhugong_count; a++) {
                if (zhugong.prechooses && zhugong.prechooses.length) {
                    const name = zhugong.prechooses.shift();
                    const index = names.indexOf(name);
                    if (index !== -1) {
                        zhugong_generals.push(name);
                        lodash.remove(names, (v) => v === name);
                        continue;
                    }
                }
                const name = names.shift();
                zhugong_generals.push(name);
            }
            const zhugong_req = await room.doRequest({
                player: zhugong,
                get_selectors: {
                    selectorId: this.getSelectorName('choose_general'),
                    context: {
                        count: choose_count,
                        generals: zhugong_generals.map((v) => {
                            const gs = room.getGeneralByName(v);
                            const id =
                                gs[sgs.utils.randomInt(0, gs.length - 1)].id;
                            room.recordGeneral(zhugong.playerId, id, [
                                'isOffered',
                            ]);
                            return id;
                        }),
                    },
                },
            });
            const result = zhugong_req.result.results.general
                .result as General[];
            room.generalArea.remove(result);
            zhugong.handArea.add(result);
            if (result.length < 1) {
                result.push(room.getGeneral('default.shibingn'));
            }
            zhugong.setProperty('_head', result[0].id);
            room.recordGeneral(zhugong.playerId, result[0].id, [
                'isInitialPick',
            ]);
            if (result[1]) {
                zhugong.setProperty('_deputy', result[1].id);
                room.recordGeneral(zhugong.playerId, result[1].id, [
                    'isInitialPick',
                ]);
            }
            //将主公没选择的武将放回武将名池
            zhugong_generals.forEach((v) => {
                if (
                    zhugong.head?.trueName !== v &&
                    zhugong.deputy?.trueName !== v
                ) {
                    names.push(v);
                }
            });
            sgs.utils.shuffle(names);
            //其他人选择武将
            if (names.length < count * room.playerCount) {
                await room.gameOver([], 'InsufficientQuantityGeneral');
                return;
            }
            const map = new Map<GamePlayer | 'unUse', string[]>();
            for (const player of room.players) {
                const selectable: string[] = [];
                let choose_count = count;
                for (let a = 0; a < choose_count; a++) {
                    if (player.prechooses && player.prechooses.length) {
                        const name = player.prechooses.shift();
                        const index = names.indexOf(name);
                        if (index !== -1) {
                            selectable.push(name);
                            lodash.remove(names, (v) => v === name);
                            continue;
                        }
                    }
                    const name = names.shift();
                    selectable.push(name);
                }
                map.set(
                    player,
                    selectable
                        .map((v) => {
                            const gs = room.getGeneralByName(v);
                            if (v && gs.length) {
                                const id =
                                    gs[sgs.utils.randomInt(0, gs.length - 1)]
                                        .id;
                                room.recordGeneral(player.playerId, id, [
                                    'isOffered',
                                ]);
                                return id;
                            }
                        })
                        .filter((v) => v)
                );
            }
            map.set('unUse', names);
            //选择
            const reqs = await room.doRequestAll(
                room.players
                    .filter((v) => v.role !== 'zhugong')
                    .map((player) => {
                        const selectable = map.get(player);
                        return {
                            player,
                            get_selectors: {
                                selectorId:
                                    this.getSelectorName('choose_general'),
                                context: {
                                    count: choose_count,
                                    generals: selectable,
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
                v.player.setProperty('_head', result[0].id);
                room.recordGeneral(v.player.playerId, result[0].id, [
                    'isInitialPick',
                ]);
                if (result[1]) {
                    v.player.setProperty('_deputy', result[1].id);
                    room.recordGeneral(zhugong.playerId, result[1].id, [
                        'isInitialPick',
                    ]);
                }
            });
            return true;
        },
    })
);

/** 初始化属性 */
game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_role_init_property',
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

                if (player.deputy) {
                    maxhp += player.deputy.sourceData.isWars
                        ? player.deputy.hpmax * 2
                        : player.deputy.hpmax;
                    hp += player.deputy.sourceData.isWars
                        ? player.deputy.hp * 2
                        : player.deputy.hp;
                    shield += player.deputy.shield;

                    maxhp = Math.floor(maxhp / 2);
                    hp = Math.floor(hp / 2);
                }

                if (hp > maxhp) hp = maxhp;
                if (player.role === 'zhugong' && room.playerCount >= 5) {
                    hp++;
                    maxhp++;
                }
                player.setProperty('seat', player.seat);
                player.setProperty('maxhp', maxhp);
                player.setProperty('hp', hp);
                player.setProperty('inthp', hp);
                player.setProperty('shield', shield);
                player.setProperty('kingdom', player.head.kingdom);
            }

            //
            if (room.options.settings.sixiang) {
                const zhugong = room.players.find((v) => v.role === 'zhugong');
                if (zhugong) {
                    const skills = ['zhuque', 'xuanwu', 'qinglong', 'baihu'];
                    const result =
                        skills[sgs.utils.randomInt(0, skills.length - 1)];
                    room.broadcast({
                        type: 'MsgPlayCardMoveAni',
                        data: [
                            {
                                cards: [
                                    {
                                        name: '@' + result,
                                        suit: CardSuit.None,
                                        number: -1,
                                        color: CardColor.None,
                                        subcards: [],
                                        custom: {},
                                        attr: [],
                                    },
                                ],
                                fromArea: room.processingArea.areaId,
                                toArea: zhugong.upArea.areaId,
                                movetype: CardPut.Up,
                                puttype: CardPut.Up,
                                animation: true,
                                moveVisibles: [],
                                cardVisibles: [],
                                isMove: false,
                            },
                        ],
                    });
                    await room.addSkill(`sixiang.mark.${result}`, zhugong, {
                        source: this.name,
                        showui: 'mark',
                    });
                }
            }
            return true;
        },
    })
);

/** 死亡亮出身份牌 */
game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_role_PutUpRoleCard',
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.ConfirmRole,
        can_trigger(room, player, data: DieEvent) {
            return player === data.player;
        },
        async cost(room, data: DieEvent, context) {
            const { from } = context;
            from.setProperty('rolePut', CardPut.Up);
            if (
                from.role === 'fanzei' &&
                !room.playerAlives.find((v) => v.role === 'fanzei')
            ) {
                room.setData(
                    'fanzei_score',
                    room.playerDeads.filter((v) => v.role === 'zhongchen')
                        .length
                );
                if (data.killer && data.killer.role === 'neijian') {
                    const s = room.getData<number>('neijian_score_1') ?? 0;
                    room.setData('neijian_score_1', s + 1);
                }
            }
            if (from.role === 'neijian') {
                room.setData(
                    'neijian_score_3',
                    room.playerDeads.filter((v) => v.role === 'zhongchen')
                        .length
                );
            }
            if (
                room.aliveCount === 3 &&
                room.playerAlives.every(
                    (v) =>
                        v.role === 'zhugong' ||
                        v.role === 'fanzei' ||
                        v.role === 'neijian'
                )
            ) {
                room.setData('neijian_score_2', 1);
            }
            if (
                room.aliveCount === 2 &&
                room.playerAlives.every(
                    (v) => v.role === 'zhugong' || v.role === 'neijian'
                )
            ) {
                room.setData('neijian_score_4', 1);
            }
            return true;
        },
    })
);

/** 击杀奖惩 */
game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_role_RewardAndPunish',
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return player === data.killer && player.alive;
        },
        async cost(room, data: DieEvent, context) {
            const { from } = context;
            const to = data.player;
            if (from.role === 'zhugong' && to.role === 'zhongchen') {
                await room.dropCards({
                    player: from,
                    cards: [...from.getHandCards(), ...from.getEquipCards()],
                    source: data,
                    reason: 'punish',
                });
            }
            if (to.role === 'fanzei') {
                const damage = data.getDamage();
                if (damage && damage.reason === 'sixiang.mark.zhuque') {
                    return;
                }
                await room.drawCards({
                    player: from,
                    count: 3,
                    source: data,
                    reason: 'reward',
                });
            }
            return true;
        },
    })
);

/** 胜负判定 */
game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_role_gameover',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.ConfirmRole,
        can_trigger(room, player, data: DieEvent) {
            return (
                (data.player.role === 'zhugong' ||
                    room.playerAlives.every(
                        (v) => v.role === 'zhugong' || v.role === 'zhongchen'
                    ) ||
                    (room.aliveCount === 1 &&
                        room.playerAlives[0].role === 'neijian')) &&
                room.players.every((v) => v.rest === 0)
            );
        },
        async cost(room, data: DieEvent, context) {
            const count = room.playerCount;
            room.players.forEach((v) => {
                v.setProperty('rolePut', CardPut.Up);
            });
            if (data.player.role === 'zhugong') {
                if (
                    room.aliveCount === 1 &&
                    room.playerAlives[0].role === 'neijian'
                ) {
                    room.players.forEach((v) => {
                        if (count !== 6 && count !== 8) return;
                        if (v.role === 'zhugong' || v.role === 'zhongchen') {
                            v.mvp_score.role_rank_score = count === 6 ? 18 : 20;
                        }
                        if (v.role === 'fanzei') {
                            v.mvp_score.role_rank_score =
                                (room.getData<number>('fanzei_score') ?? 0) *
                                (count === 6 ? 9 : 5);
                        }
                        if (v.role === 'neijian') {
                            v.mvp_score.role_rank_score = count === 6 ? 85 : 95;
                        }
                    });
                    await room.gameOver(room.playerAlives, this.name);
                } else {
                    room.players.forEach((v) => {
                        if (count !== 6 && count !== 8) return;
                        if (v.role === 'zhugong' || v.role === 'zhongchen') {
                            v.mvp_score.role_rank_score =
                                room.playerDeads.filter(
                                    (v) => v.role === 'fanzei'
                                ).length * (count === 6 ? 4 : 5);
                        }
                        if (v.role === 'fanzei') {
                            const scores =
                                count === 6
                                    ? [41, 41, 45, 49]
                                    : [43, 43, 45, 48, 51];
                            v.mvp_score.role_rank_score =
                                scores[
                                    room.playerAlives.filter(
                                        (v) => v.role === 'fanzei'
                                    ).length
                                ];
                        }
                        if (v.role === 'neijian') {
                            v.mvp_score.role_rank_score =
                                (count === 6 ? 8 : 9) +
                                (room.getData<number>('neijian_score_1') ?? 0) *
                                    5 +
                                (room.getData<number>('neijian_score_2') ?? 0) *
                                    15;
                        }
                    });
                    await room.gameOver(
                        room.getPlayerByFilter((v) => v.role == 'fanzei', true),
                        this.name
                    );
                }
            } else if (
                room.playerAlives.every(
                    (v) => v.role === 'zhugong' || v.role === 'zhongchen'
                )
            ) {
                room.players.forEach((v) => {
                    if (count !== 6 && count !== 8) return;
                    if (v.role === 'zhugong' || v.role === 'zhongchen') {
                        const scores =
                            count === 6 ? [48, 48, 54] : [49, 49, 53, 57];
                        v.mvp_score.role_rank_score =
                            scores[
                                room.playerDeads.filter(
                                    (v) =>
                                        v.role === 'zhugong' ||
                                        v.role === 'zhongchen'
                                ).length
                            ];
                    }
                    if (v.role === 'fanzei') {
                        v.mvp_score.role_rank_score =
                            v.mvp_score.role_rank_score =
                                (room.getData<number>('fanzei_score') ?? 0) *
                                (count === 6 ? 9 : 5);
                    }
                    if (v.role === 'neijian') {
                        v.mvp_score.role_rank_score =
                            (count === 6 ? 8 : 9) +
                            (room.getData<number>('neijian_score_3') ?? 0) *
                                (count === 6 ? 4 : 5) +
                            (room.getData<number>('neijian_score_4') ?? 0) *
                                (count === 6 ? 14 : 15);
                    }
                });
                await room.gameOver(
                    room.getPlayerByFilter(
                        (v) => v.role === 'zhugong' || v.role === 'zhongchen',
                        true
                    ),
                    this.name
                );
            }
            return true;
        },
    })
);

game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'role.aozhan',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.TurnStartBefore,
        can_trigger(room, player, data) {
            if (!room.options.settings.aozhan) return false;
            if (!room.hasMark('role.aozhan1')) {
                const startTime = room.startMessage.time;
                const now = Date.now();
                if (now - startTime > 20 * 60 * 1000) {
                    return true;
                }
            }
            if (!room.hasMark('role.aozhan2')) {
                const startTime = room.startMessage.time;
                const now = Date.now();
                if (now - startTime > 35 * 60 * 1000) {
                    return true;
                }
            }
            return false;
        },
        async cost(room, data, context) {
            if (!room.hasMark('role.aozhan1')) {
                const startTime = room.startMessage.time;
                const now = Date.now();
                if (now - startTime > 20 * 60 * 1000) {
                    room.setMark('role.aozhan1', true);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'aozhan',
                    });
                    await room.delay(0.3);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'aozhan_bg',
                        data: {
                            show: true,
                            tip: '[color=#ff0000]当对局时间达到30分钟(线上修改为20)的新一回合开始时，所有的【桃】均视为【酒】[/color]；当对局时间达到50分钟(线上修改为35)时的新一回合开始时，每名角色的回合结束后，扣减1点体力（不触发技能）',
                        },
                    });
                    room.broadcast({
                        type: 'MsgChangeBgmAndBg',
                        bg_url: `resources/background/gameBg.jpg`,
                        bgm_url: 'audio/system/aozhan.mp3',
                        bgm_loop: true,
                    });
                }
            }
            if (!room.hasMark('role.aozhan2')) {
                const startTime = room.startMessage.time;
                const now = Date.now();
                if (now - startTime > 35 * 60 * 1000) {
                    room.setMark('role.aozhan2', true);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'aozhan',
                    });
                    await room.delay(0.3);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'aozhan_bg',
                        data: {
                            show: true,
                            tip: '[color=#ff0000]当对局时间达到30分钟(线上修改为20)的新一回合开始时，所有的【桃】均视为【酒】[/color]；[color=#ff0000]当对局时间达到50分钟(线上修改为35)时的新一回合开始时，每名角色的回合结束后，扣减1点体力（不触发技能）[color=#ff0000]',
                        },
                    });
                }
            }
            return true;
        },
    })
);

game_role_rules.addEffect(
    sgs.StateEffect({
        name: 'role.aozhan.30',
        [StateEffectType.Regard_CardData](card, property, source) {
            if (
                property === 'name' &&
                source === 'tao' &&
                card.room.hasMark('role.aozhan1')
            ) {
                return 'jiu';
            }
        },
    })
);

game_role_rules.addEffect(
    sgs.TriggerEffect({
        name: 'role.aozhan.50',
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data: TurnEvent) {
            return room.hasMark('role.aozhan2') && data.player === player;
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.losehp({
                player: from,
                source: data,
                reason: this.name,
                triggerNot: true,
            });
        },
    })
);

export const mode_role = sgs.GameMode({
    name: 'role',
    maxPlayer: 3,
    settings: [],
    rules: game_role_rules,
});

export * from './sixiang';

export * from './selectors';
export * from './generals';
export * from './cards';

export * from './zuobi';

sgs.loadTranslation({
    [game_role_rules.name]: '',
});
