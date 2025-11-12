import { CardColor } from '../../../../core/card/card.types';
import { CustomString } from '../../../../core/custom/custom.type';
import { EventTriggers } from '../../../../core/event/triggers';
import { PindianEvent } from '../../../../core/event/types/event.pindian';
import { PhaseEvent } from '../../../../core/event/types/event.turn';
import { UseCardEvent } from '../../../../core/event/types/event.use';
import { Gender } from '../../../../core/general/general.type';
import { Skill } from '../../../../core/skill/skill';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const sunce = sgs.General({
    name: '3v3.sunce',
    kingdom: 'wu',
    hp: 4,
    gender: Gender.Male,
    lord: true,
});

export const jiang = sgs.copySkillWith('sunce.jiang', {
    name: '3v3.sunce.jiang',
});

export const hunzi = sgs.copySkillWith('ex.sunce.hunzi', {
    name: '3v3.sunce.hunzi',
});

export const yingzi = sgs.copySkillWith('3v3.zhouyu.yingzi', {
    name: '3v3.sunce.yingzi',
});

export const yinghun = sgs.copySkillWith('sunjian.yinghun', {
    name: '3v3.sunce.yinghun',
});

export const zhiba = sgs.Skill({
    name: '3v3.sunce.zhiba',
    global(room, to) {
        return this.player !== to && to.isSelfCamp(this.player);
    },
});

zhiba.addEffect(
    sgs.TriggerEffect({
        tag: [SkillTag.ZhuShuai],
        auto_log: 1,
        auto_directline: 1,
        trigger: EventTriggers.PlayPhaseProceeding,
        can_trigger(room, player, data: PhaseEvent) {
            return (
                this.player &&
                !this.isOwner(player) &&
                player.isSelfCamp(this.player) &&
                data.isOwner(player) &&
                player.canPindian([this.player], this.name)
            );
        },
        getSelectors(room, context) {
            return {
                skill_cost: () => {
                    const from = context.from;
                    return {
                        selectors: {},
                        options: {
                            canCancle: true,
                            showMainButtons: true,
                            prompt: `是否发动技能：制霸`,
                        },
                    };
                },
            };
        },
        context(room, player, data) {
            return {
                targets: [this.player],
            };
        },
        async cost(room, data, context) {
            const {
                from,
                targets: [target],
            } = context;
            return await room.pindian({
                from,
                targets: [target],
                source: data,
                reason: this.name,
                reqOptions: {
                    prompt: `@zhiba`,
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
            if (pindian.lose.includes(from)) {
                await room.chooseYesOrNo(
                    target,
                    { prompt: '@zhiba_obtain', thinkPrompt: this.name },
                    async () => {
                        await room.obtainCards({
                            player: target,
                            cards: [...pindian.cards.values()].filter(
                                (v) => v.area === room.discardArea
                            ),
                            source: data,
                            reason: this.name,
                        });
                    }
                );
            }
        },
    })
);

sunce.addSkill(jiang);
sunce.addSkill(hunzi);
sunce.addSkill(yingzi, true);
sunce.addSkill(yinghun, true);
sunce.addSkill(zhiba);
