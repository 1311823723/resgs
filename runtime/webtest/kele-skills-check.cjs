// 将转化技能的选择上下文往返序列化，确认实体牌及转化出的牌名。
const baseDir='../../server/build/'
const game=require(baseDir+'core/sgs').sgs
game.init('preview',()=>{})
const r=new (require(baseDir+'core/room/room').GameRoom)('test',require(baseDir+'wars2019').warsKele())
r.initStart([...Array(8)].map((_,i)=>({playerId:String(i),username:'p'+i})))
const assert=require('node:assert/strict')
const {memo,byName,TurnEvent}=require(baseDir+'extensions/diy/kele-kit')
const {PhaseEvent}=require(baseDir+'core/event/types/event.turn')
const {NeedUseCardData}=require(baseDir+'core/event/types/event.use')
const {NeedPlayCardData}=require(baseDir+'core/event/types/event.play')
const p=r.players[0],t=r.players[1]
for(const [i,x] of r.players.entries()){
 x._head=r.generalArea.generals[i].id;x.headOpen=true;x._deputy=r.generalArea.generals[i+8].id;x.deputyOpen=true;x.maxhp=4;x.hp=4;x._mark={}
}
p.phase=4;p.inturn=true
const turn=r.currentTurn=r.createEventData(TurnEvent,{player:p})
const phase=r.createEventData(PhaseEvent,{phase:p.phase,executor:p,source:turn})
r.getCurrentPhase=()=>phase
function move(to,filter){const c=r.drawArea.cards.find(filter);assert.ok(c);r.drawArea.remove([c]);to.add([c]);return c}
move(p.handArea,c=>c.suit===2&&c.type===1)
move(p.handArea,c=>c.type===3)
move(p.handArea,c=>c.name==='sha')
move(p.handArea,c=>c.name==='jiu')
move(p.handArea,c=>c.subtype===21)
move(p.handArea,c=>c.number===1&&c.type!==2)
move(p.handArea,c=>c.number===2&&c.type!==2)
move(t.handArea,()=>true)
memo(p)['谋']=[move(p.upArea,c=>c.number===3&&c.name==='sha')]
memo(p)['武库']=[move(p.upArea,c=>true)]
;(async()=>{
for(const [label,name,count,response] of [
 ['穆盟','lulitongxin',1],['结盟','yuanjiaojingong',1],['冲坚','sha',1],['冲坚','jiu',1],['断空','sha',1],
 ['剑歌','sha',1,true],['龙裔','shan',p.handArea.count,true],['斗争','juedou',1],['椎锋','juedou',0],
 ['风轮','shunshouqianyang',2],['风轮','yuanjiaojingong',2],['王牌','sha',2],['灭刚','shan',1,true]
]){
 const s=await r.addSkill(byName.get(label),p)
 const d=r.createEventData(response?NeedPlayCardData:NeedUseCardData,{from:p,reason:response?'response':'playphase',cards:response?[name]:[{name,method:1}]})
 d.triggerCurrent=p;d.trigger=response?'NeedPlayCard3':'NeedUseCard3'
 const e=s.effects.find(x=>x.inTrigger?.(d.trigger)&&x.data.can_trigger.call(x,r,p,d)&&(!x.getContext(d).canNames||x.getContext(d).canNames.includes(name)))
 assert.ok(e,label)
 const ctx=JSON.parse(JSON.stringify(r.toJson_Context(e.getContext(d))))
 const sel=r.getSelectors(e.getSelectorName('skill_cost'),r.toData_Context(ctx)).selectors.card
 const req={room:r,player:p}
 const items=sel.selectable.slice(0,sel.count)
 for(const item of items)sel.onChange.call(req,'add',item)
 const v=req._use_or_play_vcard
 assert.equal(v.name,name,label)
 assert.equal(v.subcards.length,count,label)
 assert.equal(v.custom.kele,label)
 console.log(label,name,v.subcards.length)
 await s.removeSelf()
}
const emperor=r.getCardUse('xietianziyilingzhuhou',1)
p.isBigKingdom=()=>false
const eligible=()=>emperor.target(r,p).filter(p,[])
assert.equal(eligible(),false)
const skill=await r.addSkill(byName.get('忠节'),p)
assert.equal(eligible(),true)
await skill.removeSelf()
assert.equal(eligible(),false)
const calls=[]
r.trigger=async (trigger,data)=>{if(trigger==='KelePhaseSkipped')calls.push([data.executor.playerId,data.phase]);if(trigger==='KeleFactionChanged')calls.push(trigger)}
turn.skipPhases=[3]
turn.phases=[{phase:3,executor:p}]
await turn.generatePhase()
await phase.skip()
await phase.skip()
assert.deepEqual(calls,[[p.playerId,3],[p.playerId,4]])
assert.equal(byName.get('瞬避'),'diy.k56946.s0')
assert.equal(byName.get('回击'),'diy.k56946.s1')
const dodge=await r.addSkill(byName.get('瞬避'),p)
const skipped=dodge.effects.find(x=>x.inTrigger?.('KelePhaseSkipped'))
assert.ok(skipped.data.can_trigger.call(skipped,r,p,phase))
assert.equal(skipped.data.can_trigger.call(skipped,r,p,{executor:t}),false)
await dodge.removeSelf()
console.log('忠节 + 瞬避 timing OK')

// 针对先前核对的分支，保留原生房间、技能、出牌历史和计数器，仅替代交互输入。
const {DyingEvent,UseCardEvent,DamageEvent}=require(baseDir+'extensions/diy/kele-kit')
const counter=await r.addSkill(byName.get('回击'),p)
const afterUse=counter.effects.find(x=>x.inTrigger?.('UseCardEnd1'))
const slash=r.createVirtualCard('sha',[move(r.processingArea,c=>c.name==='sha')])
const attack=r.createEventData(UseCardEvent,{from:t,targets:[p],source:phase,card:slash})
r.insertHistory(attack)
assert.ok(afterUse.data.can_trigger.call(afterUse,r,p,attack))
r.insertHistory(r.createEventData(DamageEvent,{from:t,to:p,number:1,channel:slash,source:attack}))
assert.equal(afterUse.data.can_trigger.call(afterUse,r,p,attack),false)
await counter.removeSelf()
console.log('回击 · 未造成伤害的杀可触发，造成伤害后不可触发')
const dying=r.createEventData(DyingEvent,{player:p})
r.insertHistory(dying)
t._head='wars.caocao';t.headOpen=true;t._deputy='wars.simayi'
p.changeHp(1);p.kingdom='shu';t.kingdom='wei'
const use=r.createEventData(UseCardEvent,{from:t,targets:[p],source:dying,card:r.createVirtualCard('tao',[])})
r.insertHistory(use)
const xs=await r.addSkill(byName.get('许身'),p)
const e=xs.effects.find(x=>x.inTrigger?.('DyingEnd'))
assert.ok(e.data.can_trigger.call(e,r,p,dying))
let refused=0
r.chooseYesOrNo=async who=>{assert.equal(who,t);refused++;return false}
r.doRequest=async req=>{
    assert.equal(req.player,t)
    return {result:{cancle:false},value:req.get_selectors.context.kele.choices[1]}
}
r.getResult=req=>({result:[req.value]})
r.recoverhp=async ({player,number})=>player.changeHp(player.hp+number)
await e.data.effect.call(e,r,dying,{from:p})
assert.equal(refused,1)
assert.equal(t.deputy.id,'wars.simayi')
assert.equal(memo(p).zhennan,true)
assert.equal(p.hp,2)
assert.equal(p.kingdom,t.kingdom)
assert.equal(calls.at(-1),'KeleFactionChanged')
assert.equal(e.data.can_trigger.call(e,r,p,dying),false)
console.log('许身 · 拒绝换将，仍回复、得镇南、由救人者决定变更势力，限定次数已消耗')
const regen=await r.addSkill(byName.get('再生'),p)
const runAt=async trigger=>{
 const eff=regen.effects.find(x=>x.inTrigger?.(trigger))
 await eff.data.effect.call(eff,r,phase,{from:p})
}
p.changeHp(3)
await runAt('ReadyPhaseStarted')
p.changeHp(2)
await runAt('PlayPhaseStarted')
assert.equal(p.hp,p.maxhp)
assert.equal(p.losshp,0)
p.changeHp(1)
await runAt('PlayPhaseEnd')
assert.equal(p.hp,3)
assert.equal(p.losshp,1)
console.log('再生 · 体力和已损失体力同步还原')
const mistake=await r.addSkill(byName.get('错玉'),p)
const err=mistake.effects.find(x=>x.inTrigger?.('CardBeUse'))
assert.equal(err.data.can_trigger.call(err,r,p,{from:p,targets:use.card}),false)
console.log('错玉 · 响应锦囊不当作连续指定角色')
const mimic=await r.addSkill(byName.get('幻化'),p)
const mimicEnd=mimic.effects.find(x=>x.inTrigger?.('EndPhaseStarted'))
const end=r.createEventData(PhaseEvent,{phase:6,executor:p,trigger:'EndPhaseStarted',triggerCurrent:p,source:turn})
const all=r.options.generals
r.options.generals=['wars.diaochan']
assert.ok(mimicEnd.data.can_trigger.call(mimicEnd,r,p,end))
let draw=0
r.drawCards=async args=>{draw+=args.count||1;return true}
r.doRequest=async req=>({result:{cancle:false,results:{},sort_result:[]},player:req.player})
await mimicEnd.data.effect.call(mimicEnd,r,end,{from:p})
assert.equal(draw,1)
assert.equal(mimicEnd.data.can_trigger.call(mimicEnd,r,p,end),false)
assert.equal(r.skills.some(s=>s.player===p&&s.name==='wars.diaochan.biyue'),false)
r.options.generals=all
console.log('幻化 · 借闭月摸一张，不保留技能、本局不可再借')

// 验证按花色清除所有展示牌，保留另一种红色花色。
const nq=await r.addSkill(byName.get('弄权'),p)
const power=nq.effects.find(x=>x.inTrigger?.('PlayPhaseProceeding'))
const hearts=[move(t.handArea,c=>c.suit===2),move(t.handArea,c=>c.suit===2)]
const diamond=move(t.handArea,c=>c.suit===4)
const dropped=[]
r.doRequest=async req=>{
 const c=req.get_selectors.context
 if(c.kele.kind==='option')return {result:{},value:['红桃']}
 return {result:{},value:c.cards.slice(0,2)}
}
r.getResult=req=>({result:req.value})
r.showCards=async()=>{}
r.dropCards=async ({cards})=>{dropped.push(...cards)}
await power.data.effect.call(power,r,phase,{from:p})
assert.ok(hearts.every(c=>dropped.includes(c)))
assert.equal(dropped.includes(diamond),false)
assert.equal(power.data.can_trigger.call(power,r,p,phase),false)
console.log('弄权 · 两张红桃均弃置，方片保留，本出牌阶段不可重复发动')
// 以两张手牌复制伤害牌，核对距离标志和目标上限。
const xx=await r.addSkill(byName.get('枭雄'),p)
const copy=xx.effects.find(x=>x.inTrigger?.('InflictDamaged'))
const injury={to:p,from:t,channel:r.createVirtualCard('sha',[],{attr:[1]})}
let used
r.doRequest=async req=>{
 const c=req.get_selectors.context
 assert.deepEqual(c.kele.count,[1,c.kele.kind==='card'?p.handArea.count:2])
 return {result:{},value:(c.kele.kind==='card'?c.cards:c.targets).slice(0,2)}
}
r.usecard=async args=>{used=args;return args}
assert.ok(copy.data.can_trigger.call(copy,r,p,injury))
await copy.data.effect.call(copy,r,injury,{from:p})
assert.equal(used.card.name,'sha')
assert.equal(used.card.subcards.length,2)
assert.equal(used.targets.length,2)
assert.equal(copy.data.can_trigger.call(copy,r,p,injury),false)
console.log('枭雄 · 选择两张手牌，复制伤害牌并指定两个目标，每回合限一次')
})().catch(e=>{console.error(e);process.exitCode=1})
