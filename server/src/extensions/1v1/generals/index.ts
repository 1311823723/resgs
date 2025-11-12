import { Gender } from '../../../core/general/general.type';
import { diaochan } from './qun/diaochan';
import { hansui } from './qun/hansui';
import { hejin } from './qun/hejin';
import { huatuo } from './qun/huatuo';
import { lvbu } from './qun/lvbu';
import { pangde } from './qun/pangde';
import { yanliangwenchou } from './qun/yanliangwenchou';
import { zhangjiao } from './qun/zhangjiao';
import { guanyu } from './shu/guanyu';
import { huangyueying } from './shu/huangyueying';
import { huangzhong } from './shu/huangzhong';
import { jiangwei } from './shu/jiangwei';
import { liubei } from './shu/liube';
import { machao } from './shu/machao';
import { menghuo } from './shu/menghuo';
import { weiyan } from './shu/weiyan';
import { xiangchong } from './shu/xiangchong';
import { zhangfei } from './shu/zhangfei';
import { zhaoyun } from './shu/zhaoyun';
import { zhugeliang } from './shu/zhugeliang';
import { zhurong } from './shu/zhurong';
import { caocao } from './wei/caocao';
import { caoren } from './wei/caoren';
import { dianwei } from './wei/dianwei';
import { guojia } from './wei/guojia';
import { niujin } from './wei/niujin';
import { simayi } from './wei/simayi';
import { xiahoudun } from './wei/xiahoudun';
import { xiahouyuan } from './wei/xiahouyuan';
import { xuchu } from './wei/xuchu';
import { xuhuang } from './wei/xuhuang';
import { zhangliao } from './wei/zhangliao';
import { zhenji } from './wei/zhenji';
import { daqiao } from './wu/daqiao';
import { ganning } from './wu/ganning';
import { huanggai } from './wu/huanggai';
import { luxun } from './wu/luxun';
import { lvmeng } from './wu/lvmeng';
import { sunjian } from './wu/sunjian';
import { sunquan } from './wu/sunquan';
import { sunshangxiang } from './wu/sunshangxiang';
import { sunyi } from './wu/sunyi';
import { xiaoqiao } from './wu/xiaoqiao';
import { zhoutai } from './wu/zhoutai';
import { zhouyu } from './wu/zhouyu';

export const wei = sgs.Package('1v1generals.Wei');

wei.addGenerals([
    caocao,
    simayi,
    xiahoudun,
    zhangliao,
    xuchu,
    guojia,
    zhenji,
    xiahouyuan,
    caoren,
    dianwei,
    xuhuang,
    niujin,
]);

export const shu = sgs.Package('1v1generals.Shu');

shu.addGenerals([
    liubei,
    guanyu,
    zhangfei,
    zhugeliang,
    zhaoyun,
    machao,
    huangyueying,
    weiyan,
    huangzhong,
    menghuo,
    zhurong,
    jiangwei,
    xiangchong,
]);

export const wu = sgs.Package('1v1generals.Wu');

wu.addGenerals([
    sunquan,
    ganning,
    lvmeng,
    huanggai,
    zhouyu,
    daqiao,
    luxun,
    sunshangxiang,
    xiaoqiao,
    zhoutai,
    sunjian,
    sunyi,
]);

export const qun = sgs.Package('1v1generals.Qun');

qun.addGenerals([
    huatuo,
    lvbu,
    diaochan,
    zhangjiao,
    yanliangwenchou,
    pangde,
    hejin,
    hansui,
]);
