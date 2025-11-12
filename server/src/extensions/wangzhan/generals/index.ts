import { ganning } from './2025/ganning';
import { huangyueying } from './2025/huangyueying';
import { lingtong } from './2025/lingtong';
import { maliang } from './2025/maliang';
import { mizhu } from './2025/mizhu';
import { pangdegong } from './2025/pangdegong';
import { simayi } from './2025/simayi';
import { wenyang } from './2025/wenyang';
import { zhenji } from './2025/zhenji';
import { zhouyu } from './2025/zhouyu';
import { zhurong } from './2025/zhurong';

export const WangZhan = sgs.Package('WangZhan');
WangZhan.addGenerals([
    simayi,
    zhenji,
    huangyueying,
    ganning,
    zhouyu,
    zhurong,
    lingtong,
    wenyang,
    maliang,
    mizhu,
    pangdegong,
]);
