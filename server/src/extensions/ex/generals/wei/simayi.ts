import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { PlayCardEvent } from '../../../../core/event/types/event.play';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType } from '../../../../core/skill/skill.types';

export const simayi = sgs.General({
    name: 'ex.simayi',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const fankui = sgs.Skill({
    name: 'ex.simayi.fankui',
});

fankui.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.InflictDamaged,
        auto_directline: 1,
        forced: 'cost',
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.DamageEvent) &&
                player === data.to &&
                data.from &&
                data.from.hasCardsInArea()
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                targets: [data.from],
                maxTimes: data.number,
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getAreaCards(),
                                data_rows: target.getCardsToArea('he'),
                                windowOptions: {
                                    title: '反馈',
                                    timebar: room.responseTime,
                                    prompt: `反馈：请选择一张牌`,
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            thinkPrompt: this.skill.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: { [0]: target },
            } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            return await room.obtainCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const guicai = sgs.Skill({
    name: 'ex.simayi.guicai',
});

guicai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.JudgeResult1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const skill = this;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getSelfCards(),
                                filter(item, selected) {
                                    return from.canPlayCard(
                                        room.createVirtualCardByOne(
                                            item,
                                            false
                                        ),
                                        skill.name
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `鬼才：你可以打出一张牌代替判定牌`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.JudgeEvent) &&
                player.hasCardsInArea()
            );
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const play = room.createVirtualCardByOne(cards.at(0));
            return await room.playcard({
                from,
                card: play,
                source: data,
                reason: this.name,
                notMoveHandle: true,
                skill: this,
            });
        },
        async effect(room, data: JudgeEvent, context) {
            const play = context.cost as PlayCardEvent;
            if (play.card.subcards.length === 0) return;
            await data.setCard(play.card.subcards[0]);
        },
    })
);

simayi.addSkill(fankui);
simayi.addSkill(guicai);
