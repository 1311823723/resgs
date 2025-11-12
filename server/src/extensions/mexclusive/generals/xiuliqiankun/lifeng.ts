import { CardPut } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const lifeng = sgs.General({
    name: 'lifeng',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const tunchu = sgs.Skill({
    name: 'lifeng.tunchu',
});

tunchu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.DrawPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                !player.hasUpOrSideCards('mark.liang')
            );
        },
        async cost(room, data: PhaseEvent, context) {
            const { from } = context;
            data.ratedDrawnum += 2;
            from.setMark('mark.put.liang', true);
            return true;
        },
    })
);

tunchu.addEffect(
    sgs.StateEffect({
        [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
            if (
                this.isOwner(from) &&
                card.name === 'sha' &&
                from.hasUpOrSideCards('mark.liang')
            ) {
                return true;
            }
        },
    })
);

tunchu.addEffect(
    sgs.TriggerEffect({
        name: 'tunchu.delay',
        auto_log: 1,
        trigger: EventTriggers.DrawPhaseEnd,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.hasMark('mark.put.liang')
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: [1, -1],
                                selectable: from.getHandCards(),
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `屯储，你可以将任意张牌置入武将牌上，称为“粮”`,
                            thinkPrompt: '屯储',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            if (cards.length) {
                await room.puto({
                    player: from,
                    cards,
                    toArea: from.upArea,
                    source: data,
                    puttype: CardPut.Up,
                    reason: this.name,
                });
                cards.forEach((card) => {
                    card.setMark('mark.liang', true);
                });
                from.setMark('mark.liang', true, {
                    visible: true,
                    type: 'cards',
                    areaId: from.upArea.areaId,
                });
                return true;
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.DrawPhaseEnd,
                priority: 'after',
                async on_exec(room, data) {
                    this.player?.removeMark('mark.put.liang');
                },
            },
        ],
    })
);

export const shuliang = sgs.Skill({
    name: 'lifeng.shuliang',
});

shuliang.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.EndPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.executor.getHandCards().length < data.executor.hp
            );
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    const cards = from.getUpOrSideCards('mark.liang');
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: cards,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `输粮：你可以将一张“粮”置入弃牌堆，令${target.gameName}}摸两张牌`,
                            thinkPrompt: '输粮',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            return await room.puto({
                player: from,
                cards,
                toArea: room.discardArea,
                source: data,
                movetype: CardPut.Up,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            from.refreshMark = 'mark.liang';
            await room.drawCards({
                player: target,
                count: 2,
                source: data,
                reason: this.name,
            });
        },
    })
);

lifeng.addSkill(tunchu);
lifeng.addSkill(shuliang);

sgs.loadTranslation({
    ['mark.liang']: '粮',
});
