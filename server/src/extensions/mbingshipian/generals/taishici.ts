import { VirtualCardData } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { MoveCardEvent } from '../../../core/event/types/event.move';
import { PhaseEvent } from '../../../core/event/types/event.turn';
import {
    PreUseCardData,
    UseCardEvent,
} from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { SkillTag } from '../../../core/skill/skill.types';

export const taishici = sgs.General({
    name: 'shi.taishici',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const hanzhan = sgs.Skill({
    name: 'shi.taishici.hanzhan',
});

hanzhan.addEffect(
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
                            prompt: `酣战：你可以选择一名其他角色，与其依次摸牌然后视为对他使用一张【决斗】`,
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
            const x = from.getMark<number>('hanzhan.x') ?? 0;
            //体力上限
            if (x === 0) {
                await room.drawCards({
                    player: from,
                    count: Math.min(3, from.maxhp - from.getHandCards().length),
                    source: data,
                    reason: this.name,
                });
                await room.drawCards({
                    player: target,
                    count: Math.min(
                        3,
                        target.maxhp - target.getHandCards().length
                    ),
                    source: data,
                    reason: this.name,
                });
            }
            //当前体力值
            if (x === 1) {
                await room.drawCards({
                    player: from,
                    count: Math.min(3, from.hp - from.getHandCards().length),
                    source: data,
                    reason: this.name,
                });
                await room.drawCards({
                    player: target,
                    count: Math.min(
                        3,
                        target.hp - target.getHandCards().length
                    ),
                    source: data,
                    reason: this.name,
                });
            }
            //已损失体力值
            if (x === 2) {
                await room.drawCards({
                    player: from,
                    count: Math.min(
                        3,
                        from.losshp - from.getHandCards().length
                    ),
                    source: data,
                    reason: this.name,
                });
                await room.drawCards({
                    player: target,
                    count: Math.min(
                        3,
                        target.losshp - target.getHandCards().length
                    ),
                    source: data,
                    reason: this.name,
                });
            }
            //存活人数
            if (x === 3) {
                await room.drawCards({
                    player: from,
                    count: Math.min(
                        3,
                        room.aliveCount - from.getHandCards().length
                    ),
                    source: data,
                    reason: this.name,
                });
                await room.drawCards({
                    player: target,
                    count: Math.min(
                        3,
                        room.aliveCount - target.getHandCards().length
                    ),
                    source: data,
                    reason: this.name,
                });
            }

            const juedou = room.createVirtualCardByNone('juedou');
            juedou.custom.method = 1;
            await room.usecard({
                from,
                targets: [target],
                card: juedou,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const zhanlie = sgs.Skill({
    name: 'shi.taishici.zhanlie',
});

zhanlie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.TurnStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            const x = from.getMark<number>('zhanlie.x') ?? 0;
            if (x === 0) {
                from.setMark('mark.zhanlie', [0, from.range], {
                    visible: true,
                    link: '/',
                });
            }
            if (x === 1) {
                from.setMark('mark.zhanlie', [0, from.hp], {
                    visible: true,
                    link: '/',
                });
            }
            if (x === 2) {
                from.setMark('mark.zhanlie', [0, from.losshp], {
                    visible: true,
                    link: '/',
                });
            }
            if (x === 3) {
                from.setMark('mark.zhanlie', [0, room.aliveCount], {
                    visible: true,
                    link: '/',
                });
            }
            return true;
        },
    })
);

zhanlie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            if (
                this.isOwner(player) &&
                player.getMark('mark.zhanlie.lie', 0) < 6
            ) {
                const mark = player.getMark('mark.zhanlie') as [number, number];
                return (
                    mark &&
                    mark[0] < mark[1] &&
                    data.has_filter(
                        (d, c) =>
                            c.name === 'sha' &&
                            c.area === room.discardArea &&
                            d.toArea === room.discardArea
                    )
                );
            }
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const mark = from.getMark('mark.zhanlie') as [number, number];
            if (mark) {
                const cards = data.getCards(
                    (d, c) =>
                        c.name === 'sha' &&
                        c.area === room.discardArea &&
                        d.toArea === room.discardArea
                );
                const count = Math.min(cards.length, mark[1] - mark[0]);
                const current = from.getMark<number>('mark.zhanlie.lie') ?? 0;
                from.setMark('mark.zhanlie.lie', current + count, {
                    visible: true,
                });
                mark[0] += count;
                from.setMark('mark.zhanlie', mark, {
                    visible: true,
                    link: '/',
                });
            }
            return true;
        },
    })
);

zhanlie.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseEnd,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                target_limit: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardTimesLimit: true,
                            }),
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            return await room.preUseCard({
                from,
                card: room.createVirtualCardByNone('sha'),
                source: data,
                reason: this.name,
                targetSelector: {
                    selectorId: this.getSelectorName('target_limit'),
                    context,
                },
                reqOptions: {
                    prompt: '@zhanlie',
                    thinkPrompt: this.name,
                    showMainButtons: true,
                    canCancle: true,
                },
                useNow: false,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const lie = from.getMark<number>('mark.zhanlie.lie') ?? 0;
            const count = Math.floor(lie / 3);
            from.removeMark('mark.zhanlie.lie');
            const use = context.choose as PreUseCardData;
            const effect = await room.addEffect('zhanlie.delay', from);
            if (effect) {
                effect.setData('data', use.used);
                effect.setData('count', count);
            }
            await use.handleUse();
        },
    })
);

