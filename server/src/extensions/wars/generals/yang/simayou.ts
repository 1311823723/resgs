import { EventTriggers } from '../../../../core/event/triggers';
import { OpenEvent } from '../../../../core/event/types/event.state';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const simayou = sgs.General({
    name: 'xl.simayou',
    kingdom: 'jin',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const wanhun = sgs.Skill({
    name: 'xl.simayou.wanhun',
});

wanhun.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.PlayPhaseEnd,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) &&
                room.sameAsKingdom(player, data.executor) &&
                data.executor.getHandCards().length < data.executor.hp
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.from;
                    const target = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: [1, 2],
                                selectable: [from, target],
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `惋魂：你可以选择一至两名角色变更副将。`,
                            thinkPrompt: this.name,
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
            const { from } = context;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const players = room.getResultPlayers(req);
            room.sortResponse(players);
            for (const player of players) {
                await room.change({
                    player,
                    general: 'deputy',
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const cangfeng = sgs.Skill({
    name: 'xl.simayou.cangfeng',
});

cangfeng.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Head],
        auto_log: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.isOwner(player) && data.isOwner(player) && !this.isOpen()
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `藏锋：你可以明置武将牌`,
                    });
                },
            };
        },
    })
);

cangfeng.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Head],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.Opened,
        can_trigger(room, player, data: OpenEvent) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.OpenEvent) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.generals.includes(this.skill.sourceGeneral)
            );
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
                                    return from !== item;
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '藏锋：你可以令一名其他角色失去1点体力',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                targets: [to],
            } = context;
            return await room.losehp({
                player: to,
                source: data,
                reason: this.name,
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [to],
            } = context;

            const command = await room.command({
                from: to,
                to: from,
                source: data,
                reason: this.name,
            });

            if (!command.execute) {
                await room.remove({
                    player: from,
                    general: from.deputy,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

simayou.addSkill(wanhun);
simayou.addSkill(cangfeng);
