import { lingcao } from './huben/lingcao';
import { luzhi } from './huben/luzhi';
import { tianchou } from './sibi/tianchou';

export const SiBi = sgs.Package('CuiCan.SiBi');

SiBi.addGenerals([tianchou]);

export const HuBen = sgs.Package('CuiCan.HuBen');

SiBi.addGenerals([luzhi, lingcao]);
