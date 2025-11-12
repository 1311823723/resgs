import { DamageType } from '../../../../core/event/event.types';
import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';

export const sunru = sgs.General({
    name: 'sunru',
    kingdom: 'wu',
    hp: 3,
    gender: Gender.Female,
});

export const yingjian = sgs.Skill({
    name: 'sunru.yingjian',
});

yingjian.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        auto_directline: 1,
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    const skill = this;
                    const sha = room.createVirtualCardByNone(
                        'sha',
                        undefined,
                        false
                    );
                    sha.custom.method = 1;
                    return {
                        selectors: {
                            target: room.createChoosePlayer({
                                step: 1,
                                count: 1,
                                filter(item, selected) {
                                    return from.canUseCard(
                                        sha.vdata,
                                        [item],
                                        skill.name,
                                        {
                                            excluesCardTimesLimit: true,
                                            excluesCardDistanceLimit: true,
                                        },
                                        selected
                                    );
                                },
                            }),
                        },
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: '影箭：你可以视为使用一张【杀】',
                            thinkPrompt: '影箭',
                        },
                    };
                },
            };
        },
        can_trigger(room, player, data: PhaseEvent) {
            return this.isOwner(player) && data.isOwner(player);
        },
        async cost(room, data: PhaseEvent, context) {
            const { from, targets } = context;
            const sha = room.createVirtualCardByNone('sha');
            sha.custom.method = 1;
            return await room.usecard({
                from,
                targets,
                card: sha,
                noPlayDirectLine: true,
                source: data,
                reason: this.name,
            });
        },
    })
);

export const shixin = sgs.Skill({
    name: 'sunru.shixin',
});

shixin.addEffect(
    sgs.TriggerEffect({
        auto_log: 1,
        trigger: EventTriggers.InflictDamage3,
        can_trigger(room, player, data: DamageEvent) {
            if (this.isOwner(player) && data.is(sgs.DataType.DamageEvent)) {
                const { damageType, to } = data;
                return damageType === DamageType.Fire && player === to;
            }
        },
        async cost(room, data: DamageEvent, context) {
            return data.prevent();
        },
    })
);

sunru.addSkill(yingjian);
sunru.addSkill(shixin);
