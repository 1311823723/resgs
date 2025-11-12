import { GameCard } from '../../../core/card/card';
import { EventTriggers } from '../../../core/event/triggers';
import { DamageEvent } from '../../../core/event/types/event.damage';
import { DieEvent, DyingEvent } from '../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../core/event/types/event.move';
import { PhaseEvent } from '../../../core/event/types/event.turn';
import {
    UseCardEvent,
    UseCardToCardEvent,
    UseEvent,
} from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { GamePlayer } from '../../../core/player/player';
import { TriggerEffect } from '../../../core/skill/effect';
import { Skill } from '../../../core/skill/skill';
import { SkillTag, StateEffectType } from '../../../core/skill/skill.types';

export const weiyan = sgs.General({
    name: 'shi.weiyan',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const zhuangshi = sgs.Skill({
    name: 'shi.weiyan.zhuangshi',
});

zhuangshi.addEffect(
    sgs.TriggerEffect({
        assets: [
            {
                url: 'animation/generlas/zhongao/SS_ShiWeiYanSkill.json',
                type: 'SPINE',
            },
            {
                url: 'resources/room/cc_ani/shiweiyan_skill.lh',
                type: 'HIERARCHY',
            },
        ],
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose_card: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: [1, -1],
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `壮誓：你可以弃置任意张手牌此阶段使用的前等量张牌无距离限制且不能被响应`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose_hp: () => {
                    const from = context.from;
                    const hps: string[] = [];
                    for (let i = 1; i <= from.hp; i++) {
                        hps.push(i.toString());
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: hps,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `壮誓：你可以任意点体力，此阶段使用的前等量张牌不计入次数`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const req_card = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose_card'),
                    context,
                },
            });
            const cards = room.getResultCards(req_card);
            const req_hp = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose_hp'),
                    context,
                },
            });
            const hp =
                Number(room.getResult(req_hp, 'option').result.at(0)) ?? 0;

            if (cards.length || hp > 0) {
                return {
                    cards,
                    hp,
                };
            } else {
                const zhongao = room.skills.find(
                    (v) => v.player === from && v.name === 'shi.weiyan.zhongao'
                );
                if (zhongao && zhongao.check()) {
                    zhongao.setInvalids(this.name);
                    await this.skill?.removeSelf();
                    await room.addSkill('shi.weiyan.kunfen', from, {
                        source: this.name,
                        showui: 'default',
                    });
                    await room.recoverhp({
                        player: from,
                        number: 2,
                        source: data,
                        reason: this.name,
                    });
                    await room.drawCards({
                        player: from,
                        count: 2,
                        source: data,
                        reason: this.name,
                    });
                    room.broadcast({
                        type: 'MsgPlayGlobalAni',
                        ani: 'shiweiyan_skill',
                        data: {
                            state: 'error',
                        },
                        audio: 'generals/weiyan/shi.weiyan/zhongao4.mp3',
                    });
                    await room.delay(4);
                    from.updateGeneralAsset(
                        this.skill?.sourceGeneral,
                        'generals/weiyan/shi.weiyan/shi.weiyan2/image.png'
                    );
                    zhongao.setInvalids(this.name);
                }
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            const choose = context.choose as { cards: GameCard[]; hp: number };
            const mark = from.getMark<number[]>('mark.zhuangshi') ?? [0, 0];
            if (choose.cards.length) {
                const drop = await room.dropCards({
                    player: from,
                    cards: choose.cards,
                    source: data,
                    reason: this.name,
                });
                if (drop) {
                    const count = drop.getMoveCount();
                    if (count > 0) mark[0] = count;
                }
            }
            if (choose.hp > 0) {
                await room.losehp({
                    player: from,
                    number: choose.hp,
                    source: data,
                    reason: this.name,
                });
                mark[1] = choose.hp;
            }

            if (mark.some((v) => v > 0)) {
                from.setMark('mark.zhuangshi', mark, {
                    visible: true,
                });
                from.setMark('mark.zhuangshi2', mark);
                await room.addEffect('zhuangshi.delay1', from);
                await room.addEffect('zhuangshi.delay2', from);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.PlayPhaseEnd,
                priority: 'after',
                async on_exec(room, data) {
                    this.player.removeMark('mark.zhuangshi');
                    this.player.removeMark('mark.zhuangshi2');
                },
            },
            {
                trigger: EventTriggers.onLose,
                priority: 'after',
                async on_exec(room, data) {
                    this.player.removeMark('mark.zhuangshi');
                    this.player.removeMark('mark.zhuangshi2');
                },
            },
        ],
    })
);

