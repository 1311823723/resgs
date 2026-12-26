// 检查实际注册、任意启停组合及轮换后的发将，不从运行时清单反推预期名单。
const assert = require('node:assert/strict')
const {sgs} = require('../../server/build/core/sgs')
const {GameRoom} = require('../../server/build/core/room/room')
const {warsKele, warsKeleBase, wars2019} = require('../../server/build/wars2019')
const {packs, catalog, defaultLayout, readLayout, updateLayout, activeIds, sameFactions} =
    require('../../server/build/extensions/diy/packs')
const plan = require('../roster/packs.json').packs.filter(p => p.now)
sgs.init('preview', () => {})
const original = wars2019(), base = warsKeleBase().generals
const initial = defaultLayout()
const expected = plan.flatMap(p => p.now.map(id => 'diy.' + id))
const reserve = initial.ids.slice(52)
const factions = ['wei','shu','wu','qun']
const counts = ids => factions.map(f => ids.filter(id => [sgs.generals.get(id).kingdom].flat().includes(f)).length)
assert.equal(plan.length, 7)
assert.equal(packs.length, 7)
const {forming} = require('../../server/build/extensions/diy/packs')
assert.equal(new Set(initial.ids).size, 54)
assert.deepEqual(reserve.map(id => id.slice(-5)), ['01668','85742'])
assert.equal(new Set([...initial.ids,...forming.ids]).size,59)
assert.deepEqual(forming.slots.map(s=>s.id.slice(-5)),['51527','76754','56946','','53696','','48598','93519'])
assert.deepEqual(forming.slots.map(s=>s.f),['魏','魏','蜀','蜀','吴','吴','群','群'])
assert.deepEqual(forming.ids.map(id=>sgs.generals.get(id).kingdom),['wei','wei','shu','wu','qun','qun'])
const archer = forming.slots[2].id
assert.equal(sgs.getTranslation('@title:'+archer),'旷野勇者')
assert.equal(sgs.generals.get(archer).hp,2)
assert.deepEqual(sgs.generals.get(archer).skills,['diy.k56946.s0','diy.k56946.s1'])
assert.deepEqual(sgs.generals.get(archer).skills.map(s=>sgs.getTranslation(s)),['瞬避','回击'])
const thunder = 'diy.LTKHeroCard1653547666323'
assert.equal(sgs.getTranslation('@title:'+thunder),'荒野之息')
assert.equal(sgs.generals.get(thunder).kingdom,'qun')
assert.ok(sgs.relationships.some(pair=>pair.includes(thunder)&&pair.includes('diy.LTKHeroCard1651735401745')))
assert.ok(!sgs.relationships.some(pair=>pair.includes(archer)))
const borrowed = forming.slots.filter(s=>s.lentTo)
assert.deepEqual(borrowed.map(s=>s.lentTo),['同契'])
assert.deepEqual(initial.ids.filter(id=>forming.ids.includes(id)),borrowed.map(s=>s.id))
assert.equal(new Set(catalog.flatMap(g=>g.ids)).size,59)
assert.equal(catalog.flatMap(g=>g.ids).length,59)
for(const incoming of forming.ids) {
    if (borrowed.some(s=>s.id===incoming)) continue
    assert.ok(!initial.ids.includes(incoming))
    assert.equal(updateLayout(initial,{kind:'swap',incoming,outgoing:expected.find(id=>sameFactions(incoming,id))}),undefined)
}
assert.deepEqual(warsKele().generals, [...base,...expected])
assert.deepEqual(counts(expected), [16,16,16,16])
assert.deepEqual(counts(expected.filter(id => !Array.isArray(sgs.generals.get(id).kingdom))), [10,10,10,10])
function checkPack(ids) {
    const kingdoms = ids.map(id => sgs.generals.get(id).kingdom)
    if (ids.length === 8) {
        assert.ok(kingdoms.every(k => typeof k === 'string'))
        assert.deepEqual(counts(ids), [2,2,2,2])
    } else {
        assert.equal(ids.length,6)
        assert.deepEqual(counts(ids),[3,3,3,3])
        assert.deepEqual(kingdoms.map(k=>[...k].sort().join('/')).sort(),
            ['qun/shu','qun/wei','qun/wu','shu/wei','shu/wu','wei/wu'])
    }
}
assert.deepEqual(packs.map(p => p.ids.length), [8,8,8,8,8,6,6])
for (const [i,p] of catalog.entries()) {
    if (plan[i]) checkPack(packs[i].ids)
    const pkg = sgs.packages.get(p.key)
    assert.equal(sgs.getTranslation(p.key), plan[i] ? plan[i].series + '·' + plan[i].name : p===forming?'颍·新章':'尅乐·轮换席')
    assert.deepEqual(pkg.generals.map(g => g.id), plan[i] ? plan[i].now.filter(id=>id!==plan[i].loan?.id).map(id => 'diy.' + id) : p===forming?forming.ids:reserve)
}
for (let mask = 0; mask < 128; mask++) {
    let layout = defaultLayout()
    const enabled = plan.filter((_,i) => mask & (1<<i))
    for (let i=0; i<7; i++) layout = updateLayout(layout, {kind:'enable',pack:i,enabled:!!(mask & (1<<i))})
    const room = warsKele('room','key',layout)
    const list = room.generals
    assert.equal(room.name,'room')
    assert.equal(room.password,'key')
    assert.deepEqual(readLayout(room.settings.keleLayout),layout)
    assert.deepEqual(list,[...base,...enabled.flatMap(p => p.now.map(id => 'diy.'+id))])
    assert.equal(new Set(list).size,76+enabled.reduce((n,p)=>n+p.now.length,0))
    assert.equal(new Set(counts(list)).size,1)
}
for (const action of [null, {}, {kind:'enable',pack:-1,enabled:true}, {kind:'enable',pack:7,enabled:true},
    {kind:'enable',pack:2,enabled:'false'}, {kind:'swap',incoming:expected[0],outgoing:expected[1]}]) {
    assert.equal(updateLayout(initial,action),undefined)
}
for (const invalid of ['{}','null','bad',JSON.stringify({...initial,ids:initial.ids.slice().reverse()}),
    JSON.stringify({...initial,enabled:[true]}),JSON.stringify({...initial,ids:initial.ids.map(() => expected[0])})]) {
    assert.equal(readLayout(invalid),undefined)
}
let rotated = defaultLayout()
for (const incoming of reserve) {
    const legal = activeIds(rotated).filter(id => sameFactions(incoming,id))
    assert.ok(legal.length)
    for (const outgoing of activeIds(rotated)) {
        const action = {kind:'swap',incoming,outgoing}
        const result = updateLayout(rotated,action)
        if (!legal.includes(outgoing)) {
            assert.equal(result,undefined)
            continue
        }
        assert.deepEqual(counts(activeIds(result)),[16,16,16,16])
        assert.deepEqual(updateLayout(result,{kind:'swap',incoming:outgoing,outgoing:incoming}),rotated)
        let start=0
        const index=rotated.ids.indexOf(outgoing)
        let pack=-1
        for (const [j,p] of packs.entries()) {
            const stop=start+p.ids.length
            if(index>=start && index<stop) pack=j
            checkPack(result.ids.slice(start,stop))
            start=stop
        }
        assert.ok(pack>=0)
        assert.equal(updateLayout(updateLayout(rotated,{kind:'enable',pack,enabled:false}),action),undefined)
    }
    rotated = updateLayout(rotated,{kind:'swap',incoming,outgoing:legal.find(id=>!reserve.includes(id))})
}
assert.deepEqual(updateLayout(rotated,{kind:'reset'}),initial)
const unused = packs.findIndex(p => p.ids.every(id => activeIds(rotated).includes(id)))
assert.ok(unused>=0)
rotated = updateLayout(rotated,{kind:'enable',pack:unused,enabled:false})
assert.deepEqual(defaultLayout(),initial)
assert.deepEqual(wars2019(),original)
assert.deepEqual(warsKele().generals,[...base,...expected])
async function testDraft() {
    let seed=210
    Math.random=()=> (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
    const seen=new Set(), allowed=new Set([...base,...activeIds(rotated)])
    for(let i=0;i<60;i++) {
        const room = new GameRoom('packs'+i, warsKele(undefined,undefined,rotated))
        room.initStart(Array.from({length:8},(_,j)=>({username:'test'+j,playerId:'id'+j})))
        const draft = await room.allocateGenerals()
        const dealt = room.players.flatMap(player => draft.get(player))
        assert.equal(new Set(dealt).size,40)
        for (const id of dealt) {
            assert.ok(allowed.has(id),id)
            seen.add(id)
        }
    }
    assert.deepEqual(seen,allowed)
    for(const id of reserve) assert.ok(seen.has(id))
    console.log('PASS 5 x 8 single + 2 x 6 dual, 128 balanced pack settings, 2 reserves, 5 preview only and 60 custom drafts')
}
testDraft().catch(error => { console.error(error); process.exitCode=1 })
