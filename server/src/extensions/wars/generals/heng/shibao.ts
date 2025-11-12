import {
    CardNumber,
    CardPut,
    CardSubType,
    CardSuit,
    CardType,
    VirtualCardData,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { OpenEvent } from '../../../../core/event/types/event.state';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { GameRoom } from '../../../../core/room/room';
import { MoveCardReason } from '../../../../core/room/room.types';
import {
    StateEffectType,
    TriggerEffectContext,
} from '../../../../core/skill/skill.types';

export const shibao = sgs.General({
    name: 'xl.shibao',
    kingdom: 'jin',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

const yuanliang_effect = {
    sha: {
        'yuanliang.sha.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
    },
    tao: {
        'yuanliang.tao.recover': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseRecover++;
        },
    },
    shunshouqianyang: {
        'yuanliang.shunshouqianyang.card': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.choose_count = 2;
        },
    },

    guohechaiqiao: {
        'yuanliang.guohechaiqiao.card': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.choose_count = 2;
        },
    },

    juedou: {
        'yuanliang.juedou.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
        'yuanliang.juedou.play': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.yuanliang_effect = 2;
        },
    },
    nanmanruqin: {
        'yuanliang.nanmanruqin.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
        'yuanliang.nanmanruqin.play': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.yuanliang_effect = 2;
        },
    },
    wanjianqifa: {
        'yuanliang.wanjianqifa.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
        'yuanliang.wanjianqifa.play': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.yuanliang_effect = 2;
        },
    },
    huogong: {
        'yuanliang.huogong.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
        'yuanliang.huogong.drop': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.drop_count = 2;
        },
        'yuanliang.huogong.show': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.show_count = 2;
        },
    },
    jiedaosharen: {
        'yuanliang.jiedaosharen.use': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.yuanliang_effect = 2;
        },
    },
    zhijizhibi: {
        'yuanliang.zhijizhibi.effect': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.yuanliang_effect = 2;
        },
    },
    yuanjiaojingong: {
        'yuanliang.yuanjiaojingong.target_draw': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.target_draw = 2;
        },
        'yuanliang.yuanjiaojingong.self_draw': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.self_draw = 4;
        },
    },
    huoshaolianying: {
        'yuanliang.huoshaolianying.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
    },
    shuiyanqijun: {
        'yuanliang.shuiyanqijun.damage': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.baseDamage++;
        },
        'yuanliang.shuiyanqijun.option': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.choose_count = 2;
        },
    },
    lulitongxin: {
        'yuanliang.lulitongxin.draw_count': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.draw_count = 2;
        },
    },
    chiling: {
        'yuanliang.chiling.option': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.choose_count = 2;
        },
        'yuanliang.chiling.drop': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.drop_count = 2;
        },
        'yuanliang.chiling.open': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.yuanliang_effect = 2;
        },
        'yuanliang.chiling.lose': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.lose_count = 2;
        },
        'yuanliang.chiling.draw': async (
            room: GameRoom,
            data: UseCardEvent,
            context: TriggerEffectContext
        ) => {
            data.data.draw_count = 2;
        },
    },
};

