import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { PriorityType, SkillTag } from '../../../../core/skill/skill.types';

export const huangquan = sgs.General({
    name: '3v3.huangquan',
    kingdom: 'shu',
    hp: 3,
    gender: Gender.Male,
});

export const choujin = sgs.Skill({
    name: '3v3.huangquan.choujin',
});

choujin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.GameStartReady,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return from.isOtherCamp(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: true,
                            prompt: `筹进：请以选择一名敌方角色，本局游戏己方角色对其造成伤害后摸一张牌`,
                            thinkPrompt: `筹进`,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const target = room.getResultPlayers(req).at(0);
            if (target) {
                context.targets = [target];
                return true;
            }
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            if (target) {
                target.setMark('mark.choujin', true, {
                    visible: true,
                });
            }
        },
    })
);

choujin.addEffect(
    sgs.TriggerEffect({
        trigger: EventTriggers.CauseDamaged,
        can_trigger(room, player, data: DamageEvent) {
            if (
                this.isOwner(player) &&
                data.from &&
                player.isSelfCamp(data.from) &&
                data.to &&
                data.to.hasMark('mark.choujin')
            ) {
                const time = this.getData<number>('time') ?? 0;
                return time < 2;
            }
        },
        context(room, player, data: DamageEvent) {
            return {
                targets: [data.from],
            };
        },
        async cost(room, data: DamageEvent, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.drawCards({
                player: target,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const time = this.getData<number>('time') ?? 0;
            this.setData('time', time + 1);
        },
        lifecycle: [
            {
                trigger: EventTriggers.TurnStart,
                priority: 'before',
                async on_exec(room, data) {
                    this.setData('time', 0);
                },
            },
        ],
    })
);

export const zhongjian = sgs.Skill({
    name: '3v3.huangquan.zhongjian',
});

zhongjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count: 1,
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return from.isSelfCamp(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `忠谏，你可以将一张牌交给一名己方角色，然后摸一张牌`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data, context) {
            const {
                from,
                cards,
                targets: [target],
            } = context;
            return await room.giveCards({
                from,
                to: target,
                cards,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            await room.drawCards({
                player: from,
                source: data,
                reason: this.name,
            });
        },
    })
);

huangquan.addSkill(choujin);
huangquan.addSkill(zhongjian);

sgs.loadTranslation({
    ['mark.choujin']: '筹进',
});