export const zhanlie_delay = sgs.TriggerEffect({
    name: 'zhanlie.delay',
    trigger: [
        EventTriggers.CardBeUse,
        EventTriggers.BecomeTargeted,
        EventTriggers.UseCardEnd3,
    ],
    can_trigger(room, player, data: UseCardEvent) {
        if (this.isOwner(player) && this.getData('data') === data) {
            if (data.trigger === EventTriggers.CardBeUse) return true;
            if (data.trigger === EventTriggers.BecomeTargeted)
                return this.getData('zhanlie3');
            if (data.trigger === EventTriggers.UseCardEnd3)
                return this.getData('zhanlie4');
        }
    },
    getSelectors(room, context) {
        const skill = this;
        return {
            choose: () => {
                const count = context.count;
                const targets = context.targets.at(0);
                return {
                    selectors: {
                        option: room.createChooseOptions({
                            step: 1,
                            count: 1,
                            selectable: context.handles,
                        }),
                    },
                    options: {
                        canCancle: true,
                        prompt: `战烈：请选择一项`,
                        showMainButtons: false,
                    },
                };
            },
            choose_target: () => {
                const from = context.from;
                const sha = context.sha as VirtualCardData;
                const targets = context.targets;
                return {
                    selectors: {
                        player: room.createChoosePlayer({
                            step: 1,
                            count: 1,
                            filter(item, selected) {
                                return (
                                    sha &&
                                    !targets.includes(item) &&
                                    from.canUseCard(sha, [item], skill.name, {
                                        excluesCardTimesLimit: true,
                                    })
                                );
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: true,
                        prompt: `战烈：请选择一名角色也成为【杀】的目标`,
                        thinkPrompt: this.name,
                    },
                };
            },
            choose_card: () => {
                const target = context.targets.at(0);
                return {
                    selectors: {
                        card: room.createDropCards(target, {
                            step: 1,
                            count: 1,
                            selectable: target.getSelfCards(),
                        }),
                    },
                    options: {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `战烈：你需要弃置一张牌，否则不能响应【杀】`,
                        thinkPrompt: this.name,
                    },
                };
            },
        };
    },
    async effect(room, data: UseCardEvent, context) {
        const { from } = context;
        if (data.trigger === EventTriggers.CardBeUse) {
            const count = this.getData<number>('count') ?? 0;
            const handles: string[] = [
                'zhanlie.target',
                'zhanlie.damage',
                'zhanlie.response',
                'zhanlie.draw',
            ];
            const results: string[] = [];
            for (let i = 0; i < count; i++) {
                context.handles = handles;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                if (req.result.cancle) break;
                const result = room.getResult(req, 'option').result as string[];
                result.forEach((v) => {
                    const index = handles.findIndex((h) => h === v);
                    if (index > -1) {
                        handles[index] = '!' + handles[index];
                        results.push(v);
                    }
                });
            }
            if (results.includes('zhanlie.target')) {
                context.sha = data.card;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_target'),
                        context,
                    },
                });
                const target = room.getResultPlayers(req).at(0);
                if (target) {
                    await data.becomTarget([target]);
                }
            }
            if (results.includes('zhanlie.damage')) {
                data.baseDamage++;
            }
            if (results.includes('zhanlie.response')) {
                this.setData('zhanlie3', true);
            }
            if (results.includes('zhanlie.draw')) {
                this.setData('zhanlie4', true);
            }
        }
        if (data.trigger == EventTriggers.BecomeTargeted) {
            const target = data.current.target;
            if (target) {
                context.targets = [target];
                const req = await room.doRequest({
                    player: target,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose_card'),
                        context,
                    },
                });
                const cards = room.getResultCards(req);
                const drop = await room.dropCards({
                    player: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
                if (!drop) {
                    await data.targetCantResponse([target]);
                }
            }
        }
        if (data.trigger === EventTriggers.UseCardEnd3) {
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        }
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

export const zhenfeng = sgs.Skill({
    name: 'shi.taishici.zhenfeng',
});

zhenfeng.addEffect(
    sgs.TriggerEffect({
        assets: [
            {
                url: 'animation/generlas/shitaishici/SS_taishici_jineng.json',
                type: 'SPINE',
            },
            {
                url: 'resources/room/cc_ani/shitaishici_skill.lh',
                type: 'HIERARCHY',
            },
        ],
        tag: [SkillTag.Limit],
        exclues_limitAni: true,
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `是否发动技能：振锋`,
                    });
                },
                choose1: () => {
                    const options = ['zhenfeng.recover', 'zhenfeng.update'];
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
                            prompt: `振锋：请选择一项`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose2: () => {
                    const options = [
                        'hanzhan.hp',
                        'hanzhan.losshp',
                        'hanzhan.alive',
                    ];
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
                            prompt: `振锋：请为“酣战”选择修改的X值`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose3: () => {
                    const options = [
                        'zhanlie.hp',
                        'zhanlie.losshp',
                        'zhanlie.alive',
                    ];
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
                            prompt: `振锋：请为“战烈”选择修改的X值`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const req1 = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose1'),
                    context,
                },
            });
            if (req1.result.cancle) return false;
            const result1 = room.getResult(req1, 'option').result.at(0);
            if (result1 === 'zhenfeng.recover') {
                return result1;
            }
            if (result1 === 'zhenfeng.update') {
                const req2 = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose2'),
                        context,
                    },
                });
                const result2 = room.getResult(req2, 'option').result.at(0);
                const req3 = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose3'),
                        context,
                    },
                });
                const result3 = room.getResult(req3, 'option').result.at(0);
                return [result2, result3];
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            const choose = context.choose;
            if (typeof choose === 'string') {
                if (choose === 'zhenfeng.recover') {
                    await room.recoverhp({
                        player: from,
                        number: 2,
                        source: data,
                        reason: this.name,
                    });
                }
                room.broadcast({
                    type: 'MsgPlayGlobalAni',
                    ani: 'shitaishici_skill',
                    data: {
                        state: 2,
                    },
                });
                await room.delay(3);
                from.updateGeneralAsset(
                    this.skill?.sourceGeneral,
                    'generals/taishici/shi.taishici/image3.png'
                );
            } else if (Array.isArray(choose)) {
                const hanzhan = choose.at(0);
                const zhanlie = choose.at(1);
                if (hanzhan) {
                    from.setMark(`mark.${hanzhan}`, true, { visible: true });
                }
                if (zhanlie) {
                    from.setMark(`mark.${zhanlie}`, true, { visible: true });
                }
                if (hanzhan === 'hanzhan.hp') {
                    from.setMark('hanzhan.x', 1);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'shitaishici_skill',
                        data: {
                            state: 4,
                        },
                    });
                    await room.delay(3);
                    from.updateGeneralAsset(
                        this.skill?.sourceGeneral,
                        'generals/taishici/shi.taishici/image5.png'
                    );
                }
                if (hanzhan === 'hanzhan.losshp') {
                    from.setMark('hanzhan.x', 2);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'shitaishici_skill',
                        data: {
                            state: 3,
                        },
                    });
                    await room.delay(3);
                    from.updateGeneralAsset(
                        this.skill?.sourceGeneral,
                        'generals/taishici/shi.taishici/image2.png'
                    );
                }
                if (hanzhan === 'hanzhan.alive') {
                    from.setMark('hanzhan.x', 3);
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'shitaishici_skill',
                        data: {
                            state: 5,
                        },
                    });
                    await room.delay(3);
                    from.updateGeneralAsset(
                        this.skill?.sourceGeneral,
                        'generals/taishici/shi.taishici/image4.png'
                    );
                }
                if (!hanzhan) {
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'shitaishici_skill',
                        data: {
                            state: 2,
                        },
                    });
                    await room.delay(3);
                    from.updateGeneralAsset(
                        this.skill?.sourceGeneral,
                        'generals/taishici/shi.taishici/image3.png'
                    );
                }
                if (zhanlie === 'zhanlie.hp') {
                    from.setMark('zhanlie.x', 1);
                }
                if (zhanlie === 'zhanlie.losshp') {
                    from.setMark('zhanlie.x', 2);
                }
                if (zhanlie === 'zhanlie.alive') {
                    from.setMark('zhanlie.x', 3);
                }
            }
        },
    })
);

