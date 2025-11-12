import { CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import {
    PreUseCardData,
    UseCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, PriorityType } from '../../../../core/skill/skill.types';

export const menghuo = sgs.General({
    name: '1v1.menghuo',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const manyi = sgs.Skill({
    name: '1v1.menghuo.manyi',
});

manyi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.CardEffectStart,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'nanmanruqin' &&
                data.current.target === player
            );
        },
        async cost(room, data: UseCardEvent, context) {
            return await data.invalidCurrent();
        },
    })
);

manyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.OnStaged,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.stage_generals.includes(this.skill.sourceGeneral)
            );
        },
        async choose(room, data, context) {
            const { from } = context;
            const nanmanruqin = room.createVirtualCardByNone('nanmanruqin');
            if (from.canUseCard({ name: 'nanmanruqin' })) {
                const use = await room.chooseYesOrNo(from, {
                    prompt: '@manyi',
                    thinkPrompt: this.name,
                });
                if (use) {
                    return await room.preUseCard({
                        from,
                        card: room.createVirtualCardByNone('nanmanruqin'),
                        source: data,
                        reason: this.name,
                        reqOptions: {
                            canCancle: true,
                            prompt: `@manyi`,
                            thinkPrompt: this.name,
                        },
                        useNow: false,
                    });
                }
            }
        },
        async cost(room, data, context) {
            const use = context.choose as PreUseCardData;
            return await use.handleUse();
        },
    })
);

export const zaiqi = sgs.Skill({
    name: '1v1.menghuo.zaiqi',
});

zaiqi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        priorityType: PriorityType.General,
        trigger: EventTriggers.DrawPhaseStartedAfter,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.losshp > 0 &&
                data.ratedDrawnum > 0
            );
        },
        async cost(room, data: PhaseEvent, context) {
            await data.end();
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            const cards = await room.getNCards(from.losshp);
            await room.puto({
                player: from,
                cards,
                toArea: room.processingArea,
                animation: true,
                source: data,
                reason: this.name,
            });
            await room.delay(1);
            const count = cards.filter((v) => v.suit === CardSuit.Heart);
            await room.recoverhp({
                player: from,
                number: count.length,
                source: data,
                reason: this.name,
            });
            await room.puto({
                player: from,
                cards: count,
                toArea: room.discardArea,
                animation: true,
                source: data,
                reason: this.name,
            });
            await room.obtainCards({
                player: from,
                cards: cards.filter(
                    (v) =>
                        v.suit !== CardSuit.Heart &&
                        v.area === room.processingArea
                ),
                source: data,
                reason: this.name,
            });
        },
    })
);

menghuo.addSkill(manyi);
menghuo.addSkill(zaiqi);

sgs.loadTranslation({
    ['@manyi']: '蛮裔：你可以视为使用一张【南蛮入侵】',
});
