import type { GameRoom } from './core/room/room';
import { sgs } from './core/sgs';
import { diyPack } from './extensions/diy/catalog.generated';
import { wars2019 } from './wars2019';

export const diyId = 'wars_diy';

export function diyOptions(name = '[国战·自制测试]', password = '') {
    if (!diyPack.cards.length) throw Error('自制包已关闭');
    const opt = wars2019(name, password);
    const names = new Set(
        opt.generals.map((id) => sgs.getTranslation(id.split('.').at(-1))),
    );
    for (const card of diyPack.cards) {
        const id = 'diy.' + card.id;
        if (!sgs.generals.has(id) || names.has(card.name))
            throw Error('自制将未注册或与经典将重名 ' + card.name);
        opt.generals.push(id);
        names.add(card.name);
    }
    for (const card of diyPack.cards) {
        for (const id of card.companions) {
            if (!opt.generals.includes(id) || id === 'diy.' + card.id)
                throw Error(
                    card.name + ' 的珠联璧合对象不在同房其他武将中 ' + id,
                );
        }
    }
    opt.settings.datamode = diyId;
    opt.settings.diyRevision = String(diyPack.revision);
    return opt;
}

// 在试将房给房主的五个选项保留试将和一名可搭配的主将。仍由房主自由选择。
export function prepareDiyDraft(room: GameRoom, ownerId: string) {
    if (room.options.settings.datamode !== diyId) return;
    const owner = room.getPlayer(ownerId);
    if (!owner) return;
    const featured = diyPack.cards.find((c) => c.id === diyPack.featured);
    const general = room.getGeneral('diy.' + featured.id);
    const candidates = room.generalArea.generals.filter(
        (g) => g.id.startsWith('wars.') && !g.isDual() && general.sameAs(g),
    );
    const other =
        candidates.find((g) => featured.companions.includes(g.id)) ??
        candidates[0];
    if (!other) throw Error('自制试将缺少可选搭档');
    room.draftPriority = ownerId;
    owner.prechooses = [general.trueName, other.trueName];
}
