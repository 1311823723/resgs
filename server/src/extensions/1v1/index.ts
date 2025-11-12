import { CardPut } from '../../core/card/card.types';
import { EventData } from '../../core/event/data';
import { EventTriggers } from '../../core/event/triggers';
import { DieEvent } from '../../core/event/types/event.die';
import { PhaseEvent } from '../../core/event/types/event.turn';
import { General } from '../../core/general/general';
import { GamePlayer } from '../../core/player/player';
import { GameRoom } from '../../core/room/room';
import { PriorityType } from '../../core/skill/skill.types';

export const game_1v1_rules = sgs.Skill({
    name: 'game_1v1_rules',
});
game_1v1_rules.addEffect('base_selectors');
game_1v1_rules.addEffect('gamerule_init_handcard');
game_1v1_rules.addEffect('gamerule_judgephase');
game_1v1_rules.addEffect('gamerule_drawphase');
game_1v1_rules.addEffect('gamerule_dropphase');
game_1v1_rules.addEffect('gamerule_mvp');

/** 初始化属性并触发登场后时机 */
async function init_property(
    room: GameRoom,
    player: GamePlayer,
    source: EventData,
    reason: string
) {
    let maxhp = player.head.sourceData.isWars
            ? player.head.hpmax * 2
            : player.head.hpmax,
        hp = player.head.sourceData.isWars
            ? player.head.hp * 2
            : player.head.hp,
        shield = player.head.shield;

    if (hp > maxhp) hp = maxhp;
    player.setProperty('maxhp', maxhp);
    player.setProperty('hp', hp);
    player.setProperty('inthp', hp);
    player.setProperty('shield', shield);
    player.setProperty('kingdom', player.head.kingdom);
    player.setProperty('initHandCard', player.maxhp);

    if (player.head) {
        player.head.setMark('1v1.staged', true);
        for (const skill_name of player.head.skills) {
            if (skill_name.at(0) === '~' && player.role !== 'zhugong') continue;
            await room.addSkill(skill_name, player, {
                source: 'head_general',
                showui: 'default',
                log: false,
            });
        }
    }
    if (player.deputy) {
        player.deputy.setMark('1v1.staged', true);
        for (const skill_name of player.deputy.skills) {
            if (skill_name.at(0) === '~' && player.role !== 'zhugong') continue;
            await room.addSkill(skill_name, player, {
                source: 'deputy_general',
                showui: 'default',
                log: false,
            });
        }
    }

    room.setProperty('ui_1v1', room.ui_1v1 + 1);
    await room.delay(0.1);
}

/** 分配座次和身份 */
game_1v1_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_1v1_AssignRoles',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.AssignRoles,
        can_trigger() {
            return true;
        },
        async cost(room, data, context) {
            const pool = ['xianshou', 'houshou'];
            room.players.forEach((player, i) => {
                player.setProperty('seat', player.seat);
                player.setProperty('general_mode', 'single');
                player.setProperty('camp_mode', 'role');
                player.setProperty('headOpen', true);
                player.setProperty('deputyOpen', true);
                player.setProperty('role', pool[i] ?? 'xianshou');
                player.setProperty('rolePut', CardPut.Up);
            });

            return true;
        },
    })
);

game_1v1_rules.addEffect(
    sgs.TriggerEffect({
        name: 'gamerule_1v1_choose_general',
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
                                selecte_type: '1v1',
                                windowOptions: {
                                    id: context.windowId,
                                    buttons: ['confirm'],
                                },
                                // data_1v1: datas,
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
                },
            };
        },
        async cost(room, data, context) {
            const names = sgs.utils.shuffle(room.generalNames).slice();
            room.generalArea.shuffle();
            if (names.length < 12) {
                await room.gameOver([], 'InsufficientQuantityGeneral');
                return;
            }
            const generals: string[] = names.slice(0, 12);
            const selectable = generals.map((v) => {
                const gs = room.getGeneralByName(v);
                const id = gs[sgs.utils.randomInt(0, gs.length - 1)].id;
                return id;
            });
            const datas = {
                type: '1v1',
                selectable,
                xianshou: [],
                houshou: [],
            };
            const window = room.window({
                create: true,
                data: datas as any,
                options: {
                    title: '@1v1choosegeneral',
                    prompt: '@1v1wait',
                },
            });
            await room.delay(2);

            const xianshou = room.players[0];
            const houshou = room.players[1];

            const choose: [GamePlayer, number][] = [
                [xianshou, 1],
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
                        title: '@1v1choosegeneral',
                        timebar: room.options.chooseGeneralTIme,
                        prompt: {
                            text: '@1v1choose_prompt',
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
                    if (current.seat === 1) {
                        datas.xianshou.push(general.id);
                    } else {
                        datas.houshou.push(general.id);
                    }
                    lodash.remove(context.generals, (g) => g === general.id);
                });
            }

            for (const player of room.players) {
                if (player.seat === 1) {
                    player.setMark('1v1_generals', datas.xianshou);
                } else {
                    player.setMark('1v1_generals', datas.houshou);
                }
            }
            room.window({
                data: datas as any,
                options: {
                    id: window,
                    title: '@1v1choosegeneral',
                    timebar: room.options.chooseGeneralTIme,
                    prompt: '@1v1choose_complete',
                },
            });
            await room.delay(1.5);
            room.setProperty('ui_1v1', room.ui_1v1 + 1);

            room.window({
                close: true,
                options: {
                    id: window,
                },
            });

            //双方同时选择登场武将
            const reqs = await room.doRequestAll(
                room.players.map((player) => {
                    const selectable = player.getMark('1v1_generals');
                    return {
                        player,
                        get_selectors: {
                            selectorId: this.getSelectorName('choose'),
                            context: {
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
            });

            if (room.options.settings.zuobi) {
                await room.addSkill('debug.zuobi', undefined, {
                    source: 'debug',
                    showui: 'other',
                    log: false,
                });
            }

            for (const player of room.sortResponse()) {
                await init_property(room, player, data, this.name);
            }

            return true;
        },
    })
);

