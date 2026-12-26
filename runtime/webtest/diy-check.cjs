// 使用离线房间验证正式扩展入口。试将时主动响应技能的是测试驱动，不改线上人机决策。
const assert = require('node:assert/strict');
let seed = 2019;
Math.random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const { sgs } = require('../../server/build/core/sgs');
const { GameRoom } = require('../../server/build/core/room/room');
const { wars2019 } = require('../../server/build/wars2019');
const { choosePracticeAction } = require('../../server/build/practice');
const {
    diyOptions,
    prepareDiyDraft,
} = require('../../server/build/diy-room');
const {
    diyPack,
} = require('../../server/build/extensions/diy/catalog.generated');
const { compile } = require('../build-diy.cjs');
const {
    installDiySkills,
} = require('../../server/build/extensions/diy/skills');
const pack = require('../../server/src/extensions/diy/pack.json');
const sample = 'LTKHeroCard1664186236832';
const players = () =>
    Array.from({ length: 8 }, (_, i) => ({
        username: 'robot' + i,
        playerId: 'robot' + i,
        seattag: String(i + 1),
        prechooses: [],
    }));

async function exerciseSkill() {
    const realTimeout = global.setTimeout;
    global.setTimeout = (fn, ms, ...args) =>
        realTimeout(fn, Math.min(ms, 1), ...args);
    const seats = players(),
        opt = diyOptions();
    opt.settings.randomSeat = false;
    let ended = false,
        paid = 0,
        executed = 0,
        bonus = 0;
    const room = new GameRoom(
        'trial',
        opt,
        () => {},
        async (w, reason) => {
            ended = true;
            console.log('Trial end:', reason, room.turnCount);
        },
    );
    room.practice = {
        seats: new Set(seats.map((p) => p.playerId)),
        choose(req) {
            const id = req.get_selectors.selectorId;
            if (req.player.playerId !== 'robot0')
                return choosePracticeAction(req);
            if (id === 'gamerule_choose_general.choose_general') {
                const pair = req.get_selectors.context.generals
                    .slice(0, 2)
                    .map((id) => room.getGeneral(id));
                assert.deepEqual(
                    pair.map((g) => g.id),
                    ['diy.' + sample, 'wars.guanyu'],
                );
                req.result = {
                    cancle: false,
                    results: {
                        general: {
                            type: 'general',
                            result: pair,
                            windowResult: [],
                        },
                    },
                    sort_result: [],
                };
                return true;
            }
            const opt = req.get_selectors.context.can_use_skills?.find?.((v) =>
                v.selectorId.includes('longyin'),
            );
            if (opt && id === 'base_selectors.use_skill') {
                const ctx = room.toData_Context(opt.context),
                    eff = ctx.effect;
                const choice = room.getSelectors(opt.selectorId, ctx);
                const card = choice?.selectors?.card;
                const selected = card?.selectable?.find(
                    (c) =>
                        req.player.handArea.cards.includes(c) &&
                        (!card.filter ||
                            card.filter.call(
                                { ...req, selectors: choice.selectors },
                                c,
                                [],
                            )),
                );
                if (selected && (paid < 4 || (!bonus && paid < 20))) {
                    if (!paid) {
                        const normal = eff.data.effect;
                        eff.data.effect = async function (r, d, c) {
                            const before = d.from.getMark('__sha_times') || 0;
                            const hand = c.from.handArea.count;
                            const result = await normal.call(this, r, d, c);
                            const after = d.from.getMark('__sha_times') || 0;
                            assert.equal(after, before - 1);
                            executed++;
                            // CardColor.Red 在编译后是常量 1。
                            assert.equal(
                                c.from.handArea.count - hand,
                                d.card.color === 1 ? 1 : 0,
                            );
                            if (c.from.handArea.count > hand) bonus++;
                            return result;
                        };
                    }
                    req.result = {
                        cancle: false,
                        selected_skill: eff.id,
                        results: {
                            card: {
                                type: 'card',
                                result: [selected],
                                windowResult: [],
                            },
                        },
                        sort_result: [],
                    };
                    paid++;
                    return true;
                }
            }
            return choosePracticeAction(req);
        },
    };
    room.initStart(seats);
    prepareDiyDraft(room, 'robot0');
    try {
        await room.startGame([]);
    } finally {
        global.setTimeout = realTimeout;
    }
    assert.ok(ended);
    assert.ok(executed > 0);
    assert.equal(executed, paid);
    assert.ok(bonus > 0, '未覆盖红杀摸牌');
    console.log('PASS Longyin resolved', executed, 'draw bonuses', bonus);
}

