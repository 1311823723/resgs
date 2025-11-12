import { Gender } from '../../../../core/general/general.type';

export const gongsunzan = sgs.General({
    name: 'xl.gongsunzan',
    kingdom: 'qun',
    hp: 2,
    gender: Gender.Male,
    isWars: true,
});

export const qushi = sgs.Skill({
    name: 'xl.gongsunzan.qushi',
});
export const yanxing = sgs.Skill({
    name: 'xl.gongsunzan.yanxing',
});
export const yicong = sgs.Skill({
    name: 'xl.gongsunzan.yicong',
});

gongsunzan.addSkill(qushi);
gongsunzan.addSkill(yanxing);
gongsunzan.addSkill(yicong);
