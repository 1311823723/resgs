import {
    CardColor,
    CardPut,
    CardSubType,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import {
    UseCardEvent,
    UseCardSpecialEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import {
    SkillTag,
    PriorityType,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const luxun = sgs.General({
    name: 'ex.luxun',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Male,
});

export const qianxun = sgs.Skill({
    name: 'ex.luxun.qianxun',
});

qianxun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.CardEffect,
        can_trigger(room, player, data: UseCardEvent | UseCardSpecialEvent) {
            if (this.isOwner(player) && player.hasHandCards()) {
                if (data.is(sgs.DataType.UseCardEvent)) {
                    return (
                        data.from !== player &&
                        data.targetCount === 1 &&
                        data.current.target === player &&
                        data.card &&
                        data.card.subtype === CardSubType.InstantScroll
                    );
                }
                if (data.is(sgs.DataType.UseCardSpecialEvent)) {
                    return data.target.target === player;
                }
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = from.getHandCards();
            await room.puto({
                player: from,
                cards,
                toArea: from.upArea,
                puttype: CardPut.Down,
                cardVisibles: [from],
                source: data,
                reason: this.name,
            });
            cards.forEach((v) => v.setMark('mark.qianxun', true));
            from.setMark('mark.qianxun', true, {
                visible: true,
                source: this.name,
                type: 'cards',
                areaId: from.upArea.areaId,
            });
            const effect = room.trigger_effects.find(
                (v) => v.name === 'qianxun.delay' && v.player === from
            );
            if (!effect) {
                await room.addEffect('qianxun.delay', from);
            }
            return cards.length > 0;
        },
    })
);

export const qianxun_delay = sgs.TriggerEffect({
    name: 'qianxun.delay',
    trigger: EventTriggers.TurnEnd,
    can_trigger(room, player, data) {
        return this.isOwner(player) && player.hasUpOrSideCards('mark.qianxun');
    },
    async cost(room, data, context) {
        const { from } = context;
        const cards = from.getUpOrSideCards('mark.qianxun');
        from.removeMark('mark.qianxun');
        return room.obtainCards({
            player: from,
            cards,
            source: data,
            reason: this.name,
        });
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

export const lianying = sgs.Skill({
    name: 'ex.luxun.lianying',
});

lianying.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                data.has_lose(player, 'h') &&
                !player.hasHandCards()
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const count = context.count;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: [1, count],
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `连营：你可以令至多${count}名角色各摸一张牌`,
                            thinkPrompt: '连营',
                        },
                    };
                },
            };
        },
        context(room, player, data: MoveCardEvent) {
            const count = data.getCards(
                (d, c) => d.fromArea === player.handArea
            ).length;
            return {
                count,
            };
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            for (const target of targets) {
                await room.drawCards({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

luxun.addSkill(qianxun);
luxun.addSkill(lianying);

sgs.loadTranslation({
    ['mark.qianxun']: '谦逊',
});
