import { xuhuang } from './jiangxingduju/xuhuang';
import { caomao } from './longxuexuanhuang/caomao';
import { cs_bilan } from './shichangshi/bilan';
import { cs_duangui } from './shichangshi/duangui';
import { cs_gaowang } from './shichangshi/gaowang';
import { cs_guosheng } from './shichangshi/guosheng';
import { cs_hankui } from './shichangshi/hankui';
import { cs_lisong } from './shichangshi/lisong';
import { shichangshi } from './shichangshi/shichangshi';
import { cs_sunzhang } from './shichangshi/sunzhang';
import { cs_xiayun } from './shichangshi/xiayun';
import { cs_zhangrang } from './shichangshi/zhangrang';
import { cs_zhaozhong } from './shichangshi/zhaozhong';
import { maojie } from './sp/maojie';
import { qiaozhou } from './sp/qiaozhou';
import { zhangyi } from './sp/zhangyi';
import { lifeng } from './xiuliqiankun/lifeng';
import { lingcao } from './xiuliqiankun/lingcao';
import { liuzan } from './xiuliqiankun/liuzan';
import { sunru } from './xiuliqiankun/sunru';

export const MobileLongXuan = sgs.Package('MobileExclusive.LongXuan');

MobileLongXuan.addGenerals([caomao]);

export const MobileXiuLiQianKun = sgs.Package('MobileExclusive.XiuLiQianKun');

MobileXiuLiQianKun.addGenerals([
    lifeng,
    liuzan,
    lingcao,
    sunru,

    shichangshi,
    cs_zhangrang,
    cs_zhaozhong,
    cs_sunzhang,
    cs_bilan,
    cs_xiayun,
    cs_hankui,
    cs_lisong,
    cs_duangui,
    cs_guosheng,
    cs_gaowang,
]);

export const JiangXing = sgs.Package('MobileExclusive.JiangXing');

JiangXing.addGenerals([xuhuang]);

export const Sp = sgs.Package('MobileExclusive.Sp');

JiangXing.addGenerals([maojie, qiaozhou, zhangyi]);