taishici.addSkill(hanzhan);
taishici.addSkill(zhanlie);
taishici.addSkill(zhenfeng);

sgs.loadTranslation({
    ['mark.zhanlie']: '战烈',
    ['mark.zhanlie.lie']: '烈',
    ['@zhanlie']: '战烈：你可以视为使用一张【杀】，请选择此【杀】的目标',
    ['zhanlie.target']: '目标+1',
    ['zhanlie.damage']: '伤害+1',
    ['zhanlie.response']: '弃置一张牌可响应',
    ['zhanlie.draw']: '结算后摸两张牌',
    ['zhenfeng.recover']: '回复2点体力',
    ['zhenfeng.update']: '修改酣战和战烈',
    ['hanzhan.hp']: '当前体力值',
    ['hanzhan.losshp']: '已损失体力值',
    ['hanzhan.alive']: '存活角色数',
    ['zhanlie.hp']: '当前体力值',
    ['zhanlie.losshp']: '已损失体力值',
    ['zhanlie.alive']: '存活角色数',
    ['mark.hanzhan.hp']: '酣战[当前体力值]',
    ['mark.hanzhan.losshp']: '酣战[已损失体力值]',
    ['mark.hanzhan.alive']: '酣战[存活角色数]',
    ['mark.zhanlie.hp']: '战烈[当前体力值]',
    ['mark.zhanlie.losshp']: '战烈[已损失体力值]',
    ['mark.zhanlie.alive']: '战烈[存活角色数]',
});
