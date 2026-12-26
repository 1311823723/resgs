import { sgs } from './core/sgs';
import type { RoomOption } from './core/types';
import { activeIds, defaultLayout, KeleLayout } from './extensions/diy/packs';

export const warsId = 'wars_2019';
export const keleId = 'wars_kele';
export const keleTitle = '国战·尅乐';

// 使用本地注册表。2019 的五条记录与同名的新版只能保留一套。
export function wars2019(name = '[国战·2019]', password = ''): RoomOption {
    return makeWars2019(name, password, true);
}

export function warsKele(name = `[${keleTitle}]`, password = '', layout: KeleLayout = defaultLayout()): RoomOption {
    const room = warsKeleBase(name,password);
    const pool = new Set(room.generals);
    for(const id of activeIds(layout)){
        if(pool.has(id)||!sgs.generals.get(id)?.enable)throw Error('尅乐将池异常 '+id);
        pool.add(id);
    }
    // 珠联关系按全图鉴注册，搭档处于轮换席或停用包时本局不会同时出现。
    room.settings.keleLayout = JSON.stringify(layout);
    room.generals=[...pool];
    return room;
}

export function warsKeleBase(name = `[${keleTitle}]`, password = ''): RoomOption {
    return makeWars2019(name, password, false);
}

function makeWars2019(name: string, password: string, withLords: boolean): RoomOption {
    const factions = ['wei', 'shu', 'wu', 'qun'];
    function pack(key: string, size: number) {
        const source = sgs.packages.get(key);
        if (!source) throw Error('缺少国战包 ' + key);
        const entries = source.generals.filter(
            (g) =>
                typeof g.kingdom === 'string' &&
                factions.includes(g.kingdom) && !g.id.startsWith('wars.v2025.'),
        );
        if (entries.length !== size) throw Error('请核对国战包 ' + key);
        return entries;
    }
    const playable = [
        ...pack('WarsStandard.Wei', 15),
        ...pack('WarsStandard.Shu', 14),
        ...pack('WarsStandard.Wu', 14),
        ...pack('WarsStandard.Qun', 12),
        ...pack('WarsStandard.v2019', 5),
        ...pack('WarsPower.Zhen', 8),
        ...pack('WarsPower.Shi', 8),
    ];
    const lords = pack('WarsPower.Lords', 4);
    if (
        playable.some((g) => !g.enable || g.hidden) ||
        lords.some((g) => g.enable) ||
        new Set(playable.map((g) => g.name.split('.').at(-1))).size !== 76 ||
        factions.some(
            (f) =>
                playable.filter((g) => g.kingdom === f).length !== 19 ||
                lords.filter((g) => g.kingdom === f).length !== 1,
        )
    ) {
        throw Error('2019 将池的势力或版本异常');
    }
    // 普通曹操、刘备、孙权和张角保留。君主牌、首轮变身和装备替换一起开关。
    const generals = (withLords ? [...playable, ...lords] : playable).map((g) => g.id);
    const extensions = ['WarsStandardCards', 'WarsPowerCards'];
    if (
        new Set(generals).size !== (withLords ? 80 : 76) ||
        generals.some((id) => !sgs.generals.has(id)) ||
        extensions.some((key) => !sgs.packages.get(key)?.cards.length)
    ) {
        throw Error('2019 国战缺少武将或牌堆');
    }
    return {
        name,
        password,
        mode: 'wars',
        playerCountMax: 8,
        chooseGeneralCount: 5,
        responseTime: 15,
        chooseGeneralTIme: 35,
        luckyCardCount: 0,
        extensions,
        generals,
        settings: {
            datamode: withLords ? warsId : keleId,
            randomSeat: true,
            deputy: true,
            prohibitChat: false,
            dianjiang: false,
            zuobi: false,
            watchNext: true,
            banCountry: false,
            lord: withLords,
            lordEquip: withLords,
            aozhan: true,
            aozhan2: false,
            xianqu: 'mark',
            yinyangyu: 'mark',
            zhulianbihe: 'mark',
        },
    };
}
