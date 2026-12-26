import { keleLayout, kelePack } from './kele.generated';

export const packs = keleLayout.packs;
const starters = packs.flatMap(p => p.ids);
const slotPacks = packs.flatMap((p,i) => p.ids.map(() => i));
export const packStart = packs.map((_,i) => slotPacks.indexOf(i));
export const benchStart = starters.length;
const canonical = [...starters, ...keleLayout.reserve];
const factions = new Map(kelePack.cards.map(c => ['diy.' + c.id, [...c.factions].sort().join('/')]));
export const reserveKey = 'DiyWars.Reserve';
// 借调只影响发将位置。武将图鉴按正式归属注册一次。
export const forming = keleLayout.forming;
const owners = packs.map(p=>({...p,ids:p.ids.filter(id=>!forming.ids.includes(id))}));
export const catalog = [...owners, {key:reserveKey, name:'尅乐·轮换席', short:'轮换', ids:keleLayout.reserve}, forming];

// 每个房间持有自己的有序名单，末尾的轮换席不发将。图鉴始终展示原始归属。
export interface KeleLayout {
    ids: string[];
    enabled: boolean[];
}
export type PackAction =
    | {kind:'enable'; pack:number; enabled:boolean}
    | {kind:'swap'; incoming:string; outgoing:string}
    | {kind:'reset'};

export function defaultLayout(): KeleLayout {
    return {ids:canonical.slice(), enabled:packs.map(() => true)};
}

export function sameFactions(a: string, b: string) {
    return factions.has(a) && factions.get(a) === factions.get(b);
}

export function readLayout(raw: unknown): KeleLayout | undefined {
    if (typeof raw !== 'string') return;
    try {
        const layout: KeleLayout = JSON.parse(raw);
        const {ids, enabled} = layout;
        if (!Array.isArray(ids) || ids.length !== canonical.length ||
            new Set(ids).size !== ids.length || !ids.every(id => factions.has(id)) ||
            canonical.some((id,i) => !sameFactions(id,ids[i])) ||
            !Array.isArray(enabled) || enabled.length !== packs.length ||
            !enabled.every(v => typeof v === 'boolean')) return;
        return layout;
    } catch {
        return;
    }
}

export function activeIds(layout: KeleLayout) {
    return layout.ids.slice(0,benchStart).filter((_,i) => layout.enabled[slotPacks[i]]);
}

// 轮换时卡面的包名随房间位置变化，不修改全局图鉴。
export function roomPackLabel(layout: KeleLayout | undefined, id: string) {
    const i = layout?.ids.indexOf(id) ?? -1;
    if (i < 0) return;
    return i < benchStart ? packs[slotPacks[i]].short : '轮换';
}

export function updateLayout(layout: KeleLayout, action: PackAction): KeleLayout | undefined {
    if (action?.kind === 'reset') return defaultLayout();
    const ids = layout.ids.slice(), enabled = layout.enabled.slice();
    if (action?.kind === 'enable') {
        if (!Number.isInteger(action.pack) || action.pack < 0 || action.pack >= packs.length ||
            typeof action.enabled !== 'boolean') return;
        enabled[action.pack] = action.enabled;
    } else if (action?.kind === 'swap') {
        const i = ids.indexOf(action.incoming), j = ids.indexOf(action.outgoing);
        if (i < benchStart || j < 0 || j >= benchStart || !enabled[slotPacks[j]] ||
            !sameFactions(ids[i], ids[j])) return;
        [ids[i], ids[j]] = [ids[j], ids[i]];
    } else return;
    return {ids,enabled};
}
