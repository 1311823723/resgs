// 仅离线运行。所有席位均由测试程序选择，避免练习人机一律跳过可选技能。
const assert=require('node:assert/strict')
const {sgs}=require('../../server/build/core/sgs')
const {GameRoom}=require('../../server/build/core/room/room')
const {warsKele,wars2019}=require('../../server/build/wars2019')
const {kelePack}=require('../../server/build/extensions/diy/kele.generated')
const {choosePracticeAction}=require('../../server/build/practice')
const {UseSkillEvent}=require('../../server/build/core/event/types/event.skill')
const scope=require('./roster.json')
let seed=Number(process.argv[2]||2026)
Math.random=()=> (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
const rawTimer=global.setTimeout
global.setTimeout=(fn,ms,...args)=>rawTimer(fn,Math.min(ms,1),...args)
const log=console.log,errors=[]
console.warn=console.log=(...args)=>{
    if(args.some(a=>a instanceof Error)){errors.push(args);if(errors.length<5)log(...args)}
}
sgs.init('preview',()=>{})
const {withRequired}=require('./pack-fixture.cjs')
const {defaultLayout,activeIds}=require('../../server/build/extensions/diy/packs')
const cards=kelePack.cards,ids=cards.map(c=>'diy.'+c.id)
const active=scope.active
assert.equal(cards.length,59)
assert.deepEqual(new Set(cards.map(c=>c.id)),new Set(active))
assert.equal(new Set(cards.flatMap(c=>c.skills)).size,132)
assert.deepEqual(warsKele().generals,[...scope.baseIds,...activeIds(defaultLayout())])
assert.equal(wars2019().generals.filter(id=>id.startsWith('diy.')).length,0)
const labels=new Set(),executed=new Set(),chosen=new Set()
const supported=new Set(cards.flatMap(c=>c.skills))
for(const c of cards){
    const g=sgs.generals.get('diy.'+c.id)
    assert.equal(g.isWars,true)
    assert.deepEqual(g.skills,c.skills)
    assert.equal(sgs.getTranslation(g.name),c.name)
    assert.deepEqual([g.kingdom].flat(),c.factions)
    for(const [i,id] of c.skills.entries()){
        assert.equal(sgs.getTranslation(id),c.labels[i])
        assert.ok(sgs.getSkill(id)?.effects.length,id)
        assert.ok(sgs.getSkill(id).effects.every(k=>sgs.getEffect(k)))
        labels.add(c.labels[i])
    }
}
const users=Array.from({length:8},(_,i)=>({username:'robot'+i,playerId:'id'+i,seattag:String(i+1)}))
async function round(slice,index){
    const o=withRequired(slice);o.settings.randomSeat=false
    let final,turns=0
    const room=new GameRoom('check'+index,o,()=>{
        if(room.turnCount>260||room.requestids>9000){console.error('超限',index,room.turnCount,room.requestids);process.exit(2)}
    },async(w,why)=>{final=why;turns=room.turnCount})
    room.initStart(users.map(u=>({...u})))
    const pairs=new Map(),used=new Set()
    for(const [i,id] of slice.entries()){
        const g=room.getGeneral(id)
        const classic=scope.baseIds.map(id=>room.getGeneral(id)).find(x=>!used.has(x.id)&&x.sameAs(g))
        used.add(classic.id)
        const deputy=g.isDual()||g.id.endsWith('00014')||g.id.endsWith('64552')
        pairs.set(room.players[i].playerId,deputy?[classic.id,id]:[id,classic.id])
    }
    const order=room.allocateGenerals.bind(room)
    room.allocateGenerals=async()=>{
        const draft=await order()
        const remaining=sgs.utils.shuffle(o.generals.filter(id=>!slice.includes(id)&&!used.has(id)))
        for(const p of room.players){
            const wanted=pairs.get(p.playerId)||[]
            if(!wanted.length){
                const g=remaining.find(id=>id.startsWith('wars.'))
                remaining.splice(remaining.indexOf(g),1)
                const j=remaining.findIndex(id=>id.startsWith('wars.')&&room.getGeneral(id).sameAs(room.getGeneral(g)))
                wanted.push(g,...remaining.splice(j,1))
            }
            draft.set(p,[...wanted,...remaining.splice(0,3)])
        }
        return draft
    }
    const calls=new Set()
    room.practice={seats:new Set(users.map(x=>x.playerId)),choose(req){
        const {selectorId:id,context}=req.get_selectors
        if(id==='gamerule_choose_general.choose_general'){
            const pair=room.getGenerals(context.generals.slice(0,2))
            const filter=req.selectors.general.filter
            assert.ok(filter.call(req,pair[0],[])&&filter.call(req,pair[1],[pair[0]]))
            for(const g of pair)if(ids.includes(g.id))chosen.add(g.id)
            req.result={cancle:false,results:{general:{type:'general',result:pair,windowResult:[]}},sort_result:[]}
            return true
        }
        if(id==='base_selectors.use_card'||id==='base_selectors.use_skill'){
            for(const v of context.can_use_skills||[]){
                if(!v.selectorId.startsWith('diy.'))continue
                const ctx=room.toData_Context(v.context),e=ctx.effect
                const k=[room.turnCount,e.id,req.player.playerId].join('.')
                if(calls.has(k))continue
                const active=e.data.trigger.includes('PlayPhaseProceeding')
                if(id==='base_selectors.use_card'&&!active)continue
                const cost=room.getSelectors(v.selectorId,ctx)
                if(Object.keys(cost.selectors||{}).length)continue
                calls.add(k)
                req.result={cancle:false,selected_skill:e.id,playphase:active?2:undefined,results:{},sort_result:[]}
                return true
            }
        }
        return choosePracticeAction(req)
    }}
    await room.startGame([])
    const uses=room.getHistorys(UseSkillEvent,e=>e.used&&supported.has(e.use_skill?.name))
    const names=new Set(uses.map(e=>sgs.getTranslation(e.use_skill.name)))
    for(const n of names)executed.add(n)
    log('match',index,final,turns,'turns',uses.length,'effects',Array.from(names).join(' '))
    assert.equal(final,'game_wars_rules')
    assert.ok(turns>0)
}
;(async()=>{
    for(let i=0;i<ids.length;i+=8)await round(ids.slice(i,i+8),i/8)
    assert.equal(chosen.size,59)
    log('59 selected, 132 skill slots. Observed',executed.size,'distinct skills in matches, errors',errors.length)
    log('Not observed:',[...labels].filter(n=>!executed.has(n)).join(' '))
    assert.equal(errors.length,0)
    process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
