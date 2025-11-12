import { CardSubType, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import {
    UseCardEvent,
    UseCardToCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { MoveCardReason } from '../../../../core/room/room.types';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huangyueying = sgs.General({
    name: 'ex.huangyueying',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Female,
});

export const jizhi = sgs.Skill({
    name: 'ex.huangyueying.jizhi',
});

jizhi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data: UseCardEvent | UseCardToCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.subtype === CardSubType.InstantScroll &&
                data.from === player
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const draw = context.cost as MoveCardEvent;
            const card = draw.getCards((d) => true).at(0);
            if (card && card.type === CardType.Basic) {
                await room.chooseYesOrNo(
                    from,
                    {
                        prompt: '@jizhi',
                        thinkPrompt: this.name,
                    },
                    async () => {
                        await room.dropCards({
                            player: from,
                            cards: [card],
                            source: data,
                            reason: this.name,
                        });
                        const mark = from.getMark<number>('mark.jizhi') ?? 0;
                        from.setMark('mark.jizhi', mark + 1, {
                            visible: true,
                            source: this.name,
                        });
                        const effect = room.state_effects.find(
                            (v) => v.name === 'jizhi.delay' && v.player === from
                        );
                        if (!effect) {
                            await room.addEffect('jizhi.delay', from);
                        }
                    }
                );
            }
        },
    })
);

export const jizhi_delay = sgs.StateEffect({
    name: 'jizhi.delay',
    [StateEffectType.MaxHand_Correct](from) {
        if (this.isOwner(from)) {
            return from.getMark('mark.jizhi') ?? 0;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                this.player?.removeMark('mark.jizhi');
                await this.removeSelf();
            },
        },
    ],
});

export const qicai = sgs.Skill({
    name: 'ex.huangyueying.qicai',
});

qicai.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.TargetMod_PassDistanceCheck](from, card, target) {
            return (
                this.isOwner(from) &&
                sgs.utils.getCardType(card.name) === CardType.Scroll
            );
        },
    })
);

qicai.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.MoveCardBefore1,
        can_trigger(room, player, data: MoveCardEvent) {
            if (this.isOwner(player)) {
                return data.has_filter((v, c) => {
                    return (
                        v.player !== player &&
                        (c.subtype === CardSubType.Treasure ||
                            c.subtype === CardSubType.Armor) &&
                        v.fromArea === player.equipArea &&
                        v.reason === MoveCardReason.DisCard
                    );
                });
            }
        },
        async cost(room, data: MoveCardEvent, context) {
            const { from } = context;
            const cards = data.getCards((v, c) => {
                return (
                    v.player !== from &&
                    (c.subtype === CardSubType.Treasure ||
                        c.subtype === CardSubType.Armor) &&
                    v.fromArea === from.equipArea &&
                    v.reason === MoveCardReason.DisCard
                );
            });
            await data.cancle(cards);
            return true;
        },
    })
);

huangyueying.addSkill(jizhi);
huangyueying.addSkill(qicai);

sgs.loadTranslation({
    ['@jizhi']: '集智：是否弃置摸到的牌并令手牌上限于此回合内+1',
    ['mark.jizhi']: '集智',
});
