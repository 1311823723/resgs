import { CardSubType, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { FlashCardsData } from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { Phase } from '../../../../core/player/player.types';
import { PriorityType } from '../../../../core/skill/skill.types';

export const xuchu = sgs.General({
    name: 'ex.xuchu',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const luoyi = sgs.Skill({
    name: 'ex.xuchu.luoyi',
});

luoyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            const { from } = context;
            const cards = await room.getNCards(3);
            return await room.flashCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data: PhaseEvent, context) {
            const { from } = context;
            const flash = context.cost as FlashCardsData;
            if (
                flash.cards.find(
                    (v) =>
                        v.type === CardType.Basic ||
                        v.name === 'juedou' ||
                        v.subtype === CardSubType.Weapon
                )
            ) {
                await room.chooseYesOrNo(
                    from,
                    {
                        prompt: `@ex.luoyi`,
                        thinkPrompt: this.name,
                    },
                    async () => {
                        await room.obtainCards({
                            player: from,
                            cards: flash.cards.filter(
                                (v) =>
                                    v.type === CardType.Basic ||
                                    v.name === 'juedou' ||
                                    v.subtype === CardSubType.Weapon
                            ),
                            source: data,
                            reason: this.name,
                        });
                        await data.end();
                        await room.addEffect('ex.luoyi.delay', from);
                    }
                );
            }
        },
    })
);

xuchu.addSkill(luoyi);

export const luoyi_delay = sgs.TriggerEffect({
    name: 'ex.luoyi.delay',
    mark: ['mark.luoyi'],
    priorityType: PriorityType.General,
    trigger: EventTriggers.CauseDamage1,
    can_trigger(room, player, data) {
        return (
            this.isOwner(player) &&
            data.is(sgs.DataType.DamageEvent) &&
            data.from === player &&
            (data.reason === 'sha' || data.reason === 'juedou')
        );
    },
    async cost(room, data: DamageEvent, context) {
        data.number++;
        return true;
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnStart,
            async on_exec(room, data: TurnEvent) {
                if (data.player === this.player) {
                    await this.removeSelf();
                }
            },
        },
    ],
});

sgs.loadTranslation({
    ['@ex.luoyi']: '裸衣：是否放弃摸牌并获得亮出牌中的【杀】【决斗】和武器牌',
});