sgs.loadTranslation({
    ['yuanliang.sha.damage']: '伤害值+1',
    ['yuanliang.tao.recover']: '回复值+1',
    ['yuanliang.shunshouqianyang.card']:
        '获得牌数改为[color=#ff0000]两[/color]张',
    ['yuanliang.guohechaiqiao.card']: '弃置牌数改为[color=#ff0000]两[/color]张',
    ['yuanliang.juedou.damage']: '伤害值+1',
    ['yuanliang.juedou.play']: '需要连续打出[color=#ff0000]两[/color]张【杀】',
    ['yuanliang.nanmanruqin.damage']: '伤害值+1',
    ['yuanliang.nanmanruqin.play']:
        '需要连续打出[color=#ff0000]两[/color]张【杀】',
    ['yuanliang.wanjianqifa.damage']: '伤害值+1',
    ['yuanliang.wanjianqifa.play']:
        '需要连续打出[color=#ff0000]两[/color]张【闪】',
    ['yuanliang.huogong.damage']: '伤害值+1',
    ['yuanliang.huogong.show']: '展示[color=#ff0000]两[/color]张手牌',
    ['yuanliang.huogong.drop']: '弃置[color=#ff0000]两[/color]张牌造成伤害',
    ['yuanliang.jiedaosharen.use']:
        '需要连续使用[color=#ff0000]两[/color]张【杀】',
    ['yuanliang.zhijizhibi.effect']:
        '观看[color=#ff0000]两[/color]张暗置武将牌',
    ['yuanliang.yuanjiaojingong.target_draw']:
        '目标摸[color=#ff0000]2[/color]张牌',
    ['yuanliang.yuanjiaojingong.self_draw']:
        '自己摸[color=#ff0000]4[/color]张牌',
    ['yuanliang.huoshaolianying.damage']: '伤害值+1',
    ['yuanliang.shuiyanqijun.damage']: '伤害值+1',
    ['yuanliang.shuiyanqijun.option']:
        '需要同时选择[color=#ff0000]两[/color]项执行',
    ['yuanliang.lulitongxin.draw_count']:
        '若已横置则改为摸[color=#ff0000]两[/color]张牌',
    ['yuanliang.chiling.option']: '需要同时选择[color=#ff0000]两[/color]项执行',
    ['yuanliang.chiling.drop']: '弃置装备牌改为[color=#ff0000]两[/color]张',
    ['yuanliang.chiling.open']: '明置武将牌改为[color=#ff0000]两[/color]张',
    ['yuanliang.chiling.lose']: '失去体力改为[color=#ff0000]2[/color]点',
    ['yuanliang.chiling.draw']:
        '明置武将牌的摸牌数改为[color=#ff0000]2[/color]',
});

export const yuanliang = sgs.Skill({
    name: 'xl.shibao.yuanliang',
});

