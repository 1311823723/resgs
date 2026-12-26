// 只导入明确启用、具备技能实现的牌。图录文本永不作为代码执行。
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const dir = path.resolve(__dirname, '../server/src/extensions/diy');
const source = path.resolve(__dirname, 'roster');
const read = (file) =>
    JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const kingdoms = { 魏: 'wei', 蜀: 'shu', 吴: 'wu', 群: 'qun' };

function compile(pack, catalog, kele = false) {
    assert.equal(typeof pack.enabled, 'boolean');
    if (!pack.enabled) return [];
    assert.ok(
        Number.isSafeInteger(pack.revision) && pack.revision > 0,
        '缺少版本号',
    );
    const ids = new Set(),
        names = new Set();
    const entries = pack.cards.map((item) => {
        const id = item.id;
        assert.match(id, /^LTKHeroCard\d+$/);
        const matches = catalog.filter((c) => c.id === id);
        assert.equal(matches.length, 1, '图录 ID 缺失或重复 ' + id);
        const c = matches[0];
        assert.ok(
            !ids.has(id) && (kele || !names.has(c.name)),
            '同名武将只启用一版 ' + c.name,
        );
        ids.add(id);
        names.add(c.name);
        assert.equal(c.hpUnit, '阴阳鱼', id);
        // 定稿可以调整势力，原卡图录保留原始版本。
        const printed = (kele && item.factions !== undefined) ? item.factions : c.factions;
        assert.ok([1.5, 2].includes(c.hp) && Array.isArray(printed) && [1, 2].includes(printed.length), id);
        const factions = printed.map((f) => kingdoms[f]);
        assert.ok(
            factions.every(Boolean) &&
                new Set(factions).size === factions.length,
            '势力无效 ' + id,
        );
        assert.ok(
            ['male', 'female', 'none'].includes(item.gender),
            '需要指定性别 ' + id,
        );
        const bind = (labels, mappings) => {
            assert.deepEqual(
                Object.keys(mappings ?? {}).sort(),
                [...labels].sort(),
                '缺少或多余的映射 ' + id,
            );
            return labels.map((label) => {
                const key = mappings[label];
                assert.match(key, /^[a-zA-Z0-9_]+(?:\.[a-zA-Z0-9_]+)*$/);
                return key;
            });
        };
        const skills = bind(
            c.skills.map((s) => s.name),
            item.skills,
        );
        // 旧卡稿和技能 ID 保持不变，定稿可按原技能名覆盖名称。
        const aliases = kele ? item.skillNames ?? {} : {};
        for (const [name, alias] of Object.entries(aliases)) {
            assert.ok(c.skills.some(s => s.name === name) && typeof alias === 'string' && alias.trim(), '无效技能改名 ' + id);
        }
        const labels = c.skills.map((s) => aliases[s.name] ?? s.name);
        if (kele) {
            for (const label of labels) {
                assert.equal(Array.from(label.trim()).length, 2, id + ' 技能名须为两个字「' + label + '」');
            }
        }
        assert.equal(new Set(labels).size, labels.length, '卡内技能名重复 ' + id);
        assert.ok(
            skills.length && new Set(skills).size === skills.length,
            '技能重复或为空 ' + id,
        );
        const companions = kele ? item.companions : bind(c.companions, item.companions);
        assert.ok(Array.isArray(companions) && !companions.includes('diy.'+id));
        const rect = item.portrait ?? pack.portrait;
        assert.ok(
            Array.isArray(rect) &&
                rect.length === 4 &&
                rect.every(Number.isInteger) &&
                rect[0] >= 0 &&
                rect[1] >= 0 &&
                rect[2] > 0 &&
                rect[3] > 0,
            '请设置头像显示区域 ' + id,
        );
        if (item.avatar !== undefined) {
            // 位置相对于 V1 的 250 × 292 插画控件，独立于原图分辨率。
            const crop = item.avatar;
            assert.ok(Array.isArray(crop) && crop.length === 3 && crop.every(Number.isInteger),
                '头像应为 [左, 上, 边长] ' + id);
            const [x, y, size] = crop;
            assert.ok(x >= 0 && y >= 0 && size > 0 && x + size <= 250 && y + size <= 292,
                '头像越界 ' + id);
        }
        assert.equal(c.image, 'LTKHeroCard/' + id + '.jpg');
        if (item.artwork !== undefined)
            assert.equal(item.artwork, '原画/' + id + '.png', '独立原画须与卡稿编号一致 ' + id);
        return {
            id,
            name: c.name,
            title: kele ? item.title ?? c.title : c.title,
            ...(kele && item.painter ? {painter:item.painter} : {}),
            cardNo: c.cardNo,
            hp: c.hp,
            factions,
            gender: item.gender,
            skills,
            companions,
            portrait: rect,
            ...(item.avatar ? { avatar: item.avatar } : {}),
            ...(item.artwork ? { artwork: item.artwork } : {}),
            ...(kele ? { labels, descriptions: c.skills.map(s=>item.descriptions?.[s.name] ?? s.text) } : {}),
        };
    });
    if (!kele) assert.ok(ids.has(pack.featured), '试将 ID 未启用');
    return entries;
}

