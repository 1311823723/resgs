import { Gender } from '../../../../core/general/general.type';

export const lidian = sgs.General({
    name: 'lidian',
    kingdom: 'wei',
    hp: 3,
    gender: Gender.Male,
});

export const wangxi = sgs.copySkillWith('wars.lidian.wangxi', {
    name: 'lidian.wangxi',
});

export const xunxun = sgs.copySkillWith('wars.lidian.xunxun', {
    name: 'lidian.xunxun',
});

lidian.addSkill(wangxi);
lidian.addSkill(xunxun);
