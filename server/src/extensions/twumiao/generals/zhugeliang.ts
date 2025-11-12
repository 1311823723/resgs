import { CardPut } from '../../../core/card/card.types';
import { EventTriggers } from '../../../core/event/triggers';
import { DamageEvent } from '../../../core/event/types/event.damage';
import { MoveCardEvent } from '../../../core/event/types/event.move';
import { PhaseEvent } from '../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../core/event/types/event.use';
import { Gender } from '../../../core/general/general.type';
import { GamePlayer } from '../../../core/player/player';
import { Phase } from '../../../core/player/player.types';
import { MoveCardReason, WindowItemDatas } from '../../../core/room/room.types';
import { SkillTag, StateEffectType } from '../../../core/skill/skill.types';

export const zhugeliang = sgs.General({
    name: 'wumiao.zhugeliang',
    kingdom: 'shu',
    hp: [4, 7],
    gender: Gender.Male,
});

export const jincui = sgs.Skill({
    name: 'wumiao.zhugeliang.jincui',
});

jincui.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.GameStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = 7 - from.getHandCards().length;
            return await room.drawCards({
                player: from,
                count: count,
                source: data,
                reason: this.name,
            });
        },
    })
);

jincui.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = room.drawArea.cards.filter(
                (v) => v.number === 7
            ).length;
            context.count = count;
            from.changeHp(Math.max(1, count));
            return true;
        },
        async effect(room, data, context) {
            const { from, count = 0 } = context;
            if (from.hp > 0) {
                const cards = await room.getNCards(Math.min(from.hp, 10));
                await room.puto({
                    player: from,
                    cards,
                    toArea: room.processingArea,
                    animation: false,
                    puttype: CardPut.Down,
                    cardVisibles: [from],
                    source: data,
                    reason: this.name,
                });
                const datas: WindowItemDatas = { type: 'items', datas: [] };
                datas.datas.push({ title: 'cards_top', items: [] });
                datas.datas.push({ title: 'cards_bottom', items: [] });
                cards.forEach((v) => {
                    datas.datas[0].items.push({
                        title: 'cards_top',
                        card: v.id,
                    });
                    datas.datas[1].items.push({
                        title: 'cards_bottom',
                        card: undefined,
                    });
                });
                const req = await room.sortCards(
                    from,
                    cards,
                    [
                        {
                            title: 'cards_top',
                            max: cards.length,
                        },
                        {
                            title: 'cards_bottom',
                            max: cards.length,
                        },
                    ],
                    {
                        canCancle: false,
                        showMainButtons: false,
                        prompt: this.name,
                        thinkPrompt: this.name,
                    }
                );
                const result = req.result.sort_result;
                await room.moveCards({
                    move_datas: [
                        {
                            cards: [...result[0].items, ...result[1].items],
                            toArea: room.drawArea,
                            reason: MoveCardReason.PutTo,
                            animation: false,
                            puttype: CardPut.Down,
                        },
                    ],
                    source: data,
                    reason: this.name,
                });
                room.drawArea.remove(result[0].items);
                room.drawArea.add(result[0].items.reverse(), 'top');
            }
        },
    })
);

export const qingshi = sgs.Skill({
    name: 'wumiao.zhugeliang.qingshi',
});

qingshi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardEvent) {
            if (this.isOwner(player) && data.from === player && data.card) {
                const phase = room.getCurrentPhase();
                if (phase && phase.isOwner(player, Phase.Play)) {
                    const uses = this.getData<string[]>('qingshi_use') ?? [];
                    if (!uses.includes(data.card.name)) {
                        return !!player
                            .getHandCards()
                            .find((v) => v.name === data.card.name);
                    }
                }
            }
        },
        context(room, player, data: UseCardEvent) {
            if (sgs.DataType.UseCardEvent) {
                return {
                    type: 'to_target',
                    targets: data.targets,
                };
            } else {
                return {
                    type: 'to_card',
                };
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const type = context.type;
                    const targets = context.targets;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [0, -1],
                                filter(item, selected) {
                                    return true;
                                },
                            }),
                            option: room.createChooseOptions({
                                step: 2,
                                count: 1,
                                selectable: [
                                    'qingshi.damage',
                                    'qingshi.drawone',
                                    'qingshi.draw',
                                ],
                                filter(item, selected) {
                                    const result = this.selectors['player']
                                        .result as GamePlayer[];
                                    if (item === 'qingshi.damage') {
                                        return (
                                            result.length === 1 &&
                                            type === 'to_target' &&
                                            targets.includes(result.at(0))
                                        );
                                    }
                                    if (item === 'qingshi.drawone') {
                                        return result.length > 0;
                                    }
                                    if (item === 'qingshi.draw') {
                                        return true;
                                    }
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: '`情势：你可以选择一项执行',
                        },
                    };
                },
            };
        },
        async effect(room, data: UseCardEvent, context) {
            const { from, targets } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('qingshi.damage') && targets.length > 0) {
                const effect = await room.addEffect('qingshi.delay', from);
                effect.setData('target', targets.at(0));
                effect.setData('data', data);
            }
            if (result.includes('qingshi.drawone') && targets.length > 0) {
                for (const target of targets) {
                    await room.drawCards({
                        player: target,
                        source: data,
                        reason: this.name,
                    });
                }
            }
            if (result.includes('qingshi.draw')) {
                await room.drawCards({
                    player: from,
                    count: 3,
                    source: data,
                    reason: this.name,
                });
                this.setInvalids(this.name, true);
            }
            const uses = this.getData<string[]>('qingshi_use') ?? [];
            uses.push(data.card.name);
            this.setData('qingshi_use', uses);
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.setInvalids(this.name, false);
                    this.removeData('qingshi_use');
                },
            },
        ],
    })
);

