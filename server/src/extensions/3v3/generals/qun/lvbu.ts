import { EventTriggers } from '../../../../core/event/triggers';
import { DamageEvent } from '../../../../core/event/types/event.damage';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const lvbu = sgs.General({
    name: '3v3.lvbu',
    kingdom: 'qun',
    hp: 4,
    gender: Gender.Male,
});

export const zhanshen = sgs.Skill({
    name: '3v3.lvbu.zhanshen',
});

zhanshen.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.Lock],
        auto_log: 1,
        trigger: EventTriggers.ReadyPhaseStarted,
        can_trigger(room, player, data: PhaseEvent) {
            if (this.isOwner(player) && data.isOwner(player)) {
                const zhanshen = this.getData<string[]>('zhanshen') ?? [];
                return zhanshen.length > 0;
            }
        },
        getSelectors(room, context) {
            return {
                choose: () => {
                    const options = context.handles;
                    return {
                        selectors: {
                            option: room.createChooseOptions({
                                step: 1,
                                count: 1,
                                selectable: options,
                            }),
                        },
                        options: {
                            canCancle: false,
                            showMainButtons: false,
                            prompt: '战神：请选择一个效果获得',
                            thinkPrompt: this.name,
                        },
                    };
                },
            };
        },
        async choose(room, data, context) {
            const { from } = context;
            const handles = this.getData<string[]>('zhanshen');
            context.handles = handles;
            const req = await room.doRequest({
                player: from,
                get_selectors: {
                    selectorId: this.getSelectorName('choose'),
                    context,
                },
            });
            const skill_name = room
                .getResult(req, 'option')
                .result.at(0) as string;
            lodash.remove(handles, (v) => v === skill_name);
            this.setData('zhanshen', handles);
            return skill_name;
        },
        async effect(room, data, context) {
            const { from } = context;
            const skill_name = context.choose as string;
            await room.addEffect(skill_name, from);
        },
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    const effects = this.getData<string[]>('zhanshen') ?? [];
                    if (!effects.length) {
                        effects.push('3v3.lvbu.zhanshen.draw');
                        effects.push('3v3.lvbu.zhanshen.damage');
                        effects.push('3v3.lvbu.zhanshen.target');
                    }
                    if (
                        !effects.includes('3v3.lvbu.zhanshen.times') &&
                        room.skills.find(
                            (v) =>
                                v.name === '3v3.lvbu.xiaoxiong' &&
                                v.player === this.player
                        ) &&
                        this.player.role.includes('qianfeng')
                    ) {
                        effects.push('3v3.lvbu.zhanshen.times');
                    }
                    this.setData('zhanshen', effects);
                },
            },
        ],
    })
);

export const xiaoxiong = sgs.Skill({
    name: '3v3.lvbu.xiaoxiong',
});

xiaoxiong.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.QianFeng],
        lifecycle: [
            {
                trigger: EventTriggers.onObtain,
                async on_exec(room, data) {
                    if (this.player && this.player.role.includes('qianfeng')) {
                        const skill = room.skills.find(
                            (v) =>
                                v.name === '3v3.lvbu.zhanshen' &&
                                v.player === this.player
                        );
                        if (skill && skill.effects.length) {
                            const effects =
                                skill.effects
                                    .at(0)
                                    .getData<string[]>('zhanshen') ?? [];
                            if (!effects.includes('3v3.lvbu.zhanshen.times')) {
                                effects.push('3v3.lvbu.zhanshen.times');
                            }
                            skill.setData('zhanshen', effects);
                        }
                    }
                },
            },
        ],
    })
);

export const zhanshen_draw = sgs.TriggerEffect({
    name: '3v3.lvbu.zhanshen.draw',
    mark: ['mark.zhanshen.draw'],
    trigger: EventTriggers.DrawPhaseProceeding,
    can_trigger(room, player, data: PhaseEvent) {
        return this.isOwner(player) && data.isOwner(player);
    },
    async cost(room, data: PhaseEvent, context) {
        data.ratedDrawnum++;
        return true;
    },
});

export const zhanshen_damage = sgs.TriggerEffect({
    name: '3v3.lvbu.zhanshen.damage',
    mark: ['mark.zhanshen.damage'],
    trigger: EventTriggers.CauseDamage1,
    can_trigger(room, player, data) {
        return (
            this.isOwner(player) &&
            data.is(sgs.DataType.DamageEvent) &&
            data.from === player &&
            data.reason === 'sha'
        );
    },
    async cost(room, data: DamageEvent, context) {
        data.number++;
        return true;
    },
});

export const zhanshen_target = sgs.StateEffect({
    name: '3v3.lvbu.zhanshen.target',
    mark: ['mark.zhanshen.target'],
    [StateEffectType.TargetMod_CardLimit_ChooseCount](from, card) {
        if (this.isOwner(from) && card.name === 'sha') {
            return [1, 2];
        }
    },
});

export const zhanshen_time = sgs.StateEffect({
    name: '3v3.lvbu.zhanshen.times',
    mark: ['mark.zhanshen.times'],
    [StateEffectType.TargetMod_CorrectTime](from, card, target) {
        if (this.isOwner(from) && card.name === 'sha') {
            return 1;
        }
    },
});

lvbu.addSkill(zhanshen);
lvbu.addSkill(xiaoxiong);

sgs.loadTranslation({
    ['3v3.lvbu.zhanshen.draw']: '多摸牌',
    ['3v3.lvbu.zhanshen.damage']: '杀伤害+1',
    ['3v3.lvbu.zhanshen.target']: '杀目标+1',
    ['3v3.lvbu.zhanshen.times']: '杀次数+1',
    ['mark.zhanshen.draw']: '多模牌',
    ['mark.zhanshen.damage']: '杀伤害+1',
    ['mark.zhanshen.target']: '杀目标+1',
    ['mark.zhanshen.times']: '杀次数+1',
});
