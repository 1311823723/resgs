import {
    CardType,
    CardColor,
    CardSubType,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { DyingEvent } from '../../../../core/event/types/event.die';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const jiaxu = sgs.General({
    name: 'olex.jiaxu',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const wansha = sgs.Skill({
    name: 'olex.jiaxu.wansha',
});

wansha.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        priorityType: PriorityType.None,
        trigger: EventTriggers.EntryDying,
        can_trigger(room, player, data) {
            return this.isOwner(player) && player.inturn;
        },
        async cost(room, data, context) {
            this.skill?.setData('data', data);
            return true;
        },
    })
);

wansha.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
            if (this.player.inturn && card.name === 'tao') {
                return this.player !== from && from.indying <= 0;
            }
        },
        [StateEffectType.Skill_Invalidity](effect) {
            const dying = this.skill?.getData<DyingEvent>('data');
            return (
                dying &&
                this.player &&
                this.player.inturn &&
                effect.skill &&
                effect.skill.player &&
                !effect.hasTag(SkillTag.Lock) &&
                effect.skill.player !== this.player &&
                effect.skill.player.indying <= 0
            );
        },
    })
);

export const luanwu = sgs.Skill({
    name: 'olex.jiaxu.luanwu',
});

luanwu.addEffect(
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
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [1, -1],
                                filter(item, selected) {
                                    return item !== from;
                                },
                                auto: true,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `乱武：你可以令所有其他角色依次对最近距离的角色使用【杀】，否则需要失去1点体力`,
                        },
                    };
                },
                target_limit: () => {
                    const from = context.from;
                    const min = Math.min(
                        ...room.playerAlives
                            .filter((v) => v !== from)
                            .map((v) => from.distanceTo(v))
                    );
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                filter(item, selected) {
                                    return from.distanceTo(item) === min;
                                },
                            }),
                        },
                    };
                },
                target_limit2: () => {
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardDistanceLimit: true,
                                excluesCardTimesLimit: true,
                            }),
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            return true;
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            while (targets.length > 0) {
                const to = targets.shift();
                const use = await room.needUseCard({
                    from: to,
                    cards: [{ name: 'sha' }],
                    targetSelector: {
                        selectorId: this.getSelectorName('target_limit'),
                        context: {
                            from: to,
                        },
                    },
                    reqOptions: {
                        canCancle: true,
                        prompt: `@luanwu`,
                        thinkPrompt: this.name,
                    },
                    source: data,
                    reason: this.name,
                });
                if (!use) {
                    await room.losehp({
                        player: to,
                        source: data,
                        reason: this.name,
                    });
                }
            }
            if (from.alive) {
                const sha = room.createVirtualCardByNone('sha');

                await room.preUseCard({
                    from,
                    card: sha,
                    targetSelector: {
                        selectorId: this.getSelectorName('target_limit2'),
                        context,
                    },
                    reqOptions: {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `@luanwu2`,
                        thinkPrompt: this.name,
                    },
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const weimu = sgs.Skill({
    name: 'olex.jiaxu.weimu',
});

weimu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        priorityType: PriorityType.None,
        trigger: EventTriggers.AssignTarget,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.isFirstTarget &&
                data.targetCount > 1 &&
                data.card &&
                data.card.type === CardType.Scroll &&
                data.card.color === CardColor.Black
            );
        },
        async cost(room, data: UseCardEvent, context) {
            return true;
        },
    })
);

weimu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        tag: [SkillTag.Lock],
        trigger: EventTriggers.InflictDamage3,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && data.to === player && player.inturn;
        },
        async cost(room, data: DamageEvent, context) {
            return data.prevent();
        },
        async effect(room, data: DamageEvent, context) {
            const { from } = context;
            await room.drawCards({
                player: from,
                count: data.number * 2,
                source: data,
                reason: this.name,
            });
        },
    })
);

weimu.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
            if (target && target instanceof sgs.DataType.GamePlayer) {
                return (
                    this.isOwner(target) &&
                    card.type === CardType.Scroll &&
                    card.color === CardColor.Black
                );
            }
        },
    })
);

jiaxu.addSkill(wansha);
jiaxu.addSkill(luanwu);
jiaxu.addSkill(weimu);

sgs.loadTranslation({
    ['@luanwu2']: '乱武：你可以视为使用一张【杀】',
});
