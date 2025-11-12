import { GameCard } from '../../../../core/card/card';
import { CardSubType, CardType } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { UseEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const maliang = sgs.General({
    name: 'maliang',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const zishu = sgs.Skill({
    name: 'maliang.zishu',
});

zishu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                player.inturn &&
                data.has_obtain(player) &&
                data.reason !== this.name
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

zishu.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && !data.isOwner(player)) {
                const datas = room.getHistorys(
                    sgs.DataType.MoveCardEvent,
                    (v) =>
                        v.filter(
                            (d, c) =>
                                d.toArea === player.handArea &&
                                c.area === player.handArea
                        ).length > 0,
                    room.currentTurn
                );
                return datas.length > 0;
            }
        },
        async cost(room, data, context) {
            const { from } = context;
            const cards: GameCard[] = [];
            room.getPeriodHistory(room.currentTurn).forEach((v) => {
                if (v.data.is(sgs.DataType.MoveCardEvent)) {
                    v.data.move_datas.forEach((d) => {
                        if (d.toArea === from.handArea) {
                            d.cards.forEach((c) => {
                                if (c.area === from.handArea) {
                                    cards.push(c);
                                }
                            });
                        }
                    });
                }
            });
            return await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const yingyuan = sgs.Skill({
    name: 'maliang.yingyuan',
});

yingyuan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.UseCardEnd3,
        can_trigger(room, player, data: UseEvent) {
            if (
                this.isOwner(player) &&
                data.from === player &&
                player.inturn &&
                data.card &&
                (data.card.type === CardType.Basic ||
                    data.card.subtype === CardSubType.InstantScroll) &&
                data.card.subcards.length
            ) {
                const yys = this.getData<string[]>('yingyuan') ?? [];
                return !yys.includes(data.card.name);
            }
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `应援：你可以将使用的牌交给一名其他角色`,
                            thinkPrompt: '应援',
                        },
                    };
                },
            };
        },
        async cost(room, data: UseEvent, context) {
            const {
                from,
                targets: [to],
            } = context;
            const yys = this.getData<string[]>('yingyuan') ?? [];
            yys.push(data.card.name);
            this.setMark('yingyuan', yys);
            return await room.giveCards({
                from,
                to,
                cards: data.card.subcards,
                source: data,
                reason: this.name,
            });
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.removeData('yingyuan');
                },
            },
        ],
    })
);

maliang.addSkill(zishu);
maliang.addSkill(yingyuan);
