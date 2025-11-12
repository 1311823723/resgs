import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const xuhuang = sgs.General({
    name: 'sp.xuhuang',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const zhiyan = sgs.Skill({
    name: 'sp.xuhuang.zhiyan',
});

zhiyan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.getHandCards().length > player.hp
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = from.getHandCards().length - from.hp;
                    return {
                        selectors: {
                            card: room.createChooseCard({
                                step: 1,
                                count,
                                selectable: from.getHandCards(),
                            }),
                            player: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `治严：你可以将超出体力值的手牌交给一名其他角色`,
                        },
                    };
                },
            };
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
    })
);

zhiyan.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                data.isOwner(player) &&
                player.getHandCards().length < player.maxhp
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `治严：你可以将手牌摸至体力上限`,
                    });
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const count = from.maxhp - from.getHandCards().length;
            return await room.drawCards({
                player: from,
                count,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const { from } = context;
            await room.addEffect('spzhiyan.delay', from);
        },
    })
);

export const spzhiyan_delay = sgs.StateEffect({
    name: 'spzhiyan.delay',
    [StateEffectType.Prohibit_UseCard](from, card, target, reason) {
        if (
            this.isOwner(from) &&
            target &&
            target instanceof sgs.DataType.GamePlayer
        ) {
            return from !== target;
        }
    },
    lifecycle: [
        {
            trigger: EventTriggers.TurnEnded,
            async on_exec(room, data) {
                await this.removeSelf();
            },
        },
    ],
});

xuhuang.addSkill(zhiyan);

sgs.loadTranslation({
    ['@method:sp.xuhuang.zhiyan0']: '交出牌',
    ['@method:sp.xuhuang.zhiyan1']: '摸牌',
});
