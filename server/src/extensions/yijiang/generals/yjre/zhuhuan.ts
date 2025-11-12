import { EventTriggers } from '../../../../core/event/triggers';
import { PhaseEvent, TurnEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const rezhuhuan = sgs.General({
    name: 're.zhuhuan',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
});

export const fenli = sgs.Skill({
    name: 're.zhuhuan.fenli',
});

fenli.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: [
            EventTriggers.DrawPhaseStart,
            EventTriggers.PlayPhaseStart,
            EventTriggers.DropPhaseStart,
        ],
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                if (data.trigger === EventTriggers.DrawPhaseStart) {
                    return (
                        Math.max(
                            ...room.playerAlives.map(
                                (v) => v.getHandCards().length
                            )
                        ) === player.getHandCards().length
                    );
                }
                if (data.trigger === EventTriggers.PlayPhaseStart) {
                    return (
                        Math.max(...room.playerAlives.map((v) => v.hp)) ===
                        player.hp
                    );
                }
                if (data.trigger === EventTriggers.DropPhaseStart) {
                    const count = player.getEquipCards().length;
                    return (
                        count > 0 &&
                        Math.max(
                            ...room.playerAlives.map(
                                (v) => v.getEquipCards().length
                            )
                        ) === count
                    );
                }
            }
        },
        async cost(room, data: PhaseEvent, context) {
            return await data.skip();
        },
    })
);

export const pingkou = sgs.Skill({
    name: 're.zhuhuan.pingkou',
});

pingkou.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.TurnEnd,
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                data.skipPhases.length > 0
            );
        },
        context(room, player, data: TurnEvent) {
            return {
                count: data.skipPhases.length,
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const count = context.count;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [1, count],
                                filter(item, selected) {
                                    return item !== from;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `平寇：你可以对至多${count}名其他角色各造成1点伤害`,
                            thinkPrompt: `平寇`,
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            for (const to of targets) {
                await room.damage({
                    from,
                    to,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

rezhuhuan.addSkill(fenli);
rezhuhuan.addSkill(pingkou);
