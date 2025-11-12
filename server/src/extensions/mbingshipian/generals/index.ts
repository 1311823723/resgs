import { guoyuan } from './guoyuan';
import { taishici } from './taishici';
import { weiyan } from './weiyan';

export const MobileBs_Zheng = sgs.Package('MobileBs.Zheng');

MobileBs_Zheng.addGenerals([taishici, guoyuan]);

export const MobileBs_Shi = sgs.Package('MobileBs.Shi');

MobileBs_Shi.addGenerals([weiyan]);
