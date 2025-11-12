import { GameCard } from '../../../../core/card/card';
import {
    CardPut,
    CardSubType,
    CardType,
} from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent } from '../../../../core/event/types/event.die';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import {
    UseCardEvent,
    UseCardToCardEvent,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const huangyueying = sgs.General({
    name: '1v1.huangyueying',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Female,
});

export const jizhi = sgs.Skill({
    name: '1v1.huangyueying.jizhi',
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
    })
);

export const cangji = sgs.Skill({
    name: '1v1.huangyueying.cangji',
});

cangji.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.Death,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.getEquipCards().length > 0
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards = from.getEquipCards();
            const put = await room.puto({
                player: from,
                cards,
                toArea: room.treasuryArea,
                puttype: CardPut.Up,
                source: data,
                reason: this.name,
            });
            const effect = await room.addEffect('cangji.delay', from);
            effect.setData('cards', cards);
            return put;
        },
    })
);

export const cangji_delay = sgs.TriggerEffect({
    name: 'cangji.delay',
    trigger: EventTriggers.OnStaged,
    can_trigger(room, player, data: TurnEvent) {
        return (
            this.isOwner(player) &&
            data.player === player &&
            (this.getData<GameCard[]>('cards') ?? []).filter(
                (v) => v.area === room.treasuryArea
            ).length > 0
        );
    },
    async cost(room, data, context) {
        const { from } = context;
        const cards = (this.getData<GameCard[]>('cards') ?? []).filter(
            (v) => v.area === room.treasuryArea
        );
        return await room.puto({
            player: from,
            cards,
            toArea: from.equipArea,
            source: data,
            reason: this.name,
        });
    },
    async effect(room, data, context) {
        await this.removeSelf();
    },
});

huangyueying.addSkill(jizhi);
huangyueying.addSkill(cangji);

sgs.loadTranslation({
    ['cangji.delay']: '藏机',
});
