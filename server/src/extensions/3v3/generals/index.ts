import { Gender } from '../../../core/general/general.type';
import { fuwan } from './qun/fuwan';
import { kongrong } from './qun/kongrong';
import { lvbu } from './qun/lvbu';
import { mateng } from './qun/mateng';
import { fazheng } from './shu/fazheng';
import { guanyu } from './shu/guanyu';
import { huangquan } from './shu/huangquan';
import { huoyi } from './shu/huoyi';
import { jiangwei } from './shu/jiangwei';
import { liubei } from './shu/liubei';
import { machao } from './shu/machao';
import { zhangfei } from './shu/zhangfei';
import { zhugeliang } from './shu/zhugeliang';
import { caocao } from './wei/caocao';
import { simayi } from './wei/simayi';
import { wenpin } from './wei/wenpin';
import { xiahoudun } from './wei/xiahoudun';
import { zhangliao } from './wei/zhangliao';
import { zhenji } from './wei/zhenji';
import { guyong } from './wu/guyong';
import { lusu } from './wu/lusu';
import { sunce } from './wu/sunce';
import { sunquan } from './wu/sunquan';
import { xusheng } from './wu/xusheng';
import { zhouyu } from './wu/zhouyu';
import { zhugejin } from './wu/zhugejin';

export const s7 = sgs.Package('3v3generals.wzs7');

s7.addGenerals([
    //wei
    caocao,
    simayi,
    xiahoudun,
    zhangliao,
    zhenji,
    'lidian',
    wenpin,
    //shu
    liubei,
    guanyu,
    zhangfei,
    machao,
    huangquan,
    zhugeliang,
    'ex.huangyueying',
    jiangwei,
    huoyi,
    fazheng,
    'liufeng',
    'dongyun',
    //wu
    sunquan,
    'wz.ganning',
    zhouyu,
    'ex.daqiao',
    'sunshangxiang',
    sunce,
    'lingtong',
    'ol.lingcao',
    'handang',
    'ex.yufan',
    guyong,
    'sundeng',
    lusu,
    xusheng,
    zhugejin,
    //qun
    'ex.huatuo',
    lvbu,
    'ex.diaochan',
    mateng,
    kongrong,
    fuwan,
]);
