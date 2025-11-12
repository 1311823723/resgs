import { CardColor, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import {
    TriggerEffectContext,
    PriorityType,
    StateEffectType,
    SkillTag,
} from '../../../../core/skill/skill.types';

export const guanyu = sgs.General({
    name: 'ex.guanyu',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});
export const wusheng = sgs.Skill({
    name: 'ex.guanyu.wusheng',
});

function wusheng_choose(room: GameRoom, context: TriggerEffectContext) {
    const from = context.from;
    const sha = room.createVirtualCardByNone('sha', undefined, false);
    sha.custom.method = 1;
    return {
        selectors: {
            card: room.createChooseCard({
                step: 1,
                count: 1,
                selectable: from.getSelfCards(),
                filter(item, selected) {
                    return item.color === CardColor.Red;
                },
                onChange(type, item) {
                    if (type === 'add') sha.addSubCard(item);
                    if (type === 'remove') sha.delSubCard(item);
                    sha.set({ attr: [] });
                    this._use_or_play_vcard = sha;
                },
            }),
        },
        options: {
            canCancle: true,
            showMainButtons: true,
            prompt: '武圣：你可以将一张红色牌当【杀】',
        },
    };
}

wusheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return wusheng_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (this.isOwner(player) && data.is(sgs.DataType.NeedUseCardData)) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

wusheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedPlayCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return wusheng_choose(room, context);
                },
            };
        },
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedPlayCardData)
            ) {
                return data.from === player && data.has('sha');
            }
        },
        async cost(room, data, context) {
            return true;
        },
    })
);

wusheng.addEffect(
    sgs.StateEffect({
        [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
            if (this.isOwner(from)) {
                return card && card.suit === CardSuit.Diamond;
            }
        },
    })
);

export const yijue = sgs.Skill({
    name: 'ex.guanyu.yijue',
});

yijue.addEffect(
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
                            card: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                            }),
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from && item.hasHandCards();
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `义绝：你可以弃置一张牌，并选择一名角色，令其展示一张手牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
                choose: () => {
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
                            prompt: `义绝：请展示一张手牌`,
                            thinkPrompt: this.name,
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
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (!target.hasHandCards()) return;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const card = room.getResultCards(req).at(0);
            if (card) {
                await room.showCards({
                    player: target,
                    cards: [card],
                    source: data,
                    reason: this.name,
                });
                if (card.color === CardColor.Red) {
                    await room.obtainCards({
                        player: from,
                        cards: [card],
                        source: data,
                        reason: this.name,
                    });
                    await room.chooseYesOrNo(
                        from,
                        {
                            prompt: '@yijue',
                            thinkPrompt: this.name,
                        },
                        async () => {
                            await room.recoverhp({
                                player: target,
                                source: data,
                                reason: this.name,
                            });
                        }
                    );
                }
                if (card.color === CardColor.Black) {
                    target.setMark('mark.yijue', true, {
                        visible: true,
                        source: this.name,
                    });
                    await room.addEffect('yijue.delay1', from);
                    await room.addEffect('yijue.delay2', from);
                }
            }
        },
    })
);

export const yijue_delay1 = sgs.TriggerEffect({
    name: 'yijue.delay1',
    trigger: EventTriggers.CauseDamage2,
    can_trigger(room, player, data: DamageEvent) {
        return (
            this.isOwner(player) &&
            data.from === player &&
            data.to?.hasMark('mark.yijue') &&
            data.channel &&
            data.channel.name === 'sha' &&
            data.channel.suit === CardSuit.Heart
        );
    },
    async cost(room, data: DamageEvent, context) {
        data.number++;
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
                room.players.forEach((v) => v.removeMark('mark.yijue'));
            },
        },
    ],
});

export const yijue_delay2 = sgs.StateEffect({
    name: 'yijue.delay2',
    [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
        if (from.hasMark('mark.yijue')) {
            const cards = from.getHandCards();
            return (
                card.subcards.length &&
                card.subcards.every((v) => cards.includes(v))
            );
        }
    },
    [StateEffectType.Prohibit_PlayCard](from, card, reason) {
        if (from.hasMark('mark.yijue')) {
            const cards = from.getHandCards();
            return (
                card.subcards.length &&
                card.subcards.every((v) => cards.includes(v))
            );
        }
    },
    [StateEffectType.Skill_Invalidity](effect) {
        return (
            effect.skill &&
            effect.skill.player &&
            !effect.hasTag(SkillTag.Lock) &&
            effect.skill.player.hasMark('mark.yijue')
        );
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
                room.players.forEach((v) => v.removeMark('mark.yijue'));
            },
        },
    ],
});

guanyu.addSkill(wusheng);
guanyu.addSkill(yijue);

sgs.loadTranslation({
    ['@yijue']: '义绝：是否令其回复1点体力',
    ['mark.yijue']: '义绝',
});