yuanliang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardBefore2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.filter(
                    (d) =>
                        d.player === player && d.reason === MoveCardReason.Draw
                ).length > 0 &&
                data.reason !== this.name
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const cards = context.cards;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
                        },
                        options: {
                            showMainButtons: true,
                            canCancle: false,
                            prompt: `远量：请移存一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const cards = data.getCards(
                (v) => v.player === from && v.reason === MoveCardReason.Draw
            );
            await data.cancle(cards);
            return await room.drawCards({
                player: from,
                count: cards.length + 1,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = (context.cost as MoveCardEvent)
                .getCards((v) => true)
                .filter((v) => v.area === from.handArea);
            if (cards.length) {
                context.cards = cards;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const results = room.getResultCards(req);
                await room.removeCard({
                    player: from,
                    cards: results,
                    puttype: CardPut.Up,
                    source: data,
                    reason: this.name,
                    skill: this,
                });
            }
        },
    })
);

yuanliang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardEvent) {
            if (
                this.isOwner(player) &&
                data.from &&
                data.from === player &&
                data.targetCount === 1 &&
                data.targets[0] !== player &&
                data.card &&
                data.card.number >= CardNumber.A &&
                data.card.number <= CardNumber.K &&
                (data.card.type === CardType.Basic ||
                    data.card.subtype === CardSubType.InstantScroll)
            ) {
                const phase = room.getCurrentPhase();
                if (phase.isOwner(player, Phase.Play)) {
                    const yuanliang = yuanliang_effect[data.card.name];
                    if (yuanliang && Object.keys(yuanliang).length > 0) {
                        const uses = room.getHistorys(
                            sgs.DataType.UseSkillEvent,
                            (v) => v.use_skill === this,
                            phase
                        );
                        return uses.length < 1;
                    }
                }
            }
        },
        context(room, player, data: UseCardEvent) {
            return {
                number: data.card.number,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const number = context.number;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: room.getReserveUpCards(),
                                filter(item, selected) {
                                    return item.number === number;
                                },
                            }),
                        },
                        options: {
                            showMainButtons: true,
                            canCancle: true,
                            prompt: `远量：你可弃置后备区的一张${number}点数的牌，修改你使用的牌的描述`,
                        },
                    };
                },
                declare_card: () => {
                    const vcards: VirtualCardData[] = context.vcards;
                    return {
                        selectors: {
                            card: room.createChooseVCard({
                                step: 1,
                                count: 1,
                                selectable: vcards,
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '远量',
                                    timebar: room.responseTime,
                                    prompt: '远量：请选择一个修改方法',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: `远量`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: UseCardEvent, context) {
            const { from } = context;
            const yuanliang = yuanliang_effect[data.card.name];
            if (yuanliang) {
                if (yuanliang && Object.keys(yuanliang).length > 0) {
                    const keys = Object.keys(yuanliang);
                    const vcards: VirtualCardData[] = [];
                    keys.forEach((v) => {
                        vcards.push(
                            ...room.createVData(
                                {
                                    id: v,
                                    name: data.card.name,
                                    custom: { label: v },
                                },
                                false
                            )
                        );
                    });
                    context.vcards = vcards;
                    const req = await room.doRequest({
                        player: from,
                        get_selectors: {
                            selectorId: this.getSelectorName('declare_card'),
                            context,
                        },
                    });
                    const result = room
                        .getResult(req, 'card')
                        .result.at(0) as VirtualCardData;
                    if (result.id) {
                        await yuanliang[result.id]?.(room, data, context);
                    }
                }
            }
        },
    })
);

export const zaoshi = sgs.Skill({
    name: 'xl.shibao.zaoshi',
});

zaoshi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.Opened,
        can_trigger(room, player, data: OpenEvent) {
            if (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.generals.includes(this.skill.sourceGeneral)
            ) {
                const open = room.getHistorys(
                    sgs.DataType.OpenEvent,
                    (v) =>
                        v !== data &&
                        v.generals.includes(this.skill.sourceGeneral)
                );
                return open.length < 1;
            }
        },
        context(room, player, data) {
            const handles: string[] = ['confirm'];
            const kindoms: string[] = [];
            room.generals.forEach((v) => {
                if (
                    !v.isDual() &&
                    !kindoms.includes(v.kingdom) &&
                    v.kingdom !== 'none' &&
                    v.kingdom !== 'ye'
                ) {
                    kindoms.push(v.kingdom);
                }
            });
            const ban = room.getData('ban_country');
            if (ban) {
                lodash.remove(kindoms, (v) => v === ban);
            }
            handles.push(...kindoms);
            return {
                handles,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const effect = this;
                    const selectable = context.handles;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [0, 1],
                                filter(item, selected) {
                                    return item.kingdom !== 'none';
                                },
                            }),
                            option: room.createChooseOptions({
                                step: 2,
                                count: 1,
                                selectable,
                                filter(item, selected) {
                                    if (item === 'confirm') {
                                        return (
                                            this.selectors['player'].result
                                                .length > 0
                                        );
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '`造势：你可以声明一个势力(或选择一名玩家声明他的势力)，该势力成为大势力时改为你为唯一大势力',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, targets } = context;
            const result = context.req_result.results.option.result as string[];
            let kindom: string;
            if (result.includes('confirm')) {
                const target = targets.at(0);
                if (target) {
                    kindom = target._kingdom;
                }
            } else {
                kindom = result.at(0);
            }
            if (kindom) {
                from.setMark(`shibao.zaoshi.kindom`, kindom);
                from.setMark(
                    `mark.shibao.zaoshi`,
                    kindom.includes('ye') ? 'ye' : kindom,
                    {
                        visible: true,
                    }
                );
                await room.addEffect('shibao.zaozhi.delay', from);
                return true;
            }
        },
    })
);

export const shibao_zaoshi_delay = sgs.StateEffect({
    name: 'shibao.zaozhi.delay',
    [StateEffectType.Regard_OnlyBig_Fixed](from, result) {
        if (this.isOwner(from)) {
            const kindom = from.getMark<string>('shibao.zaoshi.kindom');
            return result && result.includes(kindom);
        }
    },
});

shibao.addSkill(yuanliang);
shibao.addSkill(zaoshi);

sgs.loadTranslation({
    ['mark.shibao.zaoshi']: '造势',
});
