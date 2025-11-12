import { VirtualCardData } from '../../../../core/card/card.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const machao = sgs.General({
    name: 'sp.machao',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const zhuiji = sgs.Skill({
    name: 'sp.machao.zhuiji',
});

zhuiji.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.Distance_Fixed](from, to) {
            if (this.isOwner(from) && to.hp <= from.hp) {
                return 1;
            }
        },
    })
);

zhuiji.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.UseCardEvent) &&
                data.card &&
                data.card.name === 'sha' &&
                data.from === player &&
                data.current?.target &&
                player.distanceTo(data.current.target) === 1 &&
                (data.current.target.hasCanDropCards(
                    'he',
                    data.current.target,
                    1,
                    this.name
                ) ||
                    data.current.target.getEquipCards().length > 0)
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const target = context.targets.at(0);
                    const canCancle = target.getEquipCards().length > 0;
                    return {
                        selectors: {
                            option: room.createDropCards(target, {
                                step: 1,
                                count: 1,
                                selectable: target.getSelfCards(),
                            }),
                        },
                        options: {
                            canCancle,
                            showMainButtons: true,
                            prompt: `追击：你需要弃置一张牌，或点击取消重铸所有装备区里的牌`,
                            thinkPrompt: `追击`,
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const {
                targets: [target],
            } = context;
            const req = await room.doRequest({
                player: target,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const cards = room.getResultCards(req);
            if (cards.length) {
                return await room.dropCards({
                    player: target,
                    cards,
                    source: data,
                    reason: this.name,
                });
            } else {
                return await room.recastCards({
                    player: target,
                    cards: target.getEquipCards(),
                    defaultDraw: false,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const shichou = sgs.Skill({
    name: 'sp.machao.shichou',
});

shichou.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.ChooseTarget,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const skill = context.effect;
                    const from = context.from;
                    const sha = context.sha as VirtualCardData;
                    const targets = context.targets;
                    const count = from.losshp + 1;
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count,
                                filter(item, selected) {
                                    return (
                                        sha &&
                                        !targets.includes(item) &&
                                        [...targets, ...selected].every((v) =>
                                            room.isOtherKingdom(v, item)
                                        ) &&
                                        from.canUseCard(
                                            sha,
                                            [item],
                                            skill.name,
                                            { excluesCardTimesLimit: true }
                                        )
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `誓仇：你可以令${count}名角色成为此【杀】的目标`,
                            thinkPrompt: `誓仇`,
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'sha' &&
                data.from === player
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                sha: data.card.vdata,
                targets: data.targets,
            };
        },
        async cost(room, data: UseCardEvent, context) {
            const { targets } = context;
            return await data.becomTarget(targets);
        },
    })
);

machao.addSkill(zhuiji);
machao.addSkill(shichou);
