import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import {
    PriorityType,
    SkillTag,
    StateEffectType,
} from '../../../../core/skill/skill.types';

export const weiyan = sgs.General({
    name: 'ex.weiyan',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Male,
});

export const kuanggu = sgs.Skill({
    name: 'ex.weiyan.kuanggu',
});

kuanggu.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.CauseDamaged,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const options = ['kuanggu_draw', 'kuanggu_recover'];
                    const draw = room.createEventData(
                        sgs.DataType.DrawCardsData,
                        {
                            player: from,
                            count: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!draw.check()) options[0] = '!' + options[0];
                    const recover = room.createEventData(
                        sgs.DataType.RecoverHpEvent,
                        {
                            player: from,
                            number: 1,
                            reason: this.name,
                            source: undefined,
                        }
                    );
                    if (!recover.check()) options[1] = '!' + options[1];
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `狂骨，你可以选择一项`,
                            thinkPrompt: `狂骨`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: DamageEvent) {
            return (
                this.isOwner(player) &&
                data.from === player &&
                data.data.kuanggu
            );
        },
        context(room, player, data: DamageEvent) {
            return {
                maxTimes: data.number,
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const result = context.req_result.results.option.result as string[];
            if (result.includes('kuanggu_draw')) {
                return await room.drawCards({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
            if (result.includes('kuanggu_recover')) {
                return await room.recoverhp({
                    player: from,
                    source: data,
                    reason: this.name,
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.ReduceHpStart,
                priority: 'before',
                async on_exec(room, data) {
                    //扣减体力前检测距离
                    if (data.is(sgs.DataType.ReduceHpEvent)) {
                        const damage = data.getDamage();
                        if (
                            damage &&
                            damage.from === this.player &&
                            this.player.distanceTo(damage.to) <= 1
                        ) {
                            damage.data.kuanggu = true;
                        }
                    }
                },
            },
        ],
    })
);

export const qimou = sgs.Skill({
    name: 'ex.weiyan.qimou',
});

qimou.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const hps: string[] = [];
                    for (let i = 1; i <= from.hp; i++) {
                        hps.push(i.toString());
                    }
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: hps,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: false,
                            prompt: `狂骨：你可以任意点体力，本回合你可以多使用【杀】，与其他角色的距离减少`,
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from, cards } = context;
            const hp =
                Number(context.req_result?.results?.option?.result?.at(0)) ?? 0;
            from.setMark('mark.qimou', hp, {
                visible: true,
                source: this.name,
            });
            return await room.losehp({
                player: from,
                number: hp,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from, cards } = context;
            await room.addEffect('ex.qimou.delay', from);
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnEnded,
                async on_exec(room, data) {
                    this.player.removeMark('mark.qimou');
                },
            },
        ],
    })
);

export const qimou_delay = sgs.StateEffect({
    name: 'ex.qimou.delay',
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card && card.name === 'sha') {
            return from.getMark<number>('mark.qimou') ?? 0;
        }
    },
    [StateEffectType.Distance_Correct](from, to) {
        if (this.isOwner(from)) {
            return (from.getMark<number>('mark.qimou') ?? 0) * -1;
        }
    },
});

weiyan.addSkill(kuanggu);
weiyan.addSkill(qimou);