// 同一张牌只有一份图鉴数据。临时借出的牌按本房使用位置发将。
function compilePacks(cards, plan) {
    const byId = new Map(cards.map(c => [c.id, c]));
    const used = new Set();
    const packs = plan.packs.filter(p => p.now).map((p,i) => {
        const name = p.series + '·' + p.name;
        const key = 'DiyWars.P' + String(i + 1).padStart(2, '0');
        const dual = p.now.length === 6;
        assert.ok(dual || p.now.length === 8, name + ' 必须是八张单势力或六张双势力');
        const counts = {wei:0, shu:0, wu:0, qun:0};
        const pairs = new Set();
        for (const id of p.now) {
            assert.ok(byId.has(id) && !used.has(id), name + ' 缺失或重复 ' + id);
            used.add(id);
            const fs = byId.get(id).factions;
            assert.equal(fs.length, dual ? 2 : 1, name + ' 不可混用单、双势力');
            for (const f of fs) counts[f]++;
            if (dual) pairs.add([...fs].sort().join('/'));
        }
        if (dual) assert.equal(pairs.size, 6, name + ' 六种双势力组合须各有一张');
        assert.ok(Object.values(counts).every(n=>n===(dual?3:2)), name + ' 四势力人数不相等');
        return {key, name, short:p.name, ids:p.now.map(id=>'diy.' + id)};
    });
    assert.equal(packs.length, 7);
    assert.equal(packs.filter(p=>p.ids.length===6).length, 2);
    assert.equal(new Set(packs.map(p=>p.name)).size, 7);
    const draft = plan.forming;
    const loans = new Map();
    for (const p of plan.packs.filter(p=>p.loan)) {
        const {id, vacancy}=p.loan;
        assert.ok(p.now.includes(id) && draft.slots.includes(id) && !loans.has(id));
        const f = vacancy.match(/^待设计·([魏蜀吴群])\d+$/)?.[1];
        assert.deepEqual(byId.get(id).factions,[kingdoms[f]]);
        loans.set(id,p.name);
    }
    const expected = ['魏','魏','蜀','蜀','吴','吴','群','群'];
    assert.equal(draft.slots.length,expected.length);
    assert.equal(new Set(draft.slots).size,expected.length);
    const slots = draft.slots.map((id,i)=>{
        const f = expected[i];
        if(id.startsWith('待设计·')){
            assert.equal(id.replace(/\d+$/,''),'待设计·'+f);
            return {f, id:'', lentTo:''};
        }
        assert.ok(byId.has(id) && (!used.has(id) || loans.has(id)), '筹备包缺失或重复 '+id);
        assert.deepEqual(byId.get(id).factions,[kingdoms[f]],'筹备包势力不符 '+id);
        used.add(id);
        return {f,id:'diy.'+id,lentTo:loans.get(id)??''};
    });
    const forming = {key:'DiyWars.NewChapter', name:draft.series+'·'+draft.name, short:draft.name,
        slots,ids:slots.map(s=>s.id).filter(Boolean)};
    assert.equal(forming.ids.length,6);
    const reserve = cards.filter(c=>!used.has(c.id));
    assert.equal(reserve.length, 2);
    for(const c of reserve) assert.ok(cards.some(g=>packs.some(p=>p.ids.includes('diy.'+g.id)) &&
        [...g.factions].sort().join() === [...c.factions].sort().join()), '没有轮换位置 '+c.id);
    return {packs, reserve:reserve.map(c=>'diy.'+c.id), forming};
}

function generate() {
    const pack = read(path.join(dir, 'pack.json'));
    const catalog = read(path.join(source, 'cards.json')).cards;
    const cards = compile(pack, catalog);
    const batch = read(path.join(dir,'kele.json'));
    const kele = compile({...batch, enabled:true},catalog,true);
    assert.equal(kele.length,59);
    const layout = compilePacks(kele, read(path.resolve(__dirname,'roster/packs.json')));
    assert.equal(new Set(kele.flatMap(c=>c.skills)).size,132);
    for(const c of cards){
        const shared=kele.find(k=>k.id===c.id);
        if(shared) for(const k of Object.keys(c))assert.deepEqual(shared[k],c[k],c.id+' '+k);
    }
    const files = new Map(catalog.map(c => [c.id, c.file]));
    for (const card of [...cards, ...kele]) {
        // 立绘按内容哈希寻址。没有本地美术包时，网页版提供中性牌面。
        card.file = files.get(card.id);
        assert.ok(card.file?.startsWith(card.id + '-') &&
            /^LTKHeroCard\d+-[a-f0-9]{12}\.(jpg|png)$/.test(card.file), '无效立绘文件名 ' + card.id);
    }
    const data = {
        revision: pack.revision,
        featured: pack.enabled ? pack.featured : '',
        cards,
    };
    const body =
        '// 由 runtime/build-diy.cjs 生成。修改 pack.json 后重新构建。\n' +
        'export const diyPack: { revision: number; featured: string; cards: Array<{\n' +
        '    id: string; name: string; title: string; painter?: string; cardNo: string | null; hp: number;\n' +
        '    factions: string[]; gender: string; skills: string[]; companions: string[];\n' +
        '    portrait: number[]; avatar?: [number, number, number]; file: string; artwork?: string;\n}> } = ' +
        JSON.stringify(data, null, 4) +
        ';\n';
    fs.writeFileSync(path.join(dir, 'catalog.generated.ts'), body);
    fs.writeFileSync(path.join(dir,'kele.generated.ts'),
        '// 由 runtime/build-diy.cjs 从已选卡稿生成。\n'+
        "import type { diyPack } from './catalog.generated';\n"+
        'export const kelePack: {revision:number; cards:Array<(typeof diyPack.cards)[number] & {labels:string[];descriptions:string[]}>} = '+
        JSON.stringify({revision:batch.revision,cards:kele}, null, 2)+';\n'+
        'export const keleLayout = '+JSON.stringify(layout,null,2)+';\n');
    console.log('Kele pack',kele.length,'cards');
    console.log('V1 DIY pack', cards.length, 'cards');
}
module.exports = { compile, compilePacks };
if (require.main === module) generate();
