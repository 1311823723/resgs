import { EventTriggers } from '../../../../core/event/triggers';
import {
    OpenEvent,
    RemoveEvent,
} from '../../../../core/event/types/event.state';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { StateEffectType } from '../../../../core/skill/skill.types';

export const caoang = sgs.General({
    name: 'xl.caoang',
    kingdom: 'wei',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const xiaolian = sgs.Skill({
    name: 'xl.caoang.xiaolian',
});
xiaolian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.StateChanged,
        can_trigger(room, player, data: OpenEvent) {
            if (
                this.isOwner(player) &&
                data.is(sgs.DataType.OpenEvent) &&
                this.skill &&
                this.skill.sourceGeneral &&
                data.generals.includes(this.skill.sourceGeneral)
            ) {
                const open = room.getHistorys(
                    sgs.DataType.OpenEvent,
                    (v) =>
                        v !== data &&
                        v.generals.includes(this.skill.sourceGeneral)
                );
                return open.length < 1;
            }
        },
        async cost(room, data, context) {
            return true;
        },
        async effect(room, data, context) {
            const { from } = context;
            for (let i = 0; i < 2; i++) {
                await room.moveFiled(
                    from,
                    'e',
                    {
                        canCancle: true,
                        showMainButtons: true,
                        prompt: {
                            text: '@xiaolian',
                            values: [{ type: 'number', value: 2 - i }],
                        },
                        thinkPrompt: this.name,
                    },
                    data,
                    this.name
                );
            }
        },
    })
);

xiaolian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.StateChange,
        can_trigger(room, player, data: RemoveEvent) {
            return (
                data.is(sgs.DataType.RemoveEvent) &&
                this.isOwner(player) &&
                data.general === this.skill?.sourceGeneral
            );
        },
        context(room, player, data) {
            const targets = room.getPlayerByFilter((v) =>
                room.sameAsKingdom(player, v)
            );
            return {
                targets,
            };
        },
        async effect(room, data, context) {
            const { targets } = context;

            for (const target of targets) {
                await room.drawCards({
                    player: target,
                    source: data,
                    reason: this.name,
                });
            }
        },
    })
);

export const kangkai = sgs.Skill({
    name: 'xl.caoang.kangkai',
});

kangkai.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        forced: 'cost',
        trigger: EventTriggers.BecomeTargeted,
        can_trigger(room, player, data: UseCardEvent) {
            return (
                this.isOwner(player) &&
                data.card &&
                data.card.name === 'sha' &&
                room.sameAsKingdom(player, data.current.target) &&
                this.skill &&
                this.skill.sourceGeneral
            );
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const from = context.targets.at(0);
                    return {
                        selectors: {
                            player: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '慷愾：你可以选择一名角色，令其获得“飞影”',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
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
            const target = room.getResultPlayers(req).at(0);
            if (target) {
                room.directLine(from, [target]);
                await room.addSkill('xl.caoang.feiying', target, {
                    source: this.name,
                    showui: 'default',
                });
                if (target !== from) {
                    await room.recoverhp({
                        player: target,
                        number: 1,
                        source: data,
                        reason: this.name,
                    });
                    await room.restore({
                        player: target,
                        source: data,
                        reason: this.name,
                    });
                }
            }
            await room.remove({
                player: from,
                general: this.skill.sourceGeneral,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const feiying = sgs.Skill({
    name: 'xl.caoang.feiying',
});

feiying.addEffect(
    sgs.StateEffect({
        [StateEffectType.Distance_Correct](from, to) {
            if (this.isOwner(to)) {
                return 1;
            }
        },
    })
);

caoang.addSkill(xiaolian);
caoang.addSkill(kangkai);
caoang.addSkill(feiying, true);

sgs.loadTranslation({
    ['@xiaolian']: '孝廉：你可以移动场上至多两张装备牌（还剩{0}次）',
});
