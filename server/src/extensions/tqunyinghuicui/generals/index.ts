import { zhugeke } from './bisheruchuang/zhugeke';
import { tianfeng } from './jijianganchu/tianfeng';
import { sunce } from './wangzhekejian/sunce';
import { zhaoyun } from './wangzhekejian/zhaoyun';
import { panfeng } from './wushuangshangjiang/panfeng';
import { yanrou } from './xiaohubeige/yanrou';
import { mateng } from './yijuntuqi/mateng';

export const XiaoHuBeiGe = sgs.Package('TenLieZhuan.XiaoHuBeiGe');
XiaoHuBeiGe.addGenerals([yanrou]);

export const WuShuangShangJiang = sgs.Package('TenQunYing.WuShuangShangJiang');
WuShuangShangJiang.addGenerals([panfeng]);

export const WangZheKeJian = sgs.Package('TenQunYing.WangZheKeJian');
WangZheKeJian.addGenerals([zhaoyun, sunce]);

export const YiJunTuQi = sgs.Package('TenQunYing.YiJunTuQi');
YiJunTuQi.addGenerals([mateng]);

export const BiSheRuChuang = sgs.Package('TenQunYing.BiSheRuChuang');
BiSheRuChuang.addGenerals([zhugeke]);

export const JiJiangAnChu = sgs.Package('TenQunYing.JiJiangAnChu');
JiJiangAnChu.addGenerals([tianfeng]);
