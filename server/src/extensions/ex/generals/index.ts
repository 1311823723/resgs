import { huangzhong } from './mfeng/huangzhong';
import { weiyan } from './mfeng/weiyan';
import { xunyu } from './mhuo/xunyu';
import { dengai } from './mshan/dengai';
import { jiangwei } from './mshan/jiangwei';
import { liushan } from './mshan/liushan';
import { sunce } from './mshan/sunce';
import { wangyi } from './myj2/wangyi';
import { bulianshi } from './myj2/bulianshi';
import { manchong } from './myj3/manchong';
import { jushou } from './myj4/jushou';
import { xiahouyuan } from './olfeng/xiahouyuan';
import { jiaxu } from './ollin/jiaxu';
import { sunjian } from './ollin/sunjian';
import { fazheng } from './olyj1/fazheng';
import { fazheng as m_fazheng } from './myj1/fazheng';
import { xusheng } from './olyj1/xusheng';
import { diaochan } from './qun/diaochan';
import { lvbu } from './qun/lvbu';
import { guanyu } from './shu/guanyu';
import { huangyueying } from './shu/huangyueying';
import { liubei } from './shu/liubei';
import { machao } from './shu/machao';
import { zhangfei } from './shu/zhangfei';
import { zhugeliang } from './shu/zhugeliang';
import { chengong } from './tenyj1/chengong';
import { lingtong } from './tenyj1/lingtong';
import { guanping } from './tenyj3/guanping';
import { caocao } from './wei/caocao';
import { guojia } from './wei/guojia';
import { lidian } from './wei/lidian';
import { simayi } from './wei/simayi';
import { xuchu } from './wei/xuchu';
import { zhangliao } from './wei/zhangliao';
import { zhenji } from './wei/zhenji';
import { daqiao } from './wu/daqiao';
import { ganning } from './wu/ganning';
import { huanggai } from './wu/huanggai';
import { luxun } from './wu/luxun';
import { sunquan } from './wu/sunquan';
import { sunshangxiang } from './wu/sunshangxiang';
import { zhouyu } from './wu/zhouyu';
import { yufan } from './myj3/yufan';
import { huatuo } from './qun/huatuo';

export const ExStandard = sgs.Package('Ex.Standard');

ExStandard.addGenerals([
    caocao,
    simayi,
    zhangliao,
    guojia,
    xuchu,
    zhenji,
    lidian,
]);
ExStandard.addGenerals([
    liubei,
    guanyu,
    zhangfei,
    machao,
    huangyueying,
    zhugeliang,
]);
ExStandard.addGenerals([
    sunquan,
    ganning,
    huanggai,
    zhouyu,
    daqiao,
    luxun,
    sunshangxiang,
]);
ExStandard.addGenerals([huatuo, lvbu, diaochan]);

export const ExMobileFeng = sgs.Package('Ex.MobileFeng');
ExMobileFeng.addGenerals([huangzhong, weiyan]);

export const ExMobileHuo = sgs.Package('Ex.MobileHuo');
ExMobileHuo.addGenerals([xunyu]);

export const ExMobileShan = sgs.Package('Ex.MobileShan');
ExMobileShan.addGenerals([dengai, liushan, jiangwei, sunce]);

export const ExMobileYj1 = sgs.Package('Ex.MobileYj1');
ExMobileYj1.addGenerals([m_fazheng]);

export const ExMobileYj2 = sgs.Package('Ex.MobileYj2');
ExMobileYj2.addGenerals([wangyi, bulianshi]);

export const ExMobileYj3 = sgs.Package('Ex.MobileYj3');
ExMobileYj3.addGenerals([manchong, yufan]);

export const ExMobileYj4 = sgs.Package('Ex.MobileYj4');
ExMobileYj4.addGenerals([jushou]);

export const ExOLFeng = sgs.Package('Ex.ExOLFeng');
ExOLFeng.addGenerals([xiahouyuan]);

export const ExOLLin = sgs.Package('Ex.ExOLLin');
ExOLLin.addGenerals([sunjian, jiaxu]);

export const OLExYj1 = sgs.Package('Ex.OLYj1');
OLExYj1.addGenerals([fazheng, xusheng]);

export const TenExYj1 = sgs.Package('Ex.TenYj1');
TenExYj1.addGenerals([lingtong, chengong]);

export const TenExYj3 = sgs.Package('Ex.TenYj3');
TenExYj3.addGenerals([guanping]);