export const zhuangshi_delay1 = sgs.StateEffect({
    name: 'zhuangshi.delay1',
    [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
        if (this.isOwner(from)) {
            const mark = from.getMark<number[]>('mark.zhuangshi') ?? [0, 0];
            return mark[0] > 0;
        }
    },
    [StateEffectType.TargetMod_PassCountingTime](from, card, target) {
        if (this.isOwner(from)) {
            const mark = from.getMark<number[]>('mark.zhuangshi') ?? [0, 0];
            return mark[1] > 0;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            priority: 'after',
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
        {
            trigger: EventTriggers.Death,
            priority: 'after',
            async on_exec(room, data: DieEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const zhuangshi_delay2 = sgs.TriggerEffect({
    name: 'zhuangshi.delay2',
    trigger: EventTriggers.CardBeUse,
    can_trigger(room, player, data: UseEvent) {
        return this.isOwner(player) && data.from === player;
    },
    async effect(room, data: UseEvent, context) {
        const { from } = context;
        const mark = from.getMark<number[]>('mark.zhuangshi') ?? [0, 0];
        if (mark[0] > 0) {
            mark[0]--;
            await data.targetCantResponse(room.playerAlives);
        }
        if (mark[1] > 0) {
            mark[1]--;
        }
        from.setMark('mark.zhuangshi', mark, {
            visible: true,
        });
    },
    lifecycle: [
        {
            trigger: EventTriggers.PlayPhaseEnd,
            priority: 'after',
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
        {
            trigger: EventTriggers.Death,
            priority: 'after',
            async on_exec(room, data: DieEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const yinzhan = sgs.Skill({
    name: 'shi.weiyan.yinzhan',
});

yinzhan.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.CauseDamage1,
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.channel?.name === 'sha' &&
                (player.hp <= data.to.hp ||
                    player.getHandCards().length <=
                        data.to.getHandCards().length)
            );
        },
        async effect(room, data: DamageEvent, context) {
            const { from } = context;
            let count = 0;
            let delay: TriggerEffect;
            if (from.hp <= data.to.hp) {
                count++;
                data.number++;
            }
            if (from.getHandCards().length <= data.to.getHandCards().length) {
                count++;
                const use = room.getLastOneHistory(
                    sgs.DataType.UseCardEvent,
                    (v) => v.card === data.channel
                );
                if (use) {
                    delay = (await room.addEffect(
                        'yinzhan.delay',
                        from
                    )) as TriggerEffect;
                    if (delay) {
                        delay.setData('use', use);
                        delay.setData('target', data.to);
                    }
                }
            }
            if (count === 2) {
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                if (delay) {
                    delay.setData('chengshi', true);
                }
            }
        },
    })
);

export const yinzhan_delay = sgs.TriggerEffect({
    name: 'yinzhan.delay',
    auto_directline: 1,
    trigger: EventTriggers.UseCardEnd3,
    can_trigger(room, player, data: UseCardEvent) {
        if (this.isOwner(player) && this.getData('use') === data) {
            const target = this.getData<GamePlayer>('target');
            return target && target.hasCanDropCards('he', player, 1, this.name);
        }
    },
    context(room, player, data) {
        return {
            targets: [this.getData('target')],
        };
    },
    getSelectors(room, context) {
        const from = context.from;
        const target = context.targets.at(0);
        return {
            choose: () => {
                return {
                    selectors: {
                        cards: room.createDropCards(from, {
                            step: 1,
                            count: 1,
                            selecte_type: 'rows',
                            selectable: target.getSelfCards(),
                            data_rows: target.getCardsToArea('he'),
                            windowOptions: {
                                title: '饮战',
                                timebar: room.responseTime,
                                prompt: '饮战：请选择一张牌',
                            },
                        }),
                    },
                    options: {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: '',
                        thinkPrompt: '饮战',
                    },
                };
            },
        };
    },
    async cost(room, data, context) {
        const { from } = context;
        const req = await room.doRequest({
            player: from,
            get_selectors: {
                selectorId: this.getSelectorName('choose'),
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
    },
    async effect(room, data, context) {
        const { from } = context;
        const drop = context.cost as MoveCardEvent;
        const card = drop.getCards((d, c) => !!c).at(0);
        if (
            card &&
            card.area === room.discardArea &&
            this.getData('chengshi')
        ) {
            await room.obtainCards({
                player: from,
                cards: [card],
                source: data,
                reason: this.name,
            });
        }
    },
});

export const zhongao = sgs.Skill({
    name: 'shi.weiyan.zhongao',
});

zhongao.addEffect(
    sgs.TriggerEffect({
        audio: [`weiyan/shi.weiyan/zhongao1`],
        tag: [SkillTag.Mission],
        trigger: EventTriggers.GameStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            const kuanggu = await room.addSkill('shi.weiyan.kuanggu', from, {
                showui: 'default',
                source: this.name,
            });
            from.setData('zhongao.kuanggu', kuanggu);

            return true;
        },
    })
);

/** 使命成功 */
zhongao.addEffect(
    sgs.TriggerEffect({
        assets: [
            {
                url: 'animation/generlas/zhongao/SS_ShiWeiYanSkill.json',
                type: 'SPINE',
            },
            {
                url: 'resources/room/cc_ani/shiweiyan_skill.lh',
                type: 'HIERARCHY',
            },
        ],
        audio: [`weiyan/shi.weiyan/zhongao2`, `weiyan/shi.weiyan/zhongao3`],
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) && data.killer === player && player.alive
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const kuanggu = from.getData<Skill>('zhongao.kuanggu');
            kuanggu.setMark('zhongao.success', true);
            if (this.skill) {
                this.skill.setInvalids(this.name);
            }
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            room.broadcast({
                type: 'MsgPlayGlobalAni',
                ani: 'shiweiyan_skill',
                data: {
                    state: 'success',
                },
            });
            await room.delay(4);
            from.updateGeneralAsset(
                this.skill?.sourceGeneral,
                'generals/weiyan/shi.weiyan/shi.weiyan1/image.png'
            );
            const phase = room.getCurrentPhase();
            const mark = from.getMark<number[]>('mark.zhuangshi2') ?? [0, 0];
            const uses: (UseCardEvent | UseCardToCardEvent)[] = [];
            uses.push(
                ...room.getHistorys(
                    sgs.DataType.UseCardEvent,
                    (d) => d.from === from,
                    phase
                )
            );
            uses.push(
                ...room.getHistorys(
                    sgs.DataType.UseCardToCardEvent,
                    (d) => d.from === from,
                    phase
                )
            );
            if (uses.length < mark[0]) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
            if (uses.length < mark[1]) {
                if (from.losshp > 0) {
                    await room.recoverhp({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                } else {
                    await room.drawCards({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
    })
);

/** 使命失败 */
zhongao.addEffect(
    sgs.TriggerEffect({
        assets: [
            {
                url: 'animation/generlas/zhongao/SS_ShiWeiYanSkill.json',
                type: 'SPINE',
            },
            {
                url: 'resources/room/cc_ani/shiweiyan_skill.lh',
                type: 'HIERARCHY',
            },
        ],
        audio: [`weiyan/shi.weiyan/zhongao4`, `weiyan/shi.weiyan/zhongao5`],
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data: DyingEvent) {
            return this.isOwner(player) && data.player === player;
        },
        async cost(room, data, context) {
            const { from } = context;
            room.broadcast({
                type: 'MsgPlayGlobalAni',
                ani: 'shiweiyan_skill',
                data: {
                    state: 'error',
                },
            });
            await room.delay(4);
            from.updateGeneralAsset(
                this.skill?.sourceGeneral,
                'generals/weiyan/shi.weiyan/shi.weiyan2/image.png'
            );
            const zhuangshi = room.skills.find(
                (v) => v.player === from && v.name === 'shi.weiyan.zhuangshi'
            );
            if (zhuangshi) {
                await zhuangshi.removeSelf();
                await room.addSkill('shi.weiyan.kunfen', from, {
                    source: this.name,
                    showui: 'default',
                });
            }
            if (this.skill) {
                this.skill.setInvalids(this.name);
            }
            return true;
        },
    })
);

export const kuanggu = sgs.Skill({
    name: 'shi.weiyan.kuanggu',
});

kuanggu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.CauseDamaged,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = ['kuanggu_draw', 'kuanggu_recover'];
                    if (this.skill?.hasMark('zhongao.success')) {
                        options.push('kuanggu_beishui');
                    }
                    const draw = room.createEventData(
                        sgs.DataType.DrawCardsData,
                        {
                            player: from,
                            count: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!draw.check()) options[0] = '!' + options[0];
                    const recover = room.createEventData(
                        sgs.DataType.RecoverHpEvent,
                        {
                            player: from,
                            number: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!recover.check()) options[1] = '!' + options[1];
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
                            prompt: `狂骨，你可以选择一项`,
                            thinkPrompt: `狂骨`,
                        },
                    };
                },
                choose: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `狂骨：请弃置一张牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.data.kuanggu
            );
        },
        async effect(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('kuanggu_beishui')) {
                await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
                await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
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
                const mark = from.getMark<number>('mark.zhongyao.kuanggu') ?? 0;
                from.setMark('mark.zhongyao.kuanggu', mark + 1, {
                    visible: true,
                });
                let effect = room.effects.find(
                    (v) =>
                        v.data.name === 'zhongyao.kuanggu.delay' &&
                        v.player === from
                );
                if (!effect) {
                    effect = await room.addEffect(
                        'zhongyao.kuanggu.delay',
                        from
                    );
                }
            } else {
                if (result.includes('kuanggu_draw')) {
                    await room.drawCards({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
                if (result.includes('kuanggu_recover')) {
                    await room.recoverhp({
                        player: from,
                        source: data,
                        reason: this.name,
                    });
                }
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.ReduceHpStart,
                priority: 'before',
                async on_exec(room, data) {
                    //扣减体力前检测距离
                    if (data.is(sgs.DataType.ReduceHpEvent)) {
                        const damage = data.getDamage();
                        if (
                            damage &&
                            damage.from === this.player &&
                            this.player.distanceTo(damage.to) <= 1
                        ) {
                            damage.data.kuanggu = true;
                        }
                    }
                },
            },
        ],
    })
);

export const kuanggu_delay = sgs.StateEffect({
    name: 'zhongyao.kuanggu.delay',
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return from.getMark<number>('mark.zhongyao.kuanggu') ?? 0;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                this.player.removeMark('mark.zhongyao.kuanggu');
                await this.removeSelf();
            },
        },
        {
            trigger: EventTriggers.PlayPhaseEnd,
            async on_exec(room, data) {
                this.player.removeMark('mark.zhongyao.kuanggu');
                await this.removeSelf();
            },
        },
    ],
});

export const kunfen = sgs.Skill({
    name: 'shi.weiyan.kunfen',
});

kunfen.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.losehp({
                player: from,
                number: 1,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: 2,
                source: data,
                reason: this.name,
            });
        },
    })
);

weiyan.addSkill(zhuangshi);
weiyan.addSkill(yinzhan);
weiyan.addSkill(zhongao);
weiyan.addSkill(kuanggu, true);
weiyan.addSkill(kunfen, true);

sgs.loadTranslation({
    ['mark.zhuangshi']: '壮誓',
    ['kuanggu_beishui']: '背水',
    ['mark.zhongyao.kuanggu']: '狂骨',
});
