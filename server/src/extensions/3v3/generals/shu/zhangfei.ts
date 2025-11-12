import { CardSubType } from '../../../../core/card/card.types';
import { EventData } from '../../../../core/event/data';
import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import {
    UseCardEvent,
    TargetListItem,
} from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { GameRoom } from '../../../../core/room/room';
import { TriggerEffect } from '../../../../core/skill/effect';
import {
    SkillTag,
    StateEffectType,
    PriorityType,
} from '../../../../core/skill/skill.types';

export const zhangfei = sgs.General({
    name: '3v3.zhangfei',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const paoxiao = sgs.Skill({
    name: '3v3.zhangfei.paoxiao',
});

paoxiao.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.TargetMod_CorrectTime](from, card, target) {
            if (this.isOwner(from) && card.name === 'sha') {
                return 1;
            }
        },
    })
);

paoxiao.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        tag: [SkillTag.Lock],
        priorityType: PriorityType.None,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data) {
            if (data.is(sgs.DataType.UseCardEvent)) {
                const { from, card } = data;
                return (
                    card.name === 'sha' &&
                    this.player === from &&
                    this.player.getMark<number>('__sha_times') >= 2
                );
            }
        },
    })
);

paoxiao.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.CardBeUse,
        can_trigger(room, player, data) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.UseCardEvent) &&
                data.from === player &&
                data.card.name === 'sha'
            ) {
                const history = room.getHistorys(
                    sgs.DataType.UseCardEvent,
                    (v) => v.from === player && v.card.name === 'sha',
                    room.currentTurn
                );
                return history.length === 2;
            }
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

export const dahe = sgs.Skill({
    name: '3v3.zhangfei.dahe',
});

dahe.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                !data.isOwner(player) &&
                player.isAdjacent(data.executor) &&
                player.isOtherCamp(data.executor) &&
                data.executor.hasCanDropCards('e', player, 1, this.name)
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            cards: room.createDropCards(from, {
                                step: 1,
                                count: 1,
                                selecte_type: 'rows',
                                selectable: target.getEquipCards(),
                                data_rows: target.getCardsToArea('e'),
                                windowOptions: {
                                    title: '大喝',
                                    timebar: room.responseTime,
                                    prompt: '大喝，请选择一张牌',
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '',
                            thinkPrompt: '大喝',
                        },
                    };
                },
            };
        },
        context(room, player, data: PhaseEvent) {
            return {
                targets: [data.executor],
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
            await room.dropCards({
                player: from,
                cards,
                source: data,
                reason: this.name,
            });
        },
    })
);

zhangfei.addSkill(paoxiao);
zhangfei.addSkill(dahe);
