import { jianggan } from './dunjiatianshu/jianggan';
import { shamoke } from './shilujinzhong/shamoke';

export const DunJiaTianShu = sgs.Package('TenActivity.DunJiaTianShu');

DunJiaTianShu.addGenerals([jianggan]);

export const ShiLuJinZhong = sgs.Package('TenActivity.ShiLuJinZhong');

ShiLuJinZhong.addGenerals([shamoke]);
