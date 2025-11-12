import { caoang } from './tianfu/caoang';
import { liuxie } from './tianfu/liuxie';
import { fuwan } from './tianji/fuwan';
import { liuqi } from './tianji/liuqi';
import { xizhicai } from './tianjin/xizhicai';
import { dongyun } from './tianliang/dongyun';
import { maliang } from './tianquan/maliang';
import { machao } from './tiantong/machao';
import { pangtong } from './tiantong/pangtong';
import { mizhu } from './tianxiang/mizhu';
import { zhoufang } from './tianxiang/zhoufang';

export const XingHuoTianShu = sgs.Package('XingHuo.TianShu');

export const XingHuoTianXuan = sgs.Package('XingHuo.TianXuan');

export const XingHuoTianJi = sgs.Package('XingHuo.TianJi');
XingHuoTianJi.addGenerals([liuqi, fuwan]);

export const XingHuoTianQuan = sgs.Package('XingHuo.TianQuan');
XingHuoTianQuan.addGenerals([maliang]);

export const XingHuoYuHeng = sgs.Package('XingHuo.YuHeng');

export const XingHuoKaiYang = sgs.Package('XingHuo.KaiYang');

export const XingHuoYaoGuang = sgs.Package('XingHuo.YaoGuang');

export const XingHuoTianFu = sgs.Package('XingHuo.TianFu');
XingHuoTianFu.addGenerals([caoang, liuxie]);

export const XingHuoTianLiang = sgs.Package('XingHuo.TianLiang');
XingHuoTianLiang.addGenerals([dongyun]);

export const XingHuoTianJiN = sgs.Package('XingHuo.TianJiN');
XingHuoTianJiN.addGenerals([xizhicai]);

export const XingHuoTianTong = sgs.Package('XingHuo.TianTong');
XingHuoTianTong.addGenerals([pangtong, machao]);

export const XingHuoTianXiang = sgs.Package('XingHuo.TianXiang');
XingHuoTianXiang.addGenerals([mizhu, zhoufang]);

export const XingHuoQiSha = sgs.Package('XingHuo.QiSha');