game_1v1_rules.addEffect(
    sgs.TriggerEffect({
        name: 'gamerule_1v1_state_onstart',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.GameStarted,
        can_trigger() {
            return true;
        },
        async cost(room, data, context) {
            for (const player of room.sortResponse()) {
                await room.trigger(
                    EventTriggers.OnStaged,
                    room.createEventData(sgs.DataType.TurnEvent, {
                        player,
                        stage_generals: [player.head],
                        source: data,
                        reason: this.name,
                    })
                );
            }

            return true;
        },
    })
);

game_1v1_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_1v1_gameover',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.ConfirmRole,
        can_trigger(room, player, data: DieEvent) {
            const generals = room.getGenerals(
                data.player.getMark<string[]>('1v1_generals') ?? []
            );
            let death = 0;
            generals.forEach((v) => {
                if (v && v.getMark('1v1.staged')) {
                    death++;
                }
            });
            if (death >= 3) return true;
        },
        async cost(room, data: DieEvent, context) {
            await room.gameOver(
                room.players.filter((v) => v !== data.player),
                this.name
            );
        },
    })
);

game_1v1_rules.addEffect(
    sgs.TriggerEffect({
        name: 'game_1v1_switch_general',
        priorityType: PriorityType.GlobalRule,
        trigger: EventTriggers.DieEnd,
        can_trigger(room, player, data: DieEvent) {
            return data.player.death && data.player.rest === 0;
        },
        getSelectors(room, context) {
            return {
                choose: () => {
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
                                    return (
                                        !item.getMark('1v1.staged') &&
                                        !item.getMark('1v1.liufang')
                                    );
                                },
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '请选择一张没登场过的武将牌',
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
        async cost(room, data: DieEvent, context) {
            const player = data.player;
            const selectable = player.getMark('1v1_generals');
            const req = await room.doRequest({
                player,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context: {
                        generals: selectable,
                    },
                },
            });
            const general: General =
                req.result.results.general.result.at(0) ??
                room.getGeneral('default.shibingn');

            const effect = await room.addEffect('1v1rule.delay');
            effect.setData('target', player);
            effect.setData('general', general);
        },
    })
);

/** 第一个回合少摸一张牌 */
game_1v1_rules.addEffect(
    sgs.TriggerEffect({
        priorityType: PriorityType.Rule,
        trigger: EventTriggers.DrawPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return room.turnCount === 1 && data.executor === player;
        },
        async cost(room, data: PhaseEvent, context) {
            data.ratedDrawnum--;
            return true;
        },
    })
);

export const rule_1v1_delay = sgs.TriggerEffect({
    name: '1v1rule.delay',
    trigger: EventTriggers.AllEventEnd,
    priorityType: PriorityType.GlobalRule,
    can_trigger(room, player, data) {
        return (
            this.getData<GamePlayer>('target') &&
            this.getData<General>('general')
        );
    },
    async effect(room, data, context) {
        const player = this.getData<GamePlayer>('target');
        const general = this.getData<General>('general');
        if (player && general) {
            player.setProperty('death', false);
            room.broadcast({
                type: 'MsgPlayFaceAni',
                player: player.playerId,
                ani: 'fuhuo',
            });
            await room.delay(1);
            room.generalArea.remove([general]);
            player.handArea.add([general]);

            player.setProperty('_head', general.id);
            await init_property(room, player, data, this.name);
            await room.drawCards({
                player,
                count: player.maxhp,
                source: data,
                reason: this.name,
                triggerNot: true,
            });
            await room.trigger(
                EventTriggers.OnStaged,
                room.createEventData(sgs.DataType.TurnEvent, {
                    player,
                    stage_generals: [player.head],
                    source: data,
                    reason: this.name,
                })
            );
        }
        await this.removeSelf();
    },
});

export const mode_1v1 = sgs.GameMode({
    name: '1v1',
    maxPlayer: 2,
    settings: [],
    rules: game_1v1_rules,
});

export * from './generals';
export * from './cards';

sgs.loadTranslation({
    [game_1v1_rules.name]: '',
    ['@1v1choosegeneral']: '选择武将牌',
    ['@1v1wait']: '等待选将',
    ['@1v1choose_prompt']: '等待{0}选择{1}张武将牌',
    ['@1v1choose_complete']: '选择完成',
});