export const qingshi_delay = sgs.TriggerEffect({
    name: 'qingshi.delay',
    trigger: EventTriggers.CauseDamage1,
    can_trigger(room, player, data: DamageEvent) {
        if (
            this.isOwner(player) &&
            data.from === player &&
            data.to === this.getData('target')
        ) {
            const _data = this.getData('data') as UseCardEvent;
            return _data && data.channel === _data.card;
        }
    },
    async cost(room, data: DamageEvent, context) {
        data.number++;
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.UseCardEnd3,
            async on_exec(room, data: UseCardEvent) {
                if (this.getData('data') === data) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

export const zhizhe = sgs.Skill({
    name: 'wumiao.zhugeliang.zhizhe',
});

zhizhe.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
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
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `智哲，你可以复制一张手牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from, cards } = context;
            const card = cards.at(0);
            if (card) {
                const cardid = `00_${this.id}_zhizhe`;
                const newcard = await room.createGameCard(
                    {
                        id: cardid,
                        name: card.name,
                        suit: card.suit,
                        number: card.number,
                        attr: card.attr,
                        derived: false,
                        package: 'ExtraCards',
                    },
                    room.treasuryArea,
                    true
                );
                await room.obtainCards({
                    player: from,
                    cards: [newcard],
                    source: data,
                    reason: this.name,
                });
                newcard.setMark('$mark.zhizhe', true, {
                    visible: true,
                });
            }
        },
    })
);

zhizhe.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                (data.source.is(sgs.DataType.UseCardEvent) ||
                    data.source.is(sgs.DataType.UseCardToCardEvent) ||
                    data.source.is(sgs.DataType.PlayCardEvent)) &&
                data.has_filter(
                    (d, c) =>
                        data.source.data.subcards?.includes(c) &&
                        c.hasMark('$mark.zhizhe') &&
                        d.toArea === room.discardArea
                )
            );
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const card = data.getCard((d, c) => c.hasMark('$mark.zhizhe'));
            await room.obtainCards({
                player: from,
                cards: [card],
                source: data,
                reason: this.name,
            });
            card.setMark('mark.zhizhe.use', true);
            return true;
        },
    })
);

zhizhe.addEffect(
    sgs.StateEffect({
        [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
            if (this.isOwner(from)) {
                const cards = card.subcards;
                return (
                    cards.length &&
                    cards.some((v) => v.hasMark('mark.zhizhe.use'))
                );
            }
        },

        [StateEffectType.Prohibit_PlayCard](from, card, reason) {
            if (this.isOwner(from)) {
                const cards = card.subcards;
                return (
                    cards.length &&
                    cards.some((v) => v.hasMark('mark.zhizhe.use'))
                );
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.player?.getHandCards().forEach((v) => {
                        v.removeMark('mark.zhizhe.use');
                    });
                },
            },
        ],
    })
);

zhugeliang.addSkill(jincui);
zhugeliang.addSkill(qingshi);
zhugeliang.addSkill(zhizhe);

sgs.loadTranslation({
    ['qingshi.damage']: '选中角色伤害+1',
    ['qingshi.drawone']: '选中角色各摸一张牌',
    ['qingshi.draw']: '摸三张牌',
    ['$mark.zhizhe']: '智哲',
    ['mark.zhizhe.use']: '禁用',
});
