import { CardSubType, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GamePlayer } from '../../../../core/player/player';
import { SkillTag } from '../../../../core/skill/skill.types';

export const chengong = sgs.General({
    name: 'chengong',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const mingce = sgs.Skill({
    name: 'chengong.mingce',
});

mingce.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        auto_sort: false,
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
                                filter(item, selected) {
                                    return (
                                        item.name === 'sha' ||
                                        item.type === CardType.Equip
                                    );
                                },
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 2,
                                filter(item, selected) {
                                    if (selected.length === 0) {
                                        return item !== from;
                                    }
                                    if (selected.length === 1) {
                                        return selected[0].canUseCard(
                                            { name: 'sha', method: 1 },
                                            [item],
                                            'chengong.mingce',
                                            {
                                                excluesCardDistanceLimit: true,
                                                excluesCardTimesLimit: true,
                                            }
                                        );
                                    }
                                    return false;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `明策，你可以将一张【杀】或装备牌交给一名其他角色，再为其指定一个【杀】的目标。`,
                            thinkPrompt: '明策',
                        },
                    };
                },
                target_limit: () => {
                    const target = context.targets.at(1);
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                excluesCardDistanceLimit: true,
                                excluesCardTimesLimit: true,
                                filter(item, selected) {
                                    return selected.length === 0
                                        ? item === target
                                        : true;
                                },
                            }),
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                cards,
                targets: [to],
            } = context;
            return await room.giveCards({
                from,
                to,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target, to],
            } = context;
            const use = await room.needUseCard({
                from: target,
                cards: [{ name: 'sha' }],
                targetSelector: {
                    selectorId: this.getSelectorName('target_limit'),
                    context,
                },
                reqOptions: {
                    canCancle: true,
                    prompt: {
                        text: `@mingce`,
                        values: [
                            { type: 'player', value: to.playerId },
                            { type: 'player', value: from.playerId },
                        ],
                    },
                    thinkPrompt: this.name,
                },
                source: data,
                reason: this.name,
            });
            if (!use) {
                await room.drawCards({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const zhichi = sgs.Skill({
    name: 'chengong.zhichi',
});

zhichi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        trigger: EventTriggers.InflictDamaged,
        auto_log: 1,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && player === data.to;
        },
        async cost(room, data: DamageEvent, context) {
            const { from } = context;
            const effect = room.trigger_effects.find(
                (v) => v.name === 'zhichi.delay' && v.player === from
            );
            if (!effect) {
                await room.addEffect('zhichi.delay', from);
            }
            return true;
        },
    })
);

chengong.addSkill(mingce);
chengong.addSkill(zhichi);

sgs.loadTranslation({
    ['@mingce']:
        '明策：你可以对{0}使用一张无距离限制的【杀】。或点击取消，摸一张牌',
});
