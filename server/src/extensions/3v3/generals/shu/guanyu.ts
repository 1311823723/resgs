import { GameCard } from '../../../../core/card/card';
import {
    CardColor,
    CardPut,
    CardSubType,
    CardSuit,
} from '../../../../core/card/card.types';
import { EventData } from '../../../../core/event/data';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import {
    MoveData,
    PutToCardsData,
} from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import {
    TargetListItem,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import { MoveCardReason } from '../../../../core/room/room.types';
import { TriggerEffect } from '../../../../core/skill/effect';
import {
    TriggerEffectContext,
    PriorityType,
    StateEffectType,
    SkillTag,
} from '../../../../core/skill/skill.types';

export const guanyu = sgs.General({
    name: '3v3.guanyu',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});
export const wusheng = sgs.copySkillWith('ex.guanyu.wusheng', {
    name: '3v3.guanyu.wusheng',
});

export const zhongyi = sgs.Skill({
    name: '3v3.guanyu.zhongyi',
});

zhongyi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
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
                        prompt: `是否发动技能忠义：为每名己方角色的武将牌旁放置一张暗置的牌`,
                    });
                },
                choose: () => {
                    const from = context.from;
                    const cards = context.cards;
                    const targets = context.targets;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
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
                            prompt: `忠义，请选择一张手牌和一名己方角色，为其分配即将置入武将牌旁的牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            context.cards = from.getSelfCards();
            context.targets = from.getSelfCampPlayers();
            const cards: { [key: string]: GameCard } = {};
            while (context.targets.length && context.cards.length) {
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const card = room.getResultCards(req).at(0);
                const target = room.getResultPlayers(req).at(0);
                if (!target || !card) break;
                cards[target.playerId] = card;
                lodash.remove(context.cards, (v) => v === card);
                lodash.remove(context.targets, (v) => v === target);
                if (
                    Object.keys(cards).length ===
                    from.getSelfCampPlayers().length
                ) {
                    break;
                }
            }
            if (
                Object.keys(cards).length === from.getSelfCampPlayers().length
            ) {
                return cards;
            }
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards: { [key: string]: GameCard } = context.choose;
            const puts: PutToCardsData[] = [];
            Object.keys(cards).forEach((key) => {
                const to = room.getPlayer(key);
                if (!to) return;
                puts.push(
                    room.createEventData(sgs.DataType.PutToCardsData, {
                        player: to,
                        cards: [cards[key]],
                        toArea: from.upArea,
                        puttype: CardPut.Down,
                        source: data,
                        reason: this.name,
                    })
                );
            });
            await room.moveCards({
                move_datas: puts.map((v) => {
                    return {
                        player: from,
                        cards: v.cards,
                        toArea: v.player.sideArea,
                        puttype: CardPut.Down,
                        reason: MoveCardReason.PutTo,
                        _data: v,
                    };
                }),
                getMoveLabel: (data: MoveData) => {
                    return data._data?.getMoveLabel(data);
                },
                log: (data: MoveData) => {
                    return data._data?.getLog(data);
                },
                source: data,
                reason: this.name,
            });

            for (const v in cards) {
                const to = room.getPlayer(v);
                const card = cards[v];
                if (!to || !card) return;
                card.setMark('mark.zhongyi', true);
                to.setMark('mark.zhongyi', true, {
                    visible: true,
                    type: 'cards',
                    areaId: to.sideArea.areaId,
                });
                const effect1 = await room.addEffect('zhongyi.delay1', to);
                const effect2 = await room.addEffect('zhongyi.delay2', to);
                const effect3 = await room.addEffect('zhongyi.delay3', to);
                effect3.setData('zhongyi.delay1', effect1);
                effect3.setData('zhongyi.delay2', effect2);
            }

            await room.drawCards({
                player: from,
                count: Object.keys(cards).length,
                source: data,
                reason: this.name,
            });
        },
    })
);

//无视防具部分
export const zhongyi_delay1 = sgs.TriggerEffect({
    name: 'zhongyi.delay1',
    auto_directline: 1,
    priorityType: PriorityType.General,
    trigger: EventTriggers.AssignTargeted,
    can_trigger(room, player, data) {
        if (
            this.isOwner(player) &&
            player.hasUpOrSideCards('mark.zhongyi') &&
            data.is(sgs.DataType.UseCardEvent)
        ) {
            const { from, card } = data;
            return card.name === 'sha' && player === from;
        }
    },
    context(room, player, data: UseCardEvent) {
        return {
            targets: [data.current.target],
        };
    },
    async cost(room, data: UseCardEvent, context) {
        return true;
    },
    async effect(room, data: UseCardEvent, context) {
        const {
            targets: { [0]: target },
        } = context;
        target.setMark('zhongyi_invalidity', true);
        const effect = await room.addEffect('zhongyi_end');
        effect.setData('zhongyi_data', data);
        effect.setData('zhongyi_target', data.current);
    },
});

async function zhongyi_end_func(
    this: TriggerEffect,
    room: GameRoom,
    data: EventData
) {
    const _data = this.getData<UseCardEvent>('zhongyi_data');
    const _target = this.getData<TargetListItem>('zhongyi_target');
    const trigger = data.trigger;
    if (!_data || !_target) {
        await this.removeSelf();
        return;
    }
    if (
        //对其无效的此【杀】对此目标进行的使用流程结束
        (trigger === EventTriggers.CardEffectStart &&
            data === _data &&
            _target.invalid &&
            _target.generator === EventTriggers.CardEffectBefore) ||
        //此【杀】被其使用的【闪】抵消
        (trigger === EventTriggers.BeOffset &&
            data.is(sgs.DataType.UseCardEvent) &&
            data.current === _target) ||
        //确定其因执行此牌的效果而造成的伤害的最终的伤害值
        (trigger === EventTriggers.ReduceHpStart &&
            data.is(sgs.DataType.ReduceHpEvent) &&
            data.getDamage().source === _data &&
            data.getDamage().source.cast(sgs.DataType.UseCardEvent)?.current ===
                _target) ||
        //防止其因执行此牌的效果而造成的伤害
        (trigger === EventTriggers.DamageEnd &&
            data.is(sgs.DataType.DamageEvent) &&
            data.source === _data &&
            data.source.cast(sgs.DataType.UseCardEvent)?.current === _target) ||
        //该使用事件结束清除此效果
        (trigger === EventTriggers.UseCardEnd3 && data === _data)
    ) {
        _target.target.removeMark('zhongyi_invalidity');
        await this.removeSelf();
    }
}

const zhongyi_end = sgs.StateEffect({
    name: 'zhongyi_end',
    [StateEffectType.Skill_Invalidity](effect) {
        return (
            effect.skill &&
            effect.skill.data.attached_equip &&
            sgs.utils.getCardSubtype(effect.skill.data.attached_equip) ===
                CardSubType.Armor &&
            effect.skill.player &&
            effect.skill.player.hasMark('zhongyi_invalidity')
        );
    },
    lifecycle: [
        {
            trigger: EventTriggers.CardEffectStart,
            priority: 'after',
            on_exec: zhongyi_end_func,
        },
        {
            trigger: EventTriggers.BeOffset,
            priority: 'after',
            on_exec: zhongyi_end_func,
        },
        {
            trigger: EventTriggers.ReduceHpStart,
            priority: 'after',
            on_exec: zhongyi_end_func,
        },
        {
            trigger: EventTriggers.DamageEnd,
            priority: 'after',
            on_exec: zhongyi_end_func,
        },
        {
            trigger: EventTriggers.UseCardEnd3,
            priority: 'after',
            on_exec: zhongyi_end_func,
        },
    ],
});

//杀加伤
export const zhongyi_delay2 = sgs.TriggerEffect({
    name: 'zhongyi.delay2',
    trigger: EventTriggers.CauseDamage1,
    can_trigger(room, player, data: DamageEvent) {
        return (
            this.isOwner(player) &&
            data.from === player &&
            data.channel?.name === 'sha' &&
            player.hasUpOrSideCards('mark.zhongyi')
        );
    },
    async effect(room, data: DamageEvent, context) {
        const { from } = context;
        data.number++;
    },
});

//效果移除
export const zhongyi_delay3 = sgs.TriggerEffect({
    name: 'zhongyi.delay3',
    trigger: EventTriggers.UseCardEnd3,
    can_trigger(room, player, data: UseCardEvent) {
        return (
            this.isOwner(player) &&
            data.from === player &&
            data.card &&
            data.card.name === 'sha' &&
            player.hasUpOrSideCards('mark.zhongyi') &&
            room.hasHistorys(
                sgs.DataType.DamageEvent,
                (v) =>
                    v.from === player &&
                    v.channel === data.card &&
                    v.number > 0,
                data
            )
        );
    },
    async effect(room, data: DamageEvent, context) {
        const { from } = context;
        const cards = this.player.getUpOrSideCards('mark.zhongyi');
        await room.dropCards({
            player: from,
            cards,
            source: data,
            reason: this.name,
        });
        from.removeMark('mark.zhongyi');
        await this.getData<TriggerEffect>('zhongyi.delay1')?.removeSelf();
        await this.getData<TriggerEffect>('zhongyi.delay2')?.removeSelf();
        await this.removeSelf();
    },
});

guanyu.addSkill(wusheng);
guanyu.addSkill(zhongyi);

sgs.loadTranslation({
    ['mark.zhongyi']: '忠义',
    ['zhongyi.delay1']: '忠义',
    ['zhongyi.delay2']: '忠义',
    ['zhongyi.delay3']: '忠义',
});
