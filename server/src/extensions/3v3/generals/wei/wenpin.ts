import { Gender } from '../../../../core/general/general.type';
import { SkillTag, StateEffectType } from '../../../../core/skill/skill.types';

export const wenpin = sgs.General({
    name: '3v3.wenpin',
    kingdom: 'wei',
    hp: 4,
    gender: Gender.Male,
});

export const zhenwei = sgs.Skill({
    name: '3v3.wenpin.zhenwei',
});

zhenwei.addEffect(
    sgs.StateEffect({
        tag: [SkillTag.Lock],
        [StateEffectType.Distance_Correct](from, to) {
            if (
                this.player &&
                this.player.getSelfCampPlayers().includes(to) &&
                this.player.getOhterCampPlayers().includes(from)
            ) {
                return 1;
            }
        },
    })
);

wenpin.addSkill(zhenwei);
