// 使用真实发将选择器和 GameReadyEvent，固定选将以验证主副将费用及取整。
const assert = require('node:assert/strict')
const {sgs} = require('../../server/build/core/sgs')
const {GameRoom} = require('../../server/build/core/room/room')
const {GameReadyEvent} = require('../../server/build/core/event/types/event.ready')
const {withRequired} = require('./pack-fixture.cjs')
const {defaultLayout, forming} = require('../../server/build/extensions/diy/packs')
const {choosePracticeAction} = require('../../server/build/practice')
sgs.init('preview', () => {})

// 主将、副将、主将结算值、副将结算值。第二轮全部互换。
const positions = [
    ['72911', 'caocao', 1, 2],
    ['19825', 'xuchu', 1.5, 2],
    ['62334', 'sunquan', 1.5, 2],
    ['dianwei', '00014', 2, 1.5],
    ['guanyu', '64552', 2.5, 1.5],
    ['dengai', 'zhangliao', 1.5, 2],
    ['56946', 'jiangwei', 2, 1.5],
    ['53696', 'sunce', 1.5, 1.5],
]
const combined = [
    ['72911', '00014', 1, 1.5],
    ['19825', 'guojia', 1.5, 1.5],
    ['62334', '53696', 1.5, 1.5],
    ['dengai', 'xunyu', 1.5, 1.5],
    ['guanyu', 'jiangwei', 2.5, 1.5],
    ['zhangliao', 'xuchu', 2, 2],
    ['zhaoyun', '64552', 2, 1.5],
    ['zhouyu', 'sunquan', 1.5, 2],
]
async function test(rows, reverse = false) {
    const ids = [...new Set([...defaultLayout().ids,...forming.ids])]
    const options = withRequired(rows.flatMap(row => row.slice(0,2)).filter(s => /^\d/.test(s)).map(s => ids.find(id => id.endsWith(s))))
    options.settings.randomSeat = false
    const room = new GameRoom('fish-check', options, () => {})
    const users = rows.map((_, i) => ({playerId:'id'+i, username:'p'+i, seattag:String(i+1)}))
    room.initStart(users)
    room.delay = async () => {}
    const lookup = s => {
        const ids = options.generals.filter(id => /^\d/.test(s) ? id.endsWith(s) : id === 'wars.'+s)
        assert.equal(ids.length, 1, s)
        return ids[0]
    }
    const pairs = rows.map(([a,b]) => (reverse ? [b,a] : [a,b]).map(lookup))
    const expected = pairs.map((ids, i) => {
        const [head, deputy] = room.getGenerals(ids)
        const values = reverse ? [head.hpmax, deputy.hpmax] : rows[i].slice(2)
        assert.deepEqual([head.slotHpmax('head'), deputy.slotHpmax('deputy')], values, ids.join('/'))
        return values
    })
    room.allocateGenerals = async () => new Map(room.players.map((p,i) => [p,pairs[i]]))
    let costPrompts = 0
    room.practice = {seats:new Set(users.map(u => u.playerId)), choose(req) {
        const {selectorId,context} = req.get_selectors
        if (context.can_use_skills?.some(v => room.getEffect(v.context.effect)?.data.yinyangCost)) costPrompts++
        if (selectorId !== 'gamerule_choose_general.choose_general') return choosePracticeAction(req)
        const pair = room.getGenerals(context.generals)
        const filter = req.selectors.general.filter
        assert.ok(filter.call(req,pair[0],[]) && filter.call(req,pair[1],[pair[0]]))
        req.result = {cancle:false, results:{general:{type:'general',result:pair,windowResult:[]}},sort_result:[]}
        return true
    }}
    room.players.forEach((p,i) => p.seat = i+1)
    const rules = await room.addSkill(room.mode.rules)
    rules.preshow = true
    await room.createEventData(GameReadyEvent, {reason:'gameready'}).exec()
    assert.equal(costPrompts, 0, '开局扣鱼不应询问触发顺序')
    room.players.forEach((p,i) => {
        const desc = pairs[i].join('/')
        const max = Math.floor(expected[i][0] + expected[i][1])
        assert.deepEqual([p.head.id,p.deputy.id], pairs[i], desc)
        assert.deepEqual([p.head.hpmax,p.deputy.hpmax], expected[i], desc)
        assert.deepEqual([p.head.slotHpmax('head'),p.deputy.slotHpmax('deputy')], expected[i], desc)
        assert.deepEqual([p.hp,p.maxhp], [max,max], desc)
    })
}
;(async () => {
    await test(positions)
    await test(positions, true)
    await test(combined)
    console.log('PASS 24 Kele pairs: preview, head/deputy cost, reverse, stacking and initial HP')
})().catch(e => {console.error(e); process.exitCode = 1})