async function main() {
    sgs.init('preview', () => {});
    const classic = wars2019();
    assert.equal(classic.generals.length, 80);
    assert.ok(!classic.generals.some((id) => id.startsWith('diy.')));
    if (!pack.enabled) {
        assert.equal(diyPack.cards.length, 0);
        assert.throws(() => diyOptions());
        console.log('PASS DIY disabled');
        return;
    }
    const catalog = require('../roster/cards.json').cards;
    const cards = compile(pack, catalog);
    assert.equal(pack.revision, diyPack.revision);
    assert.equal(pack.featured, diyPack.featured);
    assert.deepEqual(
        cards,
        diyPack.cards.map(({ file, ...fields }) => fields),
    );
    for (const item of pack.cards) {
        for (const [label, id] of Object.entries(item.skills))
            assert.equal(
                sgs.getTranslation(id),
                label,
                '技能名与绑定不符 ' + id,
            );
        for (const [label, id] of Object.entries(item.companions))
            assert.equal(
                sgs.getTranslation(id.split('.').at(-1)),
                label,
                '搭档名与绑定不符 ' + id,
            );
    }
    assert.throws(() =>
        compile({ ...pack, cards: [...pack.cards, pack.cards[0]] }, catalog),
    );
    assert.throws(() =>
        compile(
            { ...pack, cards: [{ ...pack.cards[0], skills: {} }] },
            catalog,
        ),
    );
    assert.throws(() =>
        compile(
            pack,
            catalog.map((c) => (c.id === pack.featured ? { ...c, hp: 9 } : c)),
        ),
    );
    const preset = diyOptions();
    assert.equal(preset.generals.length, 80 + cards.length);
    if (
        pack.featured === sample &&
        cards.length === 1 &&
        cards[0].skills.includes('guanping.longyin')
    )
        await exerciseSkill();
    const featured = 'diy.' + pack.featured;
    for (let i = 0; i < 100; i++) {
        const room = new GameRoom('draft' + i, diyOptions());
        room.initStart(players());
        const owner = room.players[7];
        prepareDiyDraft(room, owner.playerId);
        const draft = await room.allocateGenerals();
        const all = room.players.flatMap((p) => draft.get(p));
        assert.equal(new Set(all).size, 40);
        const ids = draft.get(owner);
        assert.equal(ids.length, 5);
        assert.equal(ids[0], featured);
        const pair = ids.slice(0, 2).map((id) => room.getGeneral(id));
        if (pair[0].isDual()) pair.reverse();
        const req = room.fillRequest({
            player: owner,
            room,
            get_selectors: {
                selectorId: 'gamerule_choose_general.choose_general',
                context: { generals: ids },
            },
        });
        const filter = req.selectors.general.filter;
        assert.ok(
            filter.call(req, pair[0], []) &&
                filter.call(req, pair[1], [pair[0]]),
        );
    }
    assert.deepEqual(classic, wars2019());
    const fixture = {
        id: 'diy.fixture.check',
        name: '注册测试',
        desc: '仅离线测试使用',
        install(skill) {
            skill.addEffect(sgs.TriggerEffect({}));
        },
    };
    const required = new Set([fixture.id]);
    assert.throws(() => installDiySkills(required, []), /未注册/);
    installDiySkills(new Set(), [fixture]);
    assert.ok(!sgs.getSkill(fixture.id));
    installDiySkills(required, [fixture]);
    assert.equal(sgs.getTranslation(fixture.id), fixture.name);
    assert.equal(sgs.getSkill(fixture.id).effects.length, 1);
    assert.throws(() => installDiySkills(required, [fixture]), /重复/);
    console.log(
        'PASS DIY validation, 100 eight-seat drafts, featured pair, unchanged classic pool',
    );
}
main()
    .then(() => process.exit(0))
    .catch((e) => {
        console.error(e);
        process.exit(1);
    });
