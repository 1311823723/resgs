import { Gender } from '../../../core/general/general.type';
import { guanyu } from './guanyu';
import { huangfusong } from './huangfusong';
import { lukang } from './lukang';
import { luxun } from './luxun';
import { zhugeliang } from './zhugeliang';

export const wumiao = sgs.Package('TenExclusive.WuMiao');

wumiao.addGenerals([huangfusong, guanyu, zhugeliang, luxun, lukang]);
