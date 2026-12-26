// 固定选将的对局同样走房主的轮换规则，确保指定的卡确实在本局将池中。
const assert = require('node:assert/strict')
const {warsKele} = require('../../server/build/wars2019')
const {defaultLayout, benchStart, activeIds, sameFactions, updateLayout, forming} = require('../../server/build/extensions/diy/packs')

function withRequired(required) {
    let layout = defaultLayout()
    for (const incoming of required) {
        if (layout.ids.indexOf(incoming) < benchStart) continue
        const outgoing = activeIds(layout).find(id => !required.includes(id) && sameFactions(incoming, id))
        assert.ok(outgoing, '没有可轮换的位置 ' + incoming)
        layout = updateLayout(layout, {kind:'swap', incoming, outgoing})
    }
    const opts = warsKele(undefined, undefined, layout)
    // 离线专项测试可单独点将筹备包，正式房间没有此入口。
    for (const id of forming.ids.filter(id=>required.includes(id)&&!opts.generals.includes(id))) {
        const i = opts.generals.findIndex(g=>!required.includes(g)&&sameFactions(g,id))
        assert.ok(i>=0, id)
        opts.generals[i] = id
    }
    for (const id of required) assert.ok(opts.generals.includes(id), id)
    return opts
}
module.exports = {withRequired}
