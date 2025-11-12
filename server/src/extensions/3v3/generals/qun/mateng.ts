import { EventTriggers } from '../../../../core/event/triggers';
import { DieEvent, DyingEvent } from '../../../../core/event/types/event.die';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag } from '../../../../core/skill/skill.types';

export const mateng = sgs.General({
    name: '3v3.mateng',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const mashu = sgs.copySkillWith('mateng.mashu', {
    name: '3v3.mateng.mashu',
});

export const xiongyi = sgs.Skill({
    name: '3v3.mateng.xiongyi',
});

xiongyi.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Limit],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        context(room, player, data) {
            return {
                targets: player.getSelfCampPlayers(),
            };
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    return room.createCac({
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `是否发动技能雄异：令所有己方角色各摸一张牌`,
                    });
                },
                choose: () => {
                    const targets = context.targets;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 2,
                                count: 1,
                                filter(item, selected) {
                                    return targets.includes(item);
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '雄异：你可以令一名体力值最低的己方角色回复1点体力',
                            thinkPrompt: `雄异`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            return true;
        },
        async effect(room, data, context) {
            const { from, targets } = context;
            const count = this.getData<number>('draw') ?? 1;
            while (targets.length > 0) {
                const to = targets.shift();
                await room.drawCards({
                    player: to,
                    count,
                    source: data,
                    reason: this.name,
                });
            }

            const min = Math.min(...room.playerAlives.map((v) => v.hp));
            const players = from
                .getSelfCampPlayers()
                .filter((v) => v.hp === min);
            if (players.length) {
                context.targets = players;
                const req = await room.doRequest({
                    player: from,
                    get_selectors: {
                        selectorId: this.getSelectorName('choose'),
                        context,
                    },
                });
                const to = room.getResultPlayers(req).at(0);
                await room.recoverhp({
                    player: to,
                    source: data,
                    reason: this.name,
                });
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    this.setData('draw', 1);
                },
            },
        ],
    })
);

xiongyi.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.DyingEnd,
        can_trigger(room, player, data: DyingEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.alive &&
                this.skill
            );
        },
        async effect(room, data, context) {
            const { from } = context;
            this.setInvalids(this.name, true);
            const skill = this.skill;
            skill.effects.forEach((v) => {
                if (v.isLimit) {
                    const mark = v.player.getMark(`@limit:${v.id}`);
                    const draw = v.getData<number>('draw') ?? 1;
                    if (!mark || mark === '@limit-false') {
                        const draw = v.getData<number>('draw') ?? 1;
                        v.setData('draw', draw + 1);
                    }
                    v.player.setMark(`@limit:${v.id}`, '@limit-true', {
                        type: 'img',
                        visible: v.isOpen() ? true : [this.player.playerId],
                        url: '@limit-true',
                    });
                }
            });
        },
    })
);

export const luannian = sgs.Skill({
    name: '3v3.mateng.luannian',
});

luannian.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.ZhuShuai],
        auto_log: 1,
        trigger: EventTriggers.Deathed,
        can_trigger(room, player, data: DieEvent) {
            return (
                this.isOwner(player) &&
                data.player.role.includes('qianfeng') &&
                data.player.isSelfCamp(player)
            );
        },
        async cost(room, data, context) {
            const { from } = context;
            const skill = room.skills.find(
                (v) => v.name === '3v3.mateng.xiongyi' && v.player === from
            );
            if (skill) {
                skill.effects.forEach((v) => {
                    if (v.isLimit) {
                        const mark = v.player.getMark(`@limit:${v.id}`);
                        if (!mark || mark === '@limit-false') {
                            const draw = v.getData<number>('draw') ?? 1;
                            v.setData('draw', draw + 1);
                        }
                        v.player.setMark(`@limit:${v.id}`, '@limit-true', {
                            type: 'img',
                            visible: v.isOpen() ? true : [this.player.playerId],
                            url: '@limit-true',
                        });
                    }
                });
            }
        },
    })
);

mateng.addSkill(mashu);
mateng.addSkill(xiongyi);
mateng.addSkill(luannian);
