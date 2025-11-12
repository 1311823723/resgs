import { cuiyan } from './yan/cuiyan';
import { jiangqin } from './yan/jiangqin';
import { gaolan } from './yong/gaolan';
import { luotong } from './zhi/luotong';

export const Ycww_Zhi = sgs.Package('YunChouWeiwo.Zhi');

Ycww_Zhi.addGenerals([luotong]);

export const Ycww_Yong = sgs.Package('YunChouWeiwo.Yong');

Ycww_Zhi.addGenerals([gaolan]);

export const Ycww_Yan = sgs.Package('YunChouWeiwo.Yan');

Ycww_Yan.addGenerals([cuiyan, jiangqin]);
