import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { TurnEvent } from '../../../../core/event/types/event.turn';
import { General } from '../../../../core/general/general';
import { Gender } from '../../../../core/general/general.type';
import { Skill } from '../../../../core/skill/skill';
import { SkillTag } from '../../../../core/skill/skill.types';

export const zuoci = sgs.General({
    name: 'zuoci',
    kingdom: 'qun',
    hp: 3,
    gender: Gender.Male,
});

export const xinsheng = sgs.Skill({
    name: 'zuoci.xinsheng',
});

xinsheng.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.InflictDamaged,
        can_trigger(room, player, data: DamageEvent) {
            return this.isOwner(player) && player === data.to;
        },
        context(room, player, data: DamageEvent) {
            return {
                maxTimes: data.number,
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const general = room.generalArea.get(
                1,
                sgs.DataType.General,
                'random'
            );
            if (general.length) {
                await room.addHuashen(
                    from,
                    general.at(0),
                    'mark.huashen',
                    false
                );
            }
            return true;
        },
    })
);

export const huashen = sgs.Skill({
    name: 'zuoci.huashen',
});

huashen.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.GameStarted,
        can_trigger(room, player, data) {
            return this.isOwner(player);
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const generals = room.getGenerals(context.generals);
                    return {
                        selectors: {
                            general: room.createChooseGeneral({
                                step: 1,
                                count: 1,
                                selectable: generals,
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '化身',
                                    timebar: room.responseTime,
                                    prompt: '化身：请选择一张武将牌“化身”',
                                    buttons: ['confirm'],
                                },
                                onChange(type, item, selected) {
                                    if (!selected) return;
                                    if (selected.length === 0) {
                                        this.selectors.general?.render_buttons?.(
                                            ['confirm']
                                        );
                                    } else {
                                        const skills =
                                            selected[0].skills.filter((v) => {
                                                const data = sgs.getSkill(v);
                                                if (!data) return;
                                                return !data.effects.find(
                                                    (e) => {
                                                        const effect =
                                                            sgs.getEffect(e);
                                                        if (!effect)
                                                            return false;
                                                        return (
                                                            effect.tag.includes(
                                                                SkillTag.Lord
                                                            ) ||
                                                            effect.tag.includes(
                                                                SkillTag.Limit
                                                            ) ||
                                                            effect.tag.includes(
                                                                SkillTag.Awake
                                                            )
                                                        );
                                                    }
                                                );
                                            });
                                        this.selectors.general?.render_buttons?.(
                                            skills.length === 0
                                                ? ['none_skill']
                                                : skills
                                        );
                                    }
                                },
                                filter_buttons(item, selected) {
                                    if (item === 'none_skill') {
                                        return false;
                                    }
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: '化身',
                        },
                    };
                },
            };
        },
        async cost(room, data, context) {
            const { from } = context;
            const generals = room.generalArea.get(
                2,
                sgs.DataType.General,
                'random'
            );
            for (const general of generals) {
                await room.addHuashen(from, general, 'mark.huashen', false);
            }
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            const huashen = from.upArea.generals.filter((v) =>
                v.hasMark('mark.huashen')
            );
            context.generals = room.getGeneralIds(huashen);
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = req.result.results.general.windowResult.at(0);
            if (result) {
                const oldskill = this.player.getData('huashen_skill') as Skill;
                if (oldskill) oldskill.removeSelf();
                const skill = await room.addSkill(result, from, {
                    showui: 'default',
                    source: this.name,
                });
                from.setData('huashen_skill', skill);
                from.setMark('mark.huashen.skill', result, {
                    visible: true,
                    source: this.name,
                });
                const general = req.result.results.general.result.at(
                    0
                ) as General;
                from.setProperty('kingdom', general.kingdom);
                from.setProperty('_gender', general.gender);
            }
        },
        lifecycle: [
            {
                trigger: EventTriggers.onLose,
                async on_exec(room, data) {
                    const huashen = this.player.upArea.generals.filter((v) =>
                        v.hasMark('mark.huashen')
                    );
                    for (const general of huashen) {
                        await room.removeHuashen(
                            this.player,
                            general,
                            'mark.huashen',
                            false
                        );
                    }
                    if (this.player) {
                        this.player.setProperty('kingdom', 'qun');
                        this.player.setProperty('_gender', Gender.None);
                        const skill = this.player.getData(
                            'huashen_skill'
                        ) as Skill;
                        if (skill) skill.removeSelf();
                        this.player.removeMark('mark.huashen.skill');
                    }
                },
            },
        ],
    })
);

huashen.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: [EventTriggers.TurnStart, EventTriggers.TurnEnd],
        can_trigger(room, player, data: TurnEvent) {
            return (
                this.isOwner(player) &&
                data.player === player &&
                player.upArea.generals.filter((v) => v.hasMark('mark.huashen'))
                    .length > 0
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const generals = room.getGenerals(context.generals);
                    return {
                        selectors: {
                            general: room.createChooseGeneral({
                                step: 1,
                                count: 1,
                                selectable: generals,
                                selecte_type: 'win',
                                windowOptions: {
                                    title: '化身',
                                    timebar: room.responseTime,
                                    prompt: '化身：请选择一张武将牌“化身”',
                                    buttons: ['confirm'],
                                },
                                onChange(type, item, selected) {
                                    if (!selected) return;
                                    if (selected.length === 0) {
                                        this.selectors.general?.render_buttons?.(
                                            ['confirm']
                                        );
                                    } else {
                                        const skills =
                                            selected[0].skills.filter((v) => {
                                                const data = sgs.getSkill(v);
                                                if (!data) return;
                                                return !data.effects.find(
                                                    (e) => {
                                                        const effect =
                                                            sgs.getEffect(e);
                                                        if (!effect)
                                                            return false;
                                                        return (
                                                            effect.tag.includes(
                                                                SkillTag.Lord
                                                            ) ||
                                                            effect.tag.includes(
                                                                SkillTag.Limit
                                                            ) ||
                                                            effect.tag.includes(
                                                                SkillTag.Awake
                                                            )
                                                        );
                                                    }
                                                );
                                            });
                                        this.selectors.general?.render_buttons?.(
                                            skills.length === 0
                                                ? ['none_skill']
                                                : skills
                                        );
                                    }
                                },
                                filter_buttons(item, selected) {
                                    if (item === 'none_skill') {
                                        return false;
                                    }
                                    return true;
                                },
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            thinkPrompt: '化身',
                        },
                    };
                },
            };
        },
        async effect(room, data, context) {
            const { from } = context;
            const huashen = from.upArea.generals.filter((v) =>
                v.hasMark('mark.huashen')
            );
            context.generals = room.getGeneralIds(huashen);
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const result = req.result.results.general.windowResult.at(0);
            if (result) {
                const oldskill = this.player.getData('huashen_skill') as Skill;
                if (oldskill) oldskill.removeSelf();
                const skill = await room.addSkill(result, from, {
                    showui: 'default',
                    source: this.name,
                });
                from.setData('huashen_skill', skill);
                from.setMark('mark.huashen.skill', result, {
                    visible: true,
                    source: this.name,
                });
                const general = req.result.results.general.result.at(
                    0
                ) as General;
                from.setProperty('kingdom', general.kingdom);
                from.setProperty('_gender', general.gender);
            }
        },
    })
);

zuoci.addSkill(xinsheng);
zuoci.addSkill(huashen);

sgs.loadTranslation({
    ['none_skill']: '没有可用技能',
    ['mark.huashen.skill']: '化身',
});
