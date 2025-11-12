import { CardPut, CardSuit } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { JudgeEvent } from '../../../../core/event/types/event.judge';
import { MoveCardEvent } from '../../../../core/event/types/event.move';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const dengai = sgs.General({
    name: 'ex.dengai',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const tuntian = sgs.Skill({
    name: 'ex.dengai.tuntian',
});

tuntian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.MoveCardAfter2,
        can_trigger(room, player, data: MoveCardEvent) {
            return (
                this.isOwner(player) &&
                !player.inturn &&
                data.has_lose(player, 'he')
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.judge({
                player: from,
                isSucc(result) {
                    return true;
                },
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            const judge = context.cost as JudgeEvent;
            const card = judge.card;
            if (judge.result && card && card.area === room.discardArea) {
                if (judge.result.suit === CardSuit.Heart) {
                    await room.obtainCards({
                        player: from,
                        cards: [card],
                        source: data,
                        reason: this.name,
                    });
                } else {
                    await room.puto({
                        player: from,
                        cards: [card],
                        toArea: from.upArea,
                        source: data,
                        puttype: CardPut.Up,
                        reason: this.name,
                    });
                    card.setMark('mark.tian', true);
                    from.setMark('mark.tian', true, {
                        visible: true,
                        source: this.name,
                        type: 'cards',
                        areaId: from.upArea.areaId,
                    });
                }
            }
        },
    })
);

tuntian.addEffect(
    sgs.StateEffect({
        [StateEffectType.Distance_Correct](from, to) {
            if (this.isOwner(from)) {
                return from.getUpOrSideCards('mark.tian').length * -1;
            }
        },
    })
);

export const zaoxian = sgs.Skill({
    name: 'ex.dengai.zaoxian',
});

zaoxian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Awake],
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        awakeCondition(room, player, data) {
            return player.getUpOrSideCards('mark.tian').length >= 3;
        },
        async cost(room, data, context) {
            const { from } = context;
            return await room.changeMaxHp({
                player: from,
                number: -1,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.addSkill('ex.dengai.jixi', from, {
                source: this.name,
                showui: 'default',
            });
        },
    })
);

export const jixi = sgs.Skill({
    name: 'ex.dengai.jixi',
});

jixi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.NeedUseCard3,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const shun = room.createVirtualCardByNone(
                        'shunshouqianyang',
                        undefined,
                        false
                    );
                    shun.custom.method = 1;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getUpOrSideCards('mark.tian'),
                                filter(item, selected) {
                                    return true;
                                },
                                onChange(type, item) {
                                    if (type === 'add') shun.addSubCard(item);
                                    if (type === 'remove')
                                        shun.delSubCard(item);
                                    shun.set();
                                    this._use_or_play_vcard = shun;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '急袭，你可以将一张“田”当【顺手牵羊】使用',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.NeedUseCardData) &&
                data.from === player &&
                data.has('shunshouqianyang')
            );
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            from.refreshMark = 'mark.tian';
            return true;
        },
    })
);

dengai.addSkill(tuntian);
dengai.addSkill(zaoxian);
dengai.addSkill(jixi, true);
