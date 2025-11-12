import { Gender } from '../../../core/general/general.type';
import { diaochan } from './qun/diaochan';
import { huatuo } from './qun/huatuo';
import { lvbu } from './qun/lvbu';
import { guanyu } from './shu/guanyu';
import { huangyueying } from './shu/huangyueying';
import { liubei } from './shu/liubei';
import { machao } from './shu/machao';
import { yiji } from './shu/yiji';
import { zhangfei } from './shu/zhangfei';
import { zhaoyun } from './shu/zhaoyun';
import { zhugeliang } from './shu/zhugeliang';
import { caocao } from './wei/caocao';
import { guojia } from './wei/guojia';
import { simayi } from './wei/simayi';
import { xiahoudun } from './wei/xiahoudun';
import { xuchu } from './wei/xuchu';
import { zhangliao } from './wei/zhangliao';
import { zhenji } from './wei/zhenji';
import { daqiao } from './wu/daqiao';
import { ganning } from './wu/ganning';
import { huanggai } from './wu/huanggai';
import { luxun } from './wu/luxun';
import { lvmeng } from './wu/lvmeng';
import { sunquan } from './wu/sunquan';
import { sunshangxiang } from './wu/sunshangxiang';
import { zhouyu } from './wu/zhouyu';

export const StandardGenerals = sgs.Package('StandardGenerals');

StandardGenerals.addGenerals([
    caocao,
    simayi,
    xiahoudun,
    zhangliao,
    xuchu,
    guojia,
    zhenji,
    sgs.General({
        name: 'yangxiu',
        kingdom: 'wei',
        hp: 3,
        gender: Gender.Male,
    }),
    //shu
    liubei,
    guanyu,
    zhangfei,
    zhugeliang,
    zhaoyun,
    machao,
    huangyueying,
    yiji,
    //wu
    sunquan,
    ganning,
    lvmeng,
    huanggai,
    zhouyu,
    daqiao,
    luxun,
    sunshangxiang,
    huatuo,
    lvbu,
    diaochan,
    sgs.General({
        name: 'huaxiong',
        kingdom: 'qun',
        hp: 6,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'yuanshu',
        kingdom: 'qun',
        hp: 4,
        gender: Gender.Male,
    }),
    sgs.General({
        name: 'gongsunzan',
        kingdom: 'qun',
        hp: 4,
        gender: Gender.Male,
    }),
]);
