import { Gender } from '../../core/general/general.type';
import { diyPack } from './catalog.generated';
import { kelePack } from './kele.generated';
import { installKele } from './kele';
import { installDiySkills } from './skills';
import { catalog } from './packs';

// 基础包加载完成后执行。客户端和服务端共用同一份注册逻辑。
export function installDiy() {
    installKele(kelePack.cards);
    const cards = [...new Map([...diyPack.cards,...kelePack.cards].map(c=>[c.id,c])).values()];
    installDiySkills(new Set(diyPack.cards.flatMap((c) => c.skills)));
    const byId = new Map(cards.map(c => ['diy.'+c.id,c]));
    sgs.loadTranslation({DiyWars:'国战·尅乐'});
    const groups = catalog.slice();
    const extra = [...byId.keys()].filter(id => !catalog.some(p => p.ids.includes(id)));
    if (extra.length) groups.push({key:'DiyWars.Trial',name:'单卡试将',short:'试将',ids:extra});
    for (const group of groups) {
        sgs.loadTranslation({[group.key]:group.name});
        const pkg = sgs.Package(group.key, 'WarsStandardGenerals');
        for (const id of group.ids) {
            const card = byId.get(id);
            const name = 'diy.' + card.id;
            if (sgs.generals.has(name)) throw Error('自制武将重复 ' + name);
            const kingdom =
                card.factions.length === 1 ? card.factions[0] : card.factions;
            const general = sgs.General({
                name,
                isWars: true,
                kingdom,
                gender:
                    card.gender === 'male'
                        ? Gender.Male
                        : card.gender === 'female'
                          ? Gender.Female
                          : Gender.None,
                hp: card.hp,
                skills: card.skills.slice(),
            });
            pkg.addGenerals([general]);
            const image = 'diy-portrait/' + card.id;
            sgs.loadTranslation({ [card.id]: card.name, [name]: card.name });
            sgs.GeneralSetting(general, {
                id: card.cardNo ?? card.id,
                version: group.short,
                title: card.title,
                painter: card.painter,
                image_url: image,
                image_dual_url: image,
                image_self_url: image,
            });
            if (card.avatar) sgs.generalAssets[name].avatarCrop = card.avatar;
        }
    }
    for (const card of cards) {
        for (const id of card.companions) {
            if (!sgs.generals.has(id)) throw Error('找不到珠联璧合对象 ' + id);
            sgs.setRelationship('diy.' + card.id, id);
        }
    }
}
