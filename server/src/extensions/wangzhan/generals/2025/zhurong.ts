import { EventTriggers } from '../../../../core/event/triggers';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, PriorityType } from '../../../../core/skill/skill.types';

export const zhurong = sgs.General({
    name: 'wz.zhurong',
    kingdom: 'shu',
    hp: 4,
    gender: Gender.Female,
});

export const juxiang = sgs.Skill({
    name: 'wz.zhurong.juxiang',
});

juxiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.CardEffectStart,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'nanmanruqin' &&
                data.current.target === player
            );
        },
        async cost(room, data: UseCardEvent, context) {
            return await data.invalidCurrent();
        },
    })
);

juxiang.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        priorityType: PriorityType.General,
        trigger: EventTriggers.UseCardEnd3,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card.name === 'nanmanruqin' &&
                data.from !== player &&
                data.card.hasSubCards()
            );
        },
        async cost(room, data: UseCardEvent, context) {
            const { from } = context;
            return await room.obtainCards({
                player: from,
                cards: data.card.subcards,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const lieren = sgs.Skill({
    name: 'wz.zhurong.lieren',
});

lieren.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        forced: 'cost',
        trigger: EventTriggers.AssignTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.is(sgs.DataType.UseCardEvent) &&
                data.from === player &&
                data.card &&
                data.card.name === 'sha' &&
                data.current.target &&
                data.targetCount === 1 &&
                player.canPindian([data.current.target])
            );
        },
        context(room, player, data: UseCardEvent) {
            return {
                targets: [data.current.target],
            };
        },
        async cost(room, data, context) {
            const { from, targets } = context;
            return await room.pindian({
                from,
                targets,
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: 'lieren_pindian',
                    thinkPrompt: this.name,
                },
            });
        },
        async effect(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            const pindian = context.cost as PindianEvent;
            if (pindian.win === from) {
                const effect = await room.addEffect('wz.lieren.delay', from);
                effect.setData('data', data);
                effect.setData('target', target);
            }
        },
    })
);

export const lieren_delay = sgs.TriggerEffect({
    name: 'wz.lieren.delay',
    auto_directline: 1,
    trigger: EventTriggers.UseCardEnd3,
    can_trigger(room, player, data) {
        return this.isOwner(player) && this.getData('data') === data;
    },
    context(room, player, data) {
        return {
            targets: [this.getData('target')],
        };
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
                            count: 1,
                            filter(item, selected) {
                                return item !== target && item !== from;
                            },
                        }),
                    },
                    options: {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: `烈刃：你可以对除${target.gameName}外的一名角色造成一点伤害`,
                        thinkPrompt: `烈刃`,
                    },
                };
            },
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
        const to = room.getResultPlayers(req).at(0);
        await this.removeSelf();
        return await room.damage({
            from: from,
            to,
            source: data,
            reason: this.name,
        });
    },
});

zhurong.addSkill(juxiang);
zhurong.addSkill(lieren);
