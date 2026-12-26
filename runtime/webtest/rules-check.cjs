// 本地规则回归。仅在此单独进程里缩短动画和思考等待时间。
const assert = require('node:assert/strict');
const { inflateSync } = require('node:zlib');
const { sgs } = require('../../server/build/core/sgs');
const { GameRoom } = require('../../server/build/core/room/room');
const { choosePracticeAction } = require('../../server/build/practice');
const { wars2019, warsKele } = require('../../server/build/wars2019');
const presets = { wars_2019: wars2019, wars_kele: warsKele };
const templates = require('../../client/bin/configs/roomoptions.json');
const originalTimeout = global.setTimeout;
const print = console.log;
let errors = 0;
console.log = (...args) => {
    if (args.some((a) => a instanceof Error)) errors++;
    print(...args);
};
sgs.init('preview', () => {});
global.setTimeout = (fn, ms, ...args) =>
    originalTimeout(fn, Math.min(ms, 1), ...args);
async function test(mode, index) {
    const options =
        presets[mode]
            ? presets[mode]()
            : JSON.parse(
                  inflateSync(Buffer.from(templates[mode].code, 'base64')),
              );
    const players = Array.from({ length: options.playerCountMax }, (_, i) => ({
        username: 'robot' + i,
        playerId: 'robot' + i,
        seattag: String(i + 1),
    }));
    const stats = {
        mode,
        index,
        seats: players.length,
        turns: 0,
        attacks: 0,
        tricks: 0,
        defense: 0,
        rescue: 0,
        damage: 0,
        lordPrompts: 0,
    };
    const room = new GameRoom(
        'sim',
        options,
        (msgs) => {
            stats.turns = room.turnCount;
            for (const { data: d } of msgs) {
                if (d?.log?.text?.includes('DamageLog')) stats.damage++;
            }
            if (room.turnCount > 220 || room.requestids > 6000) {
                console.error(
                    'Turn limit',
                    stats,
                    room.playerAlives.map((p) => [p.username, p.kingdom, p.hp]),
                );
                process.exit(2);
            }
        },
        async (wins, reason) => {
            stats.winners = wins.length;
            stats.reason = reason;
        },
    );
    room.practice = {
        seats: new Set(players.map((p) => p.playerId)),
        choose(req) {
            if (req.get_selectors.selectorId === 'gamerule_change_kingdom.choose')
                stats.lordPrompts++;
            const done = choosePracticeAction(req);
            if (done && req.result.use_or_play_card) {
                const name = req.result.results.card?.result?.[0]?.name;
                if (req.options.isPlayPhase && name === 'sha') stats.attacks++;
                if (
                    req.options.isPlayPhase &&
                    [
                        'wuzhongshengyou',
                        'guohechaiqiao',
                        'shunshouqianyang',
                    ].includes(name)
                )
                    stats.tricks++;
                if (!req.options.isPlayPhase && name === 'shan')
                    stats.defense++;
                if (!req.options.isPlayPhase && ['jiu', 'tao'].includes(name))
                    stats.rescue++;
            }
            return done;
        },
    };
    room.initStart(players);
    await room.startGame([]);
    print(JSON.stringify(stats));
    assert.ok(
        stats.turns > 0 && stats.winners > 0 && stats.winners < players.length,
    );
    assert.equal(
        stats.reason,
        options.mode === 'wars' ? 'game_wars_rules' : 'game_doudizhu_rules',
    );
    if (mode === 'wars_kele') {
        assert.equal(stats.lordPrompts, 0);
        assert.ok(![...room.generals.keys()].some(id => id.startsWith('wars.lord_')));
        const equipment = new Set(room.cards.map(c => c.name));
        for (const name of ['feilongduofeng', 'taipingyaoshu', 'dinglanyemingzhu', 'liulongcanjia'])
            assert.ok(!equipment.has(name), name);
        for (const name of ['cixiongshuanggujian', 'jingfan', 'wuliujian', 'zhuahuangfeidian'])
            assert.ok(equipment.has(name), name);
    }
    assert.ok(room.players.every((p) => p.maxhp > 0));
    assert.equal(errors, 0);
}
async function main() {
    for (let i = 1; i <= Number(process.argv[2] || 1); i++) {
        for (const mode of ['wars_2019', 'wars_kele', 'doudizhu_rank']) await test(mode, i);
    }
}
const timer = originalTimeout(() => {
    console.error('Test timed out');
    process.exit(1);
}, 120000);
main()
    .then(() => {
        clearTimeout(timer);
        process.exit(0);
    })
    .catch((e) => {
        console.error(e);
        process.exit(1);
    });
