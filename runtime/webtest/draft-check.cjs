// 固定种子只作用于此测试进程。复用 V1 发将函数和选将过滤器。
const assert = require('node:assert/strict');
const fs = require('node:fs');
let seed = 2019;
Math.random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const { sgs } = require('../../server/build/core/sgs');
const { GameRoom } = require('../../server/build/core/room/room');
const { wars2019, warsKele } = require('../../server/build/wars2019');
sgs.init('preview', () => {});
async function checkDraft(create, file) {
    const players = Array.from({ length: 8 }, (_, i) => ({
        username: 'test' + i,
        playerId: 'test' + i,
    }));
    const opts = create();
    const roster = opts.generals.map((id) => {
        const g = sgs.generals.get(id);
        const pack = [...sgs.packages.values()].find((p) =>
            p.generals.includes(g),
        );
        return {
            id,
            kingdom: g.kingdom,
            package: pack?.name,
            selectable: g.enable,
        };
    });
    const playable = new Set(
        roster.filter((g) => g.selectable).map((g) => g.id),
    );
    const count = create === warsKele ? 128 : 76;
    assert.equal(playable.size, count);
    const seen = new Set();
    for (let i = 0; i < 100; i++) {
        const room = new GameRoom('draft' + i, create());
        room.initStart(players);
        const draft = await room.allocateGenerals();
        const dealt = new Set();
        for (const player of room.players) {
            const ids = draft.get(player);
            assert.equal(ids.length, 5);
            for (const id of ids) {
                assert.ok(playable.has(id), id);
                assert.ok(!dealt.has(id), id);
                seen.add(id);
                dealt.add(id);
            }
            const req = room.fillRequest({
                player,
                room,
                get_selectors: {
                    selectorId: 'gamerule_choose_general.choose_general',
                    context: { generals: ids },
                },
            });
            const filter = req.selectors.general.filter;
            room.defaultRequest(req);
            const pair = req.result.results.general.result;
            assert.equal(pair.length, 2);
            assert.notEqual(pair[0].id, pair[1].id);
            assert.ok(!pair[0].isDual() && pair[0].sameAs(pair[1]));
            for (const [a, b] of [pair, pair.slice().reverse()]) {
                assert.equal(!!(filter.call(req, a, []) && filter.call(req, b, [a])),!a.isDual());
            }
        }
    }
    assert.equal(seen.size, count);
    fs.writeFileSync(
        file,
        JSON.stringify(
            {
                preset: opts.settings.datamode,
                roster,
                extensions: opts.extensions,
                settings: opts.settings,
            },
            null,
            2,
        ),
    );
    console.log(
        opts.settings.datamode, 'PASS 100 drafts, 800 pairs checked both ways, all',count,'candidates seen, 4 lords excluded',
    );
}
async function main() {
    const original = wars2019();
    const kele = warsKele();
    const names = ['caocao', 'liubei', 'sunquan', 'zhangjiao'];
    for (const name of names) {
        assert.ok(original.generals.includes('wars.lord_' + name));
        assert.ok(kele.generals.includes('wars.' + name));
    }
    assert.equal(original.settings.lord, true);
    assert.equal(original.settings.lordEquip, true);
    const {defaultLayout, activeIds}=require('../../server/build/extensions/diy/packs');
    assert.equal(kele.generals.length, 128);
    assert.deepEqual(kele, {
        ...original,
        name: '[国战·尅乐]',
        generals: [...original.generals.filter(id => !id.startsWith('wars.lord_')),...activeIds(defaultLayout())],
        settings: {...original.settings, datamode: 'wars_kele', lord: false, lordEquip: false, keleLayout: JSON.stringify(defaultLayout())},
    });
    await checkDraft(wars2019, 'logs/wars2019-roster.json');
    await checkDraft(warsKele, 'logs/wars-kele-roster.json');
}
main().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
