import {on,active,state,view,Action,Tag,State as S,Phase,Gender,Move,CardPut,UseCardEvent as Use,DamageEvent as Damage,MoveCardEvent as Moving,DyingEvent,DieEvent,PindianEvent,TurnEvent,UseSkillEvent,byName,memo,hand,equip,own,area,friend,others,ph,history,lost,gained,discarded,components,free,hits,target,isWeapon} from './kele-kit'
import { SkipEvent } from '../../core/event/types/event.state'
import { PlayCardEvent } from '../../core/event/types/event.play'
import { EventData } from '../../core/event/data'
import { RecoverHpEvent } from '../../core/event/types/event.hp'

const always=()=>true
const duelists=(r,p)=>others(r,p).filter(t=>hand(p).length&&p.canPindian([t]))
const reg=(r,p)=>r.playerAlives.filter(t=>friend(p,t))
const actual=(r,p,d)=>d.executor===p
const live=(r,cards)=>cards.filter(c=>free(r,c))
const sha=d=>d.card?.name==='sha'
const same=(r,p,d)=>d.player===p
function gainedFrom(r,p,d){
    return d.getObtainDatas(p).filter(m=>r.players.some(t=>t!==p&&[t.handArea,t.equipArea,t.judgeArea].includes(m.fromArea))).flatMap(m=>m.cards).filter(c=>hand(p).includes(c))
}
function pool(r,p,d){return d.from===p&&p.phase===Phase.Play}
function ally(r,p,t){return r.playerAlives.filter(x=>x!==p&&friend(x,t))}
function token(p,key){return (memo(p)[key]??[]).filter(c=>c.area===p.upArea)}
async function save(a,p,key,cards){
    const old=token(p,key)
    if(cards.length)await a.r.puto({...a.base,player:p,cards,toArea:p.upArea,movetype:CardPut.Up,puttype:CardPut.Up})
    memo(p)[key]=old.concat(cards)
    p.setMark(key,token(p,key).length,{visible:true})
}
async function spend(a,p,key,cards){
    if(cards.length)await a.r.puto({...a.base,player:p,cards,toArea:a.r.discardArea,movetype:CardPut.Up,puttype:CardPut.Up})
    p.setMark(key,token(p,key).length,{visible:true})
}
class FactionChanged extends EventData {}
async function changeFaction(a:Action,p,t){
    if(!t||t.kingdom==='none'||p.kingdom===t.kingdom)return
    p.setProperty('kingdom',t.kingdom)
    // 直接改势力不会经过明置或阵亡。以独立事件重新检查国战胜负，不覆盖原伤害事件。
    await a.r.trigger('KeleFactionChanged',a.r.createEventData(FactionChanged,a.base))
}
async function replaceDeputy(a,p,to?:any){
    const candidates=a.r.generalArea.generals.filter(g=>g.enable&&g.sameAs(p.head)&&g!==p.head)
    const g=to??candidates[0]
    if(p.deputy&&g&&a.r.generalArea.generals.includes(g))return a.r.change({...a.base,player:p,general:'deputy',to_general:g})
}
async function moreTurn(a){
    const phases=[Phase.Ready,Phase.Judge,Phase.Draw,Phase.Play,Phase.Drop,Phase.End].map(phase=>({phase,executor:a.p}))
    await a.r.executeExtraTurn(a.r.createEventData(TurnEvent,{...a.base,phases,player:a.p,isExtra:true}))
}
async function askSha(a,from,to,unlimited=false){
    if(!from?.alive||!to?.alive||from===to||(!unlimited&&!from.rangeOf(to)))return
    const picked=await a.cards(hand(from).filter(c=>c.name==='sha'),1,1,'对指定角色使用一张【杀】',from,true)
    if(picked.length)return a.use('sha',[to],picked,{attr:picked[0].attr},from)
}
function bonus(p,k,n=1){p.setMark(k,Math.max(0,(p.getMark(k)||0)+n))}
const using=(r,p,d)=>d.from===p
const suffering=(r,p,d)=>d.to===p
const show=(e,p,d)=>d.player===p&&d.generals?.includes(e.skill.sourceGeneral)
const turns=(r,p,k)=>memo(r.currentTurn)[k+p.playerId]
function flag(r,p,k,value:any=true){memo(r.currentTurn)[k+p.playerId]=value}
function phaseFlag(r,p,k,value:any=true){memo(ph(r))[k+p.playerId]=value}
function inPhase(r,p,k){return memo(ph(r))[k+p.playerId]}
const basic=(r)=>r.cardNamesToType.get(1)??[]
const manual=(r,p,d)=>d.reason==='playphase'
const suitNames=['黑桃','红桃','梅花','方片']
const canDiscard=(p)=>own(p).filter(c=>p.canDropCard(c))
const battle=(r,p,d)=>d.from===p&&d.to!==p
const allies=(r,p)=>others(r,p).filter(t=>friend(t,p))
const cardsOnTable=(r,name)=>r.playerAlives.flatMap(t=>equip(t)).filter(c=>c.name===name)
const inRange=(r,p)=>others(r,p).filter(t=>p.rangeOf(t))
const noResponse=(r,d)=>{d.cantResponse=r.playerAlives.slice()}

on('舔狗','BecomeTargeted',(r,p,d)=>target(d)===p&&sha(d)&&d.from.gender===Gender.Female,
    (a,r,p,d)=>d.current.wushuang.push(d.from),'!')
on('舔狗','AssignTargeted',(r,p,d)=>using(r,p,d)&&d.card.name==='tao'&&target(d)?.gender===Gender.Female,
    (a,r,p,d)=>d.baseRecover++,'!')
on('枭雄','InflictDamaged',(r,p,d)=>d.to===p&&d.channel&&hand(p).length,async(a,r,p,d)=>{
    const cards=await a.cards(hand(p),1,hand(p).length,'选择 X 张手牌')
    if(!cards.length)return false
    const spec=d.channel
    const v=r.createVirtualCard(spec.name,cards,{attr:spec.attr},true,false)
    v.custom.method=1
    v.custom.kele='枭雄'
    const use=r.getCardUse(spec.name,1)
    if(!use)return false
    const valid=a.all.filter(t=>p.canUseCard(v,[t],a.e.name,{excluesDistanceLimit:true,excluesCardTimesLimit:true}))
    const ts=use.target?await a.many(valid,cards.length,'为'+sgs.getTranslation(spec.name)+'选目标'):[]
    if(use.target&&!ts.length)return false
    await a.use(spec.name,ts,cards,{attr:spec.attr})
},'T')
state('枭雄',{[S.TargetMod_PassDistanceCheck](p,c){return this.isOwner(p)&&c.custom.kele==='枭雄'}})
active('惑心',(r,p)=>others(r,p).length>=2&&hand(p).some((c,i,l)=>l.some(x=>x!==c&&c.color===x.color)),async(a,r,p)=>{
    const choices=hand(p).filter(c=>hand(p).some(t=>t!==c&&t.color===c.color))
    const [x]=await a.cards(choices),[y]=await a.cards(choices.filter(c=>c!==x&&c.color===x.color))
    const [t,u]=await a.many(a.other,2,'按顺序选择两名角色',2)
    if(!t||!u||!y)return false
    await a.reveal([x,y]);await a.give([x],t);await a.give([y],u)
    const result=await a.duel(u,t)
    if(result)for(const person of result.lose){
        const c=result.cards.get(person)
        if(free(r,c))await save(a,person,'魅',[c])
    }
},'+')
on('惑心','TurnStart',(r,p,d)=>d.player!==p&&token(d.player,'魅').length>=2,async(a,r,p,d)=>{
    const t=d.player
    await spend(a,t,'魅',token(t,'魅'))
    memo(p).controlled=t
    t.setProperty('controlId',p.playerId)
})
on('惑心','TurnEnded BeforeDeath',(r,p,d)=>memo(p).controlled&&(d.trigger==='TurnEnded'||d.player===p||d.player===memo(p).controlled),
    (a,r,p)=>{const t=memo(p).controlled;t.setProperty('controlId',t.playerId);delete memo(p).controlled},'*')
on('天机','StateChanged Deathed',(r,p,d)=>d instanceof SkipEvent||d instanceof DieEvent,async a=>{
    const cards=await a.top(3);await a.obtain(cards.filter(c=>c.color===2));await a.clear(cards)
})
active('黩武',(r,p)=>inRange(r,p).some(t=>t.hp>0&&t.hp<=canDiscard(p).length)&&!turns(r,p,'duwu'),async(a,r,p)=>{
    const t=await a.one(inRange(r,p).filter(t=>t.hp>0&&t.hp<=canDiscard(p).length))
    if(!t||!await a.cost(t.hp))return false
    const hit=await a.hit(t)
    if(hit&&history(r,DyingEvent,d=>d.player===t,hit).length){await a.hp();flag(r,p,'duwu')}
    else return false
})
active('觉醒',(r,p)=>canDiscard(p).length,async(a,r,p)=>{if(!await a.cost())return false;phaseFlag(r,p,'jx')})
on('觉醒','PlayPhaseEnd',(r,p,d)=>d.executor===p&&inPhase(r,p,'jx'),
    (a,r,p,d)=>a.draw(p,history(r,Use,u=>u.from===p&&u.card.type===2,d).length),'*')
function hearth(r,p,d){
    return r.players.flatMap(t=>{const set=discarded(d,t);return set.length>=p.hp?set.filter(c=>c.area===r.discardArea):[]})
}
on('家园','MoveCardAfter2',(r,p,d)=>p.hp>0&&hearth(r,p,d).length,async(a,r,p,d)=>{
    let cards=hearth(r,p,d)
    const ts=await a.many(reg(r,p),Math.min(cards.length,p.hp))
    r.sortResponse(ts)
    for(const t of ts){
        cards=cards.filter(c=>c.area===r.discardArea)
        if(cards.length)await a.obtain(await a.cards(cards,1,1,'选择一张弃牌',t),t)
    }
})
active('背刺',always,async(a,r,p)=>{
    const t=await a.one(reg(r,p));if(!t)return false
    await a.hp(t);await a.draw(p,2)
    return history(r,DyingEvent,always,a.phase).length>0
})
on('破敌','CauseDamage1',(r,p,d)=>battle(r,p,d)&&d.number>1,async(a,r,p,d)=>{
    if(!await a.cost(1,p,own(p).filter(c=>c.type===3),'弃装备牌，否则伤害减一',true))d.number--
    for(const t of r.getQueue(d.to))await a.drop(equip(t),t)
})
active('盗书',(r,p)=>others(r,p).some(t=>hand(t).length),async(a,r,p)=>{
    const t=await a.one(a.other.filter(t=>hand(t).length))
    const suit=await a.opt(suitNames,'猜一种花色')
    const [c]=await a.take(t,hand(t))
    if(c?.suit===suit+1)return false
    const friends=reg(r,p)
    const highest=Math.max(...friends.map(t=>t.hp))
    r.sortResponse(friends)
    await a.hp(friends.find(x=>x.hp===highest))
})
on('妄谈','MoveCardAfter2',(r,p,d)=>gainedFrom(r,p,d).length&&duelists(r,p).length,async(a,r,p,d)=>{
    const [c]=await a.cards(gainedFrom(r,p,d)),t=await a.one(duelists(r,p))
    const result=await a.duel(t,p,c);if(!result)return
    if(result.win===p){await a.draw(p,p.maxhand-hand(p).length);await r.restore({...a.base,player:p})}
    else{
        await r.chain({...a.base,player:p,to_state:true})
        const other=await a.one(others(r,t).filter(x=>!x.chained),'可横置另一名角色',t,true)
        if(other)await r.chain({...a.base,player:other,to_state:true})
    }
})
on('征南','Deathed',(r,p,d)=>p!==d.player,async(a,r,p)=>{
    await a.heal()
    const ids=['wars.guanyu.wusheng',byName.get('当先'),'wars.masu.zhiman'].filter(id=>sgs.getSkill(id)&&!r.skills.some(s=>s.player===p&&s.name===id))
    await a.draw(p,ids.length?1:3)
    if(ids.length)await a.add(p,ids[await a.opt(ids.map(id=>sgs.getTranslation(id)),'获得一项技能')])
})
state('撷芳',{tag:[Tag.Lock],[S.Distance_Correct](from){if(this.isOwner(from))return -this.room.playerAlives.filter(t=>t.gender===Gender.Female).length}})
on('武娘','CardBeUse CardBePlay',(r,p,d)=>d.from===p&&sha(d)&&others(r,p).some(t=>own(t).length),async(a,r,p)=>{
    const t=await a.one(a.other.filter(x=>own(x).length));if(!t)return false
    await a.take(t);await a.draw(t)
    for(const x of a.all)if(x.getGenerls().some(g=>g?.id===byName.get('@关索')))await a.draw(x)
},'T')
function saver(r,p,d){return history(r,Use,u=>u.card?.name==='tao'&&u.from!==p&&u.from?.gender===Gender.Male,d).at(-1)?.from}
on('许身','DyingEnd',(r,p,d)=>d.player===p&&p.hp>0&&saver(r,p,d)&&r.generalArea.generals.some(g=>g.id===byName.get('@关索')),async(a,r,p,d)=>{
    const t=saver(r,p,d)
    if(t.deputy&&await a.yes('是否将副将替换为关索？',t))
        await replaceDeputy(a,t,r.getGeneral(byName.get('@关索')))
    await a.heal();memo(p).zhennan=true
    if(await a.opt(['我改变势力','对方改变势力'],'选择改变势力者',t)===0)await changeFaction(a,t,p)
    else await changeFaction(a,p,t)
},'L')
on('镇南','BecomeTargeted',(r,p,d)=>memo(p).zhennan&&target(d)===p&&d.card.type===2&&d.targets.length>1,
    async a=>a.hit(await a.one(a.other)))

// 幻化借一次效果。只有独立可结算的技能进入候选，保留原有选牌与支付流程。
import { TriggerEffect } from '../../core/skill/effect'
const borrowable=new Set('仁德 强袭 驱虎 苦肉 反间 离间 直谏 制衡 结姻 缔盟 挑衅 除疬 倾城 尚义 闭月 谋断 骁果 据守 奋激 护援 奸雄 反馈 刚烈 遗计 节命 放逐 悲歌 忘隙 黩武 背刺 盗书 灭计 统度 决策 安恤 元从 弄权 谲计 良助 赫子 契约 守心 火球 称臣 音律 义烈 侠望 封存 伤逝'.split(' '))
function borrowPool(r,p,d){
    const used=memo(p).borrowed??new Set()
    const pool=[]
    for(const id of r.options.generals){
        const list=[]
        for(const name of sgs.generals.get(id).skills){
            if(!borrowable.has(sgs.getTranslation(name))||used.has(name)||r.skills.some(s=>s.player===p&&s.name===name))continue
            for(const eid of sgs.getSkill(name)?.effects??[]){
                const effect:any=sgs.getEffect(eid)
                if(![effect.trigger].flat().includes(d.trigger)||effect.tag?.length)continue
                const temp=new TriggerEffect(-1,r,p,effect)
                if(effect.can_trigger.call(temp,r,p,d))list.push({name,eid})
            }
        }
        if(list.length)pool.push({id,list})
    }
    return pool
}
async function borrow(a,r,p,d){
    const source=d.trigger==='PlayPhaseProceeding'?d:d.reason==='playphase'?a.phase:d
    const pool=sgs.utils.shuffle(borrowPool(r,p,source)).slice(0,3)
    if(!pool.length)return false
    const pick=pool[await a.opt(pool.map(g=>sgs.getTranslation(g.id.split('.').at(-1))+' · '+g.list.map(s=>sgs.getTranslation(s.name)).join('、')+(g.id.startsWith('diy.')?' '+g.id.slice(-5):'')),'选择借用的武将')]
    if(!pick)return false
    const choice=pick.list[await a.opt(pick.list.map(s=>sgs.getTranslation(s.name)),'发动一项技能')]
    if(!choice)return false
    const skill=await a.add(p,choice.name)
    if(!skill)return false
    try{
        const instance=skill.effects.find(e=>e.data.name===choice.eid)
        const context=instance.getContext(source)
        context.from=p
        const req=await r.doRequest({player:p,get_selectors:{selectorId:instance.getSelectorName('skill_cost'),context}})
        if(req?.result?.cancle)return false
        const use=await r.useskill({use_skill:instance,context,req,source,reason:a.e.name})
        if(!use?.used)return false
        ;(memo(p).borrowed??=new Set()).add(choice.name)
    }finally{await skill.removeSelf()}
}
active('幻化',(r,p,d)=>borrowPool(r,p,d).length,borrow)
on('幻化','EndPhaseStarted InflictDamaged',(r,p,d)=>(d.executor===p||d.to===p)&&borrowPool(r,p,d).length,borrow)

on('灭刚','CardBeUse',(r,p,d)=>d.card?.type===3&&!friend(p,d.from)&&token(p,'武库').length<2,
    async(a,r,p)=>save(a,p,'武库',await a.top(1)),'H!')
view('灭刚',r=>basic(r).concat(r.cardNamesToType.get(2)??[]),(_r,p)=>own(p),
    (r,p)=>token(p,'武库').length&&!turns(r,p,'wk'),'HR',undefined,async(a,r,p)=>{
        flag(r,p,'wk');await spend(a,p,'武库',token(p,'武库').slice(0,1))
    })
active('三陈',(r,p)=>r.playerAlives.some(t=>!(inPhase(r,p,'sc')??[]).includes(t)),async(a,r,p)=>{
    const set=inPhase(r,p,'sc')??[]
    const t=await a.one(a.all.filter(x=>!set.includes(x)))
    if(!t)return false
    set.push(t);phaseFlag(r,p,'sc',set)
    await a.draw(t,3)
    const cards=await a.cards(canDiscard(t),Math.min(canDiscard(t).length,3),3,'弃置三张牌',t)
    await a.drop(cards,t)
    if(new Set(cards.map(c=>c.type)).size===3){await a.draw(t);return false}
},'D')
for(const name of ['穆盟','结盟']){
    for(const n of ['lulitongxin','yuanjiaojingong'])view(name,n,(r,p)=>hand(p).filter(c=>c.suit===2),
        (r,p)=>!inPhase(r,p,name),'P',undefined,(a,r,p)=>phaseFlag(r,p,name))
}
on('纳蛮','ChooseTarget',(r,p,d)=>d.from!==p&&d.card?.color===2&&d.targets?.length>1,async(a,r,p,d)=>{
    if((await a.judge())?.result?.suit===1)return
    const valid=a.all.filter(t=>d.targets.includes(t)||d.from.canUseCard(d.card,[t],a.e.name))
    const t=await a.one(valid,'选已有目标移除，选新目标增加',p,true)
    if(!t)return
    if(d.targets.includes(t))d.removeTarget(t)
    else d.addTarget(t)
})
const drops=(r,p)=>history(r,Moving,d=>d.source?.player===p||d.has_lose(p,'he')).flatMap(d=>discarded(d,p))
function discardPhase(r,t){
    const e=history(r,sgs.DataType.PhaseEvent,x=>x.phase===Phase.Drop&&x.executor===t).at(-1)
    return e?history(r,Moving,always,e).flatMap(d=>discarded(d,t)).length:0
}
on('统度','EndPhaseStarted',(r,p,d)=>friend(p,d.executor)&&discardPhase(r,d.executor),async(a,r,p,d)=>{
    if(d.executor===p||await a.yes('是否摸牌？',d.executor))await a.draw(d.executor,Math.min(2,discardPhase(r,d.executor)))
})
const receivers=(r,d)=>r.playerAlives.filter(t=>gained(d,t).length>=2&&!(ph(r)?.phase===Phase.Draw&&ph(r)?.executor===t))
on('制法','MoveCardAfter2',(r,p,d)=>receivers(r,d).length,async(a,r,p,d)=>{
    for(const t of receivers(r,d)){
        const u=await a.one(inRange(r,t),'选择【杀】的目标')
        if(!u||!hand(t).some(c=>c.name==='sha')||await a.opt(['失去一点体力','使用杀'],'制法',t)===0){await a.hp(t);continue}
        const used=await askSha(a,t,u)
        if(!used)await a.hp(t)
        else if(history(r,DyingEvent,x=>x.player===u,used).length&&a.e.skill.sourceGeneral){
            await r.remove({...a.base,player:p,general:a.e.skill.sourceGeneral});break
        }
    }
})
on('聪察','ReadyPhaseStarted',actual,async(a,r,p)=>{
    delete memo(p).watch
    const hidden=a.all.filter(t=>t.isNoneKingdom())
    const t=await a.one(hidden.length?hidden:a.all)
    if(hidden.length)memo(p).watch=t;else memo(p).extra=t
})
on('聪察','Opened',(r,p,d)=>memo(p).watch===d.player&&!d.player.isNoneKingdom(),async(a,r,p,d)=>{
    delete memo(p).watch
    if(friend(p,d.player)){await a.draw(p,2);await a.draw(d.player,2)}else await a.hp(d.player)
},'*')
on('聪察','TurnStarted',(r,p,d)=>memo(p).extra===d.player,(a,r,p,d)=>{delete memo(p).extra;d.player.setMark('kele_cong',true)},'*')
on('聪察','DrawPhaseStarted',(r,p,d)=>d.executor.hasMark('kele_cong')&&r.currentTurn.player===d.executor,
    (a,r,p,d)=>d.ratedDrawnum++,'*')
on('聪察','TurnEnded',(r,p,d)=>d.player.hasMark('kele_cong'),(a,r,p,d)=>d.player.removeMark('kele_cong'),'*')
state('聪察',{[S.TargetMod_CorrectTime](p,c){if(c.name==='sha'&&p.hasMark('kele_cong'))return 1}})
on('公清','InflictDamage1',(r,p,d)=>suffering(r,p,d)&&d.from&&d.from.range!==3,(a,r,p,d)=>{d.number=d.from.range<3?1:d.number+1},'!')
on('背弃','InflictDamage2',(r,p,d)=>d.to===p&&allies(r,p).length,async(a,r,p,d)=>{
    const t=await a.one(allies(r,p));if(t){d.number--;await a.hp(t)}
})
on('屈降','InflictDamage3',(r,p,d)=>d.to===p&&d.from?.alive&&p!==d.from&&d.number>=p.hp&&hand(p).length,async(a,r,p,d)=>{
    const t=d.from
    await a.give(await a.cards(hand(p)),t)
    if(await a.opt(['取消伤害并令其与你同势力','获得其所有牌并令其死亡'],'请选择',t)===0){
        await d.prevent();await r.changeMaxHp({...a.base,player:p,number:-1});if(p.alive)await changeFaction(a,p,t)
    }else{await a.obtain(own(p),t);await r.die({...a.base,player:p,killer:t})}
})
const total=(list:any[])=>list.reduce((v,c)=>v+c.number,0)
active('肠粉',(r,p)=>canDiscard(p).length,async(a,r,p)=>{
    const cards=await a.cards(canDiscard(p),1,own(p).length,'点数和须为六的倍数')
    const n=total(cards)/6
    if(!n||!Number.isInteger(n))return false
    const ts=await a.many(a.other,n)
    if(!ts.length)return false
    await a.drop(cards)
    const cmd=await r.chooseCommand(p,undefined,{},a.e.name)
    let all=true
    for(const t of ts)if(t.alive&&!await a.issue(t,cmd)){
        all=false;await a.give(await a.cards(own(t),1,1,'交出一张牌',t),p,t)
    }
    if(all)memo(p).meal=true
})
state('辣度',{tag:[Tag.Lock],[S.Regard_PindianResult](cards){
    if(!cards.has(this.player))return
    const [[x,c],[y,b]]=Array.from(cards.entries()) as any
    const score=(p,c)=>p===this.player?(c.suit===2?13:c.suit===1?1:c.number):c.number
    const diff=score(x,c)-score(y,b)
    return diff===0?[]:diff>0?x:y
}})
on('开饭','TurnStart',(r,p,d)=>memo(p).meal&&p===d.player,(a,r,p)=>{delete memo(p).meal},'*')
on('开饭','TurnStart',(r,p,d)=>memo(p).meal&&duelists(r,p).includes(d.player),async(a,r,p,d)=>{
    const t=d.player,res=await a.duel(t)
    if(res?.win===p)t.setMark('kele_meal',res.cards.get(t).type)
    else{await a.give(await a.cards(hand(p)),t);await a.heal()}
})
on('开饭','TurnEnded',(r,p,d)=>d.player.hasMark('kele_meal'),(a,r,p,d)=>d.player.removeMark('kele_meal'),'*')
state('开饭',{[S.Prohibit_UseCard](from,c,t){return t&&from!==t&&c.type===from.getMark('kele_meal')}})
on('鼓隆','CauseDamage2',(r,p,d)=>friend(p,d.from)&&d.from!==d.to&&d.to.getOpenGenerls().length&&(d.to.getCloseGenerls().length===0||hand(p).length>=2),async(a,r,p,d)=>{
    const open=d.to.getCloseGenerls().length===0
    if(!open&&!await a.cost(2,p,hand(p)))return false
    d.number*=2
    if(open){await a.hp();await a.e.skill.removeSelf()}
},'T')
async function thunder(a,r,p,d){
    phaseFlag(r,p,'again',false)
    const n=Math.max(1,new Set(equip(p).map(c=>c.suit)).size)
    for(const t of await a.many(duelists(r,p),n)){
        const result=await a.duel(t)
        if(!result)continue
        if(result.win===p)await a.take(t,area(t))
        else if(result.win===t)await a.obtain(live(r,[result.cards.get(p)]),t)
        else phaseFlag(r,p,'again')
    }
}
on('雷神','PlayPhaseStarted PlayPhaseEnd',(r,p,d)=>d.executor===p&&duelists(r,p).length&&(d.trigger==='PlayPhaseStarted'||inPhase(r,p,'again')),thunder)
on('明哲','CardBeUse CardBePlay',(r,p,d)=>!p.inturn&&d.from===p&&d.card.color===1,a=>a.draw())
on('明哲','MoveCardAfter2',(r,p,d)=>!p.inturn&&lost(d,p,'e').some(c=>c.color===1),a=>a.draw())
on('果决','Opened',(r,p,d,e)=>show(e,p,d),async a=>a.hit(await a.one(a.other)),'!')
on('果决','EntryDying',(r,p,d)=>d.getDamage()?.from===p&&own(d.player).length,(a,r,p,d)=>a.take(d.player,own(d.player),1,p,true))
on('决策','EndPhaseStarted',(r,p,d)=>d.executor===p&&others(r,p).some(t=>!hand(t).length),async a=>a.hit(await a.one(a.other.filter(t=>!hand(t).length))))
active('灭计',(r,p)=>hand(p).some(c=>c.type===2&&c.color===2),async(a,r,p)=>{
    const t=await a.one(a.other)
    const cards=await a.cards(hand(p).filter(c=>c.type===2&&c.color===2))
    await r.puto({...a.base,player:p,cards,toArea:r.drawArea,puttype:CardPut.Down})
    if(!await a.issue(t)&&hand(t).length){
        const picked=await a.cards(hand(t),1,2,'弃置其至多两张手牌',p,true,t)
        await a.drop(picked,t)
    }
})
const fire=(d)=>d.card?.attr?.includes(1)
on('疠火','DeclareUseCard',(r,p,d)=>d.from===p&&sha(d)&&!fire(d)&&!d.card.attr.includes(2),
    (a,r,p,d)=>{d.card.set({attr:[1]});memo(d).burn=true})
on('疠火','ChooseTarget',(r,p,d)=>d.from===p&&sha(d)&&fire(d)&&inRange(r,p).some(t=>!d.targets.includes(t)),
    async(a,r,p,d)=>{const t=await a.one(inRange(r,p).filter(t=>!d.targets.includes(t)));if(t)d.addTarget(t)})
on('疠火','UseCardEnd1',(r,p,d)=>d.from===p&&memo(d).burn&&hits(r,d).length,a=>a.hp(),'*')
active('元从',(r,p)=>others(r,p).some(t=>!friend(t,p)),async(a,r,p)=>{
    const t=await a.one(a.other.filter(t=>!friend(t,p)))
    if(!await a.issue(t)){
        const u=await a.one(a.all)
        const skill=await a.add(u,byName.get('疠火'))
        if(skill)memo(u).fireGrant={skill,turn:a.turn}
        await a.draw()
    }
})
on('疠火','TurnEnded',(r,p,d)=>d.player===p&&memo(p).fireGrant&&memo(p).fireGrant.turn!==d,async(a,r,p)=>{
    const {skill}=memo(p).fireGrant;delete memo(p).fireGrant;await skill.removeSelf()
},'*')


const scroll=c=>c.type===2
const field=(a)=>a.r.moveFiled(a.p,'ej',{canCancle:true,prompt:'移动场上一张牌'},a.d,a.e.name)
on('炼气','PlayPhaseEnd',(r,p,d)=>d.executor===p&&!drops(r,p).length&&!history(r,Damage,x=>x.from===p).length,field)
const weaponRange={zhugeliannu:1,cixiongshuanggujian:2,qinggangjian:2,hanbingjian:2,zhangbashemao:3,zhuqueyushan:4,guanshifu:3,qilingong:5,wuliujian:2,sanjianliangrendao:3,qinglongyanyuedao:3,fangtianhuaji:4}
active('流星',(r,p)=>canDiscard(p).some(isWeapon),async(a,r,p)=>{
    const [w]=await a.cards(canDiscard(p).filter(isWeapon))
    if(!w)return false
    const n=Math.min(a.all.length,weaponRange[w.name]||1)
    const ts=await a.many(a.all,n,'选择 '+n+' 名角色',n)
    await a.drop([w])
    for(const t of ts)await a.hit(t)
},'L')
on('诛天','CauseDamage1',(r,p,d)=>d.from===p&&d.channel?.name==='sha',async(a,r,p,d)=>{
    if(!await a.cost(1,p,canDiscard(p).filter(isWeapon),'弃武器，否则受到无来源伤害',true))await a.hit(p,1,0,null)
    d.number++
})
on('链接','MoveCardAfter2',(r,p,d)=>r.currentTurn&&d.has_lose(p,'h')&&!hand(p).length,(a,r,p)=>flag(r,p,'link'),'*')
on('链接','BeOffset',(r,p,d)=>sha(d)&&target(d)===p,(a,r,p)=>flag(r,p,'link'),'*')
on('链接','TurnEnd',(r,p,d)=>d.player!==p&&d.player.alive&&turns(r,p,'link'),async(a,r,p,d)=>{
    const t=d.player
    if(await a.issue(t))return
    if(own(t).length&&await a.opt(['获得其一张牌','对其使用杀'])===0)await a.take(t)
    else await a.use('sha',[t])
})
on('黑暗','EntryDying',same,async(a,r,p)=>{
    await a.heal(p,1-p.hp)
    if(!a.turn)return
    a.turn.phases=a.turn.phases.filter(x=>x.phase===Phase.End)
    if(a.phase&&a.phase.phase!==Phase.End)await a.phase.end()
    await moreTurn(a)
},'L')
state('死眼',{tag:[Tag.Lock],[S.TargetMod_PassDistanceCheck](p,c){return p===this.player&&c.name==='sha'}})
on('死眼','UseCardEnd1',(r,p,d)=>pool(r,p,d)&&d.card.name==='jiu'&&p.hp>0,(a,r,p)=>{
    p.setProperty('jiuState',0);p.setMark('__jiu_times',1);flag(r,p,'aim')
},'!')
on('死眼','CardBeUse',(r,p,d)=>d.from===p&&sha(d)&&turns(r,p,'aim'),(a,r,p,d)=>{noResponse(r,d);flag(r,p,'aim',false)},'!')
state('肺痨',{tag:[Tag.Lock],[S.Skill_Invalidity](effect){return effect.player===this.player&&effect.name===byName.get('救赎')&&this.player.hp>2}})
on('救赎','InflictDamaged',(r,p,d)=>p===d.to&&p.hp<=2&&d.from?.alive,async(a,r,p,d)=>{
    const t=d.from, friends=allies(r,p)
    if(friends.length&&await a.opt(['令同势力角色摸牌','压低来源体力'])===0){
        const x=await a.one(friends);await a.draw(x,Math.min(5,hand(t).length)-hand(x).length)
    }else{
        await a.hp(t,t.hp-p.hp)
        if(!p.deputy||await a.opt(['失去一点体力','更换副将并授予死眼'])===0)await a.hp()
        else if(await replaceDeputy(a,p))await a.add(await a.one(a.other),byName.get('死眼'))
    }
})
on('当先','Opened',(r,p,d,e)=>show(e,p,d)&&!memo(p).first,async(a,r,p)=>{
    memo(p).first=true;await a.add(p,'wars.mark.xianqu')
},'!')
on('当先','TurnStarted',same,(a,r,p,d)=>d.phases.unshift({phase:Phase.Play,executor:p,isExtra:true}),'!')
on('精策','UseCardEnd1',(r,p,d)=>pool(r,p,d)&&history(r,Use,x=>x.from===p,ph(r)).length===p.hp&&others(r,p).some(t=>!friend(p,t)),async(a,r,p)=>{
    if(!await a.issue(await a.one(a.other.filter(t=>!friend(p,t)))))await a.draw(p,2)
})
active('安恤',(r,p)=>new Set(others(r,p).map(t=>hand(t).length)).size>1,async(a,r,p)=>{
    const x=await a.one(a.other)
    const y=await a.one(a.other.filter(t=>hand(t).length!==hand(x).length))
    if(!x||!y)return false
    const [lo,hi]=[x,y].sort((l,h)=>hand(l).length-hand(h).length)
    await a.give(await a.cards(hand(hi),1,1,'交给手牌较少者',hi),lo,hi)
    if(hand(lo).length===hand(hi).length){
        if(p.losshp&&await a.opt(['摸一张牌','回复体力'])===1)await a.heal()
        else await a.draw()
    }
})
on('伐柔','DyingEnd',(r,p,d)=>p!==d.player&&d.player.hp>0&&(friend(p,r.currentTurn?.player)||friend(p,d.getDamage()?.from)),async(a,r,p,d)=>{
    if(!await a.cost(2,p,hand(p),'弃两张手牌，否则失去一点体力',true))await a.hp()
    await a.hit(d.player)
},'T')
const emperor='xietianziyilingzhuhou'
function reclaimed(r,d){return d.getCards((m,c)=>c.name===emperor&&c.area===r.discardArea)}
on('忠节','MoveCardAfter2',(r,p,d)=>!p.inturn&&reclaimed(r,d).length,async(a,r,p,d)=>{
    if(!await a.cost(1,p,hand(p).filter(c=>c.suit===2),'弃红桃手牌，否则失去体力',true))await a.hp()
    await a.obtain(reclaimed(r,d))
})
on('忠节','CardBeUse',(r,p,d)=>p===d.from&&d.card.name===emperor&&!p.isBigKingdom(),async(a,r,p)=>{
    for(const t of allies(r,p))await a.draw(t)
},'!')
function consecutive(r,p,d){
    if(!Array.isArray(d.targets))return []
    const prev=history(r,Use,x=>x.from===p&&x!==d).at(-1)
    return others(r,p).filter(t=>d.targets.includes(t)&&prev?.targets.includes(t))
}
on('错玉','CardBeUse',(r,p,d)=>d.from===p&&canDiscard(p).length&&consecutive(r,p,d).length,async(a,r,p,d)=>{
    const t=await a.one(consecutive(r,p,d))
    if(!t||!await a.cost())return false
    await a.hit(t)
},'T')
on('封存','InflictDamaged',(r,p,d)=>p===d.to&&d.from&&p.hp>0&&ally(r,p,d.from).some(t=>hand(t).length),async(a,r,p,d)=>{
    const shown=[]
    for(const t of await a.many(ally(r,p,d.from).filter(t=>hand(t).length),p.hp)){
        const [card]=await a.cards(hand(t),1,1,'展示一张手牌',t)
        if(card){await a.reveal([card],t);shown.push({t,card})}
    }
    const before=hand(p)
    for(const {t,card} of shown)if(hand(t).includes(card)){
        const cards=await a.cards(before.filter(c=>hand(p).includes(c)),1,1,'交换'+t.username+'展示的牌',p,true)
        if(cards.length){await a.give(cards,t);await a.give([card],p,t)}
    }
})
on('谮毁','CauseDamage1',(r,p,d)=>d.from?.gender===Gender.Male&&(hand(p).length>=2||own(p).some(c=>c.type===3)),async(a,r,p,d)=>{
    const t=await a.one(a.all.filter(t=>t!==p&&t.hp===Math.max(...a.all.map(x=>x.hp))))
    if(!t)return false
    let cards=await a.cards(own(p).filter(c=>c.type===3),1,1,'交出装备牌，否则交两张手牌',p,hand(p).length>=2)
    if(!cards.length)cards=await a.cards(hand(p),2)
    if(cards.length){await a.give(cards,t);d.number++}
})
on('谮毁','RecoverHpAfter',(r,p,d)=>d.player.gender===Gender.Female&&(hand(p).length>=2||own(p).some(isWeapon)),async(a,r,p,d)=>{
    if(await a.cost(1,p,own(p).filter(isWeapon),'弃武器，或取消后弃两张手牌',true)||await a.cost(2,p,hand(p)))await a.hp(d.player)
})
active('弄权',always,async(a,r,p)=>{
    if(!await a.cost(2,p,hand(p),'弃两张手牌，否则失去体力',true))await a.hp()
    if(!p.alive)return
    const set=a.other.map(t=>({t,list:hand(t)}))
    for(const {t,list} of set)await a.reveal(list,t)
    const suit=await a.opt(suitNames,'弃置所选花色的全部展示手牌')+1
    for(const {t,list} of set)await a.drop(list.filter(c=>c.suit===suit&&hand(t).includes(c)),t)
})
on('狩猎','AssignTargeted',(r,p,d)=>d.from===p&&sha(d)&&d.card.color===1&&target(d).hp<p.hp&&canDiscard(target(d)).length,
    (a,r,p,d)=>a.cost(1,target(d)),'!')
view('断空','sha',(r,p)=>own(p).filter(c=>c.name==='sha'),(r,p)=>!inPhase(r,p,'dk'),'P',()=>({attr:[2]}),
    (a,r,p)=>phaseFlag(r,p,'dk'))
on('断空','UseCardEnd1',(r,p,d)=>d.from===p&&d.card.custom.kele==='断空',async(a,r,p,d)=>{
    if(hits(r,d).length){phaseFlag(r,p,'dk',false);bonus(p,'__sha_times',-1)}
    else{await a.draw();await a.hit(p,1,0,d.targets[0]||null)}
},'*')
on('处决','ChooseTarget',(r,p,d)=>d.from===p&&sha(d),async(a,r,p,d)=>{
    for(const t of inRange(r,p))if(!d.targets.includes(t))d.addTarget(t)
    const n=d.targets.length
    memo(d).execute=n
    if(await a.yes('失去'+n+'点体力令此【杀】不可响应？')){await a.hp(p,n);noResponse(r,d)}
},'L')
on('处决','UseCardEnd1',(r,p,d)=>d.from===p&&memo(d).execute&&!hits(r,d).length,(a,r,p,d)=>a.draw(p,memo(d).execute),'*')
on('自守','DrawPhaseStarted',actual,async(a,r,p,d)=>{
    const x=Math.min(5,a.all.filter(t=>t.isNoneKingdom()).length)
    const n=new Set(a.all.filter(t=>!t.isNoneKingdom()).map(t=>t.isYexinjia()?t.playerId:t.kingdom)).size
    d.ratedDrawnum=await a.opt(['共摸'+x+'张','额外摸'+n+'张'])===0?x:d.ratedDrawnum+n
    p.setMark('kele_zishou',true)
})
on('自守','TurnEnded',same,(a,r,p)=>p.removeMark('kele_zishou'),'*')
state('自守',{[S.Prohibit_UseCard](from,c,t){return from===this.player&&t&&t!==from&&from.phase===Phase.Play&&from.hasMark('kele_zishou')}})
state('宗室',{tag:[Tag.Lock],[S.MaxHand_Correct](p){if(p===this.player)return Math.min(3,equip(p).length)}})
on('英才','JudgeResult1',(r,p,d)=>d.card?.color===1,async(a,r,p,d)=>{
    await a.obtain([d.card])
    const [card]=await r.getNCards(1)
    if(card){
        await r.moveCards({source:d,reason:'judge',move_datas:[{cards:[card],toArea:r.processingArea,reason:Move.Judge}]})
        await d.setCard(card)
    }
},'T')
state('豆萁',{tag:[Tag.Lock],[S.Prohibit_UseCard](from,c,t){return t===this.player&&c.name==='tao'&&t.indying&&!t.skip}})
on('豆萁','BecomeTarget',(r,p,d)=>target(d)===p&&p.skip&&['sha','juedou'].includes(d.card.name),(a,r,p,d)=>d.cancleCurrent(),'!')
on('诗赋','EntryDying',same,async(a,r,p)=>{
    const cards=await a.top(7)
    const pass=new Set(cards.map(c=>c.number)).size<cards.length
    await a.clear(cards)
    if(pass){await a.heal();if(!p.skip)await a.turnOver();await a.add(p,'wars.zhenji.luoshen')}
},'L')
on('瞬避','KelePhaseSkipped',(r,p,d)=>p===d.executor&&hand(p).some(c=>c.name==='sha'),async(a,r,p)=>{
    const t=await a.one(a.other,'选择无距离限制的【杀】的目标',p,true)
    if(t)await askSha(a,p,t,true)
})
on('回击','UseCardEnd1',(r,p,d)=>sha(d)&&d.targets.includes(p)&&!hits(r,d).length&&live(r,d.card.subcards).length,async(a,r,p,d)=>{
    const cards=live(r,d.card.subcards)
    await a.obtain(cards)
    const t=d.from
    if(t.alive&&r.getSiege(p).some(s=>s.target===p&&s.from.includes(t))&&!t.hasJudgeCard('lebusishu')&&await a.yes('将此牌当乐不思蜀对围攻者使用？'))await a.use('lebusishu',[t],cards)
})
active('陷阵',(r,p)=>duelists(r,p).length,async(a,r,p)=>{
    const to=await a.one(duelists(r,p))
    const duel=await a.duel(to);if(!duel)return false
    p.setMark('kele_trap',duel.win===p?to.playerId:'lost')
})
on('陷阵','TurnEnded',(r,p,d)=>p===d.player&&p.hasMark('kele_trap'),(a,r,p)=>p.removeMark('kele_trap'),'*')
state('陷阵',{
    [S.TargetMod_PassDistanceCheck](p,c,t){return this.player===p&&t&&p.getMark('kele_trap')===t.playerId},
    [S.TargetMod_PassTimeCheck](p,c,t){return this.player===p&&t&&p.getMark('kele_trap')===t.playerId},
    [S.Prohibit_UseCard](p,c){return this.player===p&&p.getMark('kele_trap')==='lost'&&c.name==='sha'}
})
on('至微','Opened',(r,p,d,e)=>show(e,p,d),async(a,r,p)=>{memo(p).link=await a.one(a.other)},'!')
on('至微','CauseDamaged',(r,p,d)=>d.from&&d.from===memo(p).link,a=>a.draw(),'!')
on('至微','InflictDamaged',(r,p,d)=>d.to===memo(p).link&&canDiscard(p).length,a=>a.cost(),'!')
on('至微','MoveCardAfter2',(r,p,d)=>memo(p).link?.alive&&p.phase===Phase.Drop&&discarded(d,p).length,
    (a,r,p,d)=>a.obtain(live(r,discarded(d,p)),memo(p).link),'!')
view('椎锋','juedou',()=>[],(r,p)=>p.hp>0&&(inPhase(r,p,'zf')||0)<2,'P0',undefined,async(a,r,p)=>{
    phaseFlag(r,p,'zf',(inPhase(r,p,'zf')||0)+1);await a.hp()
})
on('椎锋','InflictDamage1',(r,p,d)=>d.to===p&&d.channel?.custom.kele==='椎锋',async(a,r,p,d)=>{phaseFlag(r,p,'zf',2);await d.prevent()},'*')
for(const n of ['sha','jiu'])view('冲坚',n,(r,p)=>own(p).filter(c=>c.type===3),always)
state('冲坚',{[S.TargetMod_PassDistanceCheck](p,c){return this.isOwner(p)&&c.name==='sha'&&c.custom.kele==='冲坚'}})
on('冲坚','CauseDamaged',(r,p,d)=>d.from===p&&d.channel?.custom.kele==='冲坚'&&equip(d.to).length,
    (a,r,p,d)=>a.take(d.to,equip(d.to),d.number),'*')
view('剑歌','sha',(r,p)=>own(p).filter(c=>c.type!==1),(r,p)=>!turns(r,p,'jg'),'R',undefined,async(a,r,p)=>{
    flag(r,p,'jg');if(!p.inturn)await a.draw()
})
const song=function(this:any,p,c){return this.isOwner(p)&&c.custom.kele==='剑歌'}
state('剑歌',{[S.TargetMod_PassTimeCheck]:song,[S.TargetMod_PassDistanceCheck]:song,[S.TargetMod_PassCountingTime]:song})
on('侠望','InflictDamaged',(r,p,d)=>d.from?.alive&&d.from!==p&&d.channel?.color===2&&(p===d.to||p.distanceTo(d.to)<=1)&&p.rangeOf(d.from)&&hand(p).some(c=>c.name==='sha'),async(a,r,p,d)=>{
    const use=await askSha(a,p,d.from)
    if(use&&hits(r,use).length)await a.phase?.end()
})
active('良助',(r,p)=>canDiscard(p).length&&others(r,p).some(t=>equip(t).length),async(a,r,p)=>{
    const t=await a.one(a.other.filter(x=>equip(x).length))
    if(!await a.cost())return false
    await a.take(t,equip(t))
    const choice=await a.opt(['回复一点体力','摸两张牌','视为使用杀'],'选择一项',t)
    if(!choice)await a.heal(t)
    if(choice===1)await a.draw(t,2)
    if(choice===2){const u=await a.one(inRange(r,t),'选择杀的目标',t);if(u)await a.use('sha',[u],[],{},t)}
})
on('骑射','MoveCardAfter2',(r,p,d)=>d.has_lose(p,'e')&&r.playerAlives.some(t=>area(t).length),async(a,r,p,d)=>{
    for(const card of lost(d,p,'e')){
        const t=await a.one(a.all.filter(x=>area(x).length),'弃置场上一张牌',p,true)
        if(t)await a.take(t,area(t),1,p,true)
    }
})
active('谲计',(r,p)=>hand(p).length,async(a,r,p)=>{
    const t=await a.one(a.other),cards=await a.cards(hand(p))
    await a.give(cards,t)
    if(!await a.yes('令对方交牌或受伤？'))return
    const give=await a.cards(own(t).filter(c=>!cards.includes(c)),1,1,'交一张其他牌，否则受到伤害',t,true)
    if(give.length)await a.give(give,p,t);else await a.hit(t)
})
on('奔臣','InflictDamaged',(r,p,d)=>p===d.to&&d.from?.alive,async(a,r,p,d)=>{
    if(own(d.from).length&&await a.opt(['来源摸牌并暂时同势力','弃置来源一张牌'])===1)await a.take(d.from,own(d.from),1,p,true)
    else{await a.draw(d.from);memo(p).oldKingdom??=p.kingdom;await changeFaction(a,p,d.from)}
})
on('奔臣','TurnStart',(r,p,d)=>p===d.player&&memo(p).oldKingdom,async(a,r,p)=>{
    const old=memo(p).oldKingdom;delete memo(p).oldKingdom
    await changeFaction(a,p,{kingdom:old})
},'*')


on('再生','ReadyPhaseStarted',actual,(a,r,p)=>flag(r,p,'savedHp',p.hp),'!')
on('再生','PlayPhaseStarted',actual,(a,r,p)=>{
    phaseFlag(r,p,'restoreHp',turns(r,p,'savedHp')??p.hp);p.changeHp(p.maxhp)
},'!')
on('再生','PlayPhaseEnd',(r,p,d)=>d.executor===p&&inPhase(r,p,'restoreHp')!=null,(a,r,p)=>{
    p.changeHp(Math.max(1,inPhase(r,p,'restoreHp')))
},'!')
active('赫子',(r,p)=>duelists(r,p).length,async(a,r,p)=>{
    const res=await a.duel(await a.one(duelists(r,p)))
    if(!res||res.win===p)return false
    await a.hit(p)
})
on('互食','PindianResulted',always,(a,r,p,d)=>{
    const rec=memo(a.turn)
    const losers=rec.losers??=new Set()
    for(const t of d.lose)losers.add(t)
    if(p.phase===Phase.Play&&d.cards.has(p))flag(r,p,'duels',(turns(r,p,'duels')||0)+1)
},'*')
on('互食','TurnEnd',(r,p)=>memo(r.currentTurn).losers?.size||turns(r,p,'duels')>=3,async(a,r,p)=>{
    for(const t of memo(a.turn).losers??[])await a.draw(t)
    if(turns(r,p,'duels')>=3){
        const t=await a.one(reg(r,p),'回复体力或更换副将',p,true)
        if(t){if(await a.opt(['回复一点体力','更换副将'])===1)await replaceDeputy(a,t);else await a.heal(t)}
    }
},'!')
view('龙裔',basic,(r,p)=>hand(p),(r,p)=>!turns(r,p,'blood'),'RA',undefined,(a,r,p)=>flag(r,p,'blood'))
on('龙裔','CardBeUse CardBePlay',(r,p,d)=>d.from===p&&d.card?.custom.kele==='龙裔',async(a,r,p,d)=>{
    if(d.card.subcards.some(c=>c.type===3))noResponse(r,d)
    if(d.card.subcards.some(scroll))await a.draw()
},'*')
on('阵绝','TurnEnd',(r,p,d)=>!hand(p).length&&d.player.alive,async(a,r,p,d)=>{
    const t=d.player
    if(!await a.cost(1,t,own(t),'弃牌，否则令对方摸一张',true))await a.draw()
})
on('音律','InflictDamaged',(r,p,d)=>suffering(r,p,d)&&hand(p).length&&d.from?.alive,async(a,r,p,d)=>{
    await a.reveal(hand(p))
    const cards=await a.cards(hand(p).filter(c=>c.color===2),1,hand(p).length,'弃置黑色手牌',p,true)
    if(!cards.length)return
    await a.drop(cards)
    if(!await a.cost(cards.length,d.from,own(d.from),'弃等量的牌，否则令其回复一点体力',true))await a.heal()
})
on('哀婉','MoveCardAfter2',(r,p,d)=>live(r,discarded(d,p,'h')).length,async(a,r,p,d)=>{
    await a.obtain(await a.cards(live(r,discarded(d,p,'h'))))
},'T')
active('称臣',(r,p)=>canDiscard(p).length&&others(r,p).some(t=>hand(t).length>=hand(p).length),async(a,r,p)=>{
    const t=await a.one(a.other.filter(t=>hand(t).length>=hand(p).length))
    if(!await a.cost())return false
    if(await a.opt(['令其摸两张并对你使用杀','令其弃一张并可与你拼点'],'请选择',t)===0){
        await a.draw(p,2);await askSha(a,p,t)
    }else{
        await a.cost();if(duelists(r,p).includes(t)&&await a.yes('是否拼点？'))await a.duel(t)
    }
})
on('吴王','PindianResulted',(r,p,d)=>d.win===p,async(a,r,p,d)=>{
    const t=d.from===p?d.current:d.from
    switch(d.cards.get(p).suit){
        case 1:await a.cost(1,t);break
        case 2:await a.hit(t,1,2);break
        case 3:await a.obtain(live(r,[d.cards.get(t)]));break
        case 4:await a.draw();break
    }
})
on('义烈','InflictDamaged',(r,p,d)=>p===d.to&&d.from?.alive&&p!==d.from,async(a,r,p,d)=>{
    await a.draw(await a.one(reg(r,p)))
    if(await a.cost())await a.use('sha',[d.from])
})
active('藏玺',(r,p)=>cardsOnTable(r,'yuxi').some(c=>!equip(p).includes(c)),async(a,r,p)=>{
    const jade=cardsOnTable(r,'yuxi').find(c=>!equip(p).includes(c))
    await a.drop(own(p))
    if(jade)await a.obtain([jade])
},'+')
on('藏玺','BecomeTarget',(r,p,d)=>d.card.name==='zhijizhibi'&&target(d)===p&&!cardsOnTable(r,'yuxi').length,
    (a,r,p,d)=>d.cancleCurrent(),'!')
active('藏玺',(r,p)=>own(p).some(c=>c.name==='yuxi'),async(a,r,p)=>{
    const ts=await a.many(a.other,a.other.length,'选择火烧连营的目标')
    if(ts.length)await a.use('huoshaolianying',ts,[own(p).find(c=>c.name==='yuxi')])
},'+')
on('藏玺','CardBeUse',(r,p,d)=>d.from===p&&d.card?.custom.kele==='藏玺',(a,r,p,d)=>noResponse(r,d),'*')
on('虚降','InflictDamaged',(r,p,d)=>d.to===p&&d.from?.alive,async(a,r,p,d)=>{
    await a.draw(d.from)
    d.from.setMark('kele_surrender',p.playerId)
})
on('虚降','TurnEnded',(r,p)=>r.players.some(t=>t.getMark('kele_surrender')===p.playerId),
    (a,r,p)=>r.players.filter(t=>t.getMark('kele_surrender')===p.playerId).forEach(t=>t.removeMark('kele_surrender')),'*')
state('虚降',{[S.Prohibit_UseCard](from,c,t){return from.getMark('kele_surrender')===this.player.playerId&&t?.playerId&&friend(this.player,t)}})
active('扶蜀',(r,p)=>r.playerAlives.some(t=>!t.isNoneKingdom()),async(a,r,p)=>{
    const fs=Array.from(new Set<string>(a.all.filter(t=>!t.isNoneKingdom()).map(t=>t.kingdom)))
    const f=fs[await a.opt(fs.map(k=>sgs.getTranslation(k)),'选择势力')]
    const ts=a.all.filter(t=>t.kingdom===f)
    r.sortResponse(ts)
    for(const t of ts)if(t.alive&&t.next&&t.next!==t)await a.hit(t.next,1,0,t)
},'L')
state('追击',{tag:[Tag.Lock],[S.Distance_Fixed](p,t){if(this.isOwner(p)&&p.hp>=t.hp)return 1}})
on('誓仇','ChooseTarget',(r,p,d)=>sha(d)&&p===d.from&&p.losshp>0&&others(r,p).some(t=>!d.targets.includes(t)),async(a,r,p,d)=>{
    const ts=await a.many(a.other.filter(t=>!d.targets.includes(t)&&!r.getStates(S.Prohibit_UseCard,[p,d.card,t,a.e.name]).some(Boolean)),p.losshp)
    if(ts.length){memo(d).chou=true;ts.forEach(t=>d.addTarget(t))}
})
on('誓仇','UseCardEnd1',(r,p,d)=>d.from===p&&memo(d).chou&&!hits(r,d).length,(a,r,p,d)=>a.obtain(live(r,d.card.subcards)),'*')
active('火球',(r,p)=>hand(p).some(c=>c.color===1),async(a,r,p,d)=>{
    if(!await a.cost(1,p,hand(p).filter(c=>c.color===1)))return false
    const direction=await a.opt(['下家方向','上家方向'])?'prev':'next'
    const visited=new Set([p])
    let t=p[direction]
    while(t?.alive&&!visited.has(t)){
        visited.add(t)
        const dodge=await r.needPlayCard({...a.base,from:t,cards:['shan'],reqOptions:{canCancle:true,prompt:'打出一张闪，否则受到火焰伤害'}})
        if(!dodge){await a.hit(t,1,1);break}
        t=t[direction]
    }
})
const transfer=(r,p)=>others(r,p).filter(t=>p.judgeCards.every(c=>!t.hasJudgeCard(c.name)))
on('混沌','JudgePhaseStarted',(r,p,d)=>d.executor===p&&p.judgeCards.length&&transfer(r,p).length,async(a,r,p)=>{
    const t=await a.one(transfer(r,p))
    if(!t)return
    await a.turn.skipPhase(Phase.Draw)
    await r.moveCards({...a.base,move_datas:p.judgeCards.map(v=>({cards:v.subcards.slice(),toArea:t.judgeArea,viewas:v.vdata,reason:Move.PutTo}))})
})
on('炽热','JudgeResulted1',(r,p,d)=>p!==d.player&&hand(p).length,async(a,r,p,d)=>{
    for(const card of hand(p).slice()){
        if(!d.player.alive||!p.alive||!hand(p).includes(card))break
        if(!await a.use('sha',[d.player],[card]))break
    }
},'L')
active('业障',always,async(a,r,p)=>{
    const n=reg(r,p).length
    const max=Math.max(...a.other.map(t=>t.hp))
    phaseFlag(r,p,'ye',a.other.filter(t=>friend(p,t)||t.hp===max))
    p.setMark('kele_extra',n)
    memo(p).dance=true
    await a.hp(p,n)
},'HL')
state('业障',{tag:[Tag.Head],[S.TargetMod_CorrectTime](p,c){if(this.isOwner(p)&&c.name==='sha')return p.getMark('kele_extra')||0}})
on('业障','PlayPhaseEnd',(r,p,d)=>d.executor===p&&inPhase(r,p,'ye'),async(a,r,p,d)=>{
    p.removeMark('kele_extra')
    if(!history(r,DieEvent,x=>x.killer===p&&inPhase(r,p,'ye').includes(x.player),d).length){
        p.setProperty('kingdom','ye_'+p.kingdom);await r.changeMaxHp({...a.base,player:p,number:1})
    }
},'H*')
for(const n of ['shunshouqianyang','yuanjiaojingong'])view('风轮',n,(r,p)=>canDiscard(p),
    (r,p)=>canDiscard(p).length>=2&&(inPhase(r,p,'wind')||0)<2,'DP2',undefined,(a,r,p)=>phaseFlag(r,p,'wind',(inPhase(r,p,'wind')||0)+1))
on('灭苦','NeedPlayCard1 NeedUseCard1',(r,p,d)=>d.from===p&&p.hp<=Math.floor(p.maxhp/2)&&d.reason!=='playphase'&&d.has('shan'),async a=>{await a.draw();await a.cost()},'!')
active('傩舞',(r,p)=>memo(p).dance&&inRange(r,p).some(t=>!friend(p,t)),async(a,r,p)=>{
    if(!await a.cost(1,p,canDiscard(p).filter(isWeapon),'弃置武器，否则失去一点体力',true))await a.hp()
    if(!p.alive)return
    const ts=inRange(r,p).filter(t=>!friend(p,t))
    const use=await a.use('sha',ts)
    return new Set(hits(r,use).map(d=>d.to)).size<2
})
on('睡觉','PlayPhaseStart',(r,p,d)=>p===d.executor&&hand(p).length,async(a,r,p)=>{
    const cards=await a.cards(hand(p),1,2,'交出一到两张手牌')
    if(!cards.length)return false
    await a.give(cards,await a.one(a.other));await a.heal()
    await a.turn.skipPhase([Phase.Play,Phase.Drop])
})
on('横财','ReadyPhaseStarted',actual,async(a,r,p)=>{
    const judge=await a.judge()
    if(judge.card?.color===1&&free(r,judge.card))await a.obtain([judge.card])
})
active('天帝',always,async(a,r,p)=>{phaseFlag(r,p,'lord');await a.draw(p,3)},'L')
on('天帝','CauseDamage1',(r,p,d)=>d.from===p&&d.channel?.name==='sha'&&p.phase===Phase.Play&&inPhase(r,p,'lord'),
    (a,r,p,d)=>d.number++,'*')
on('神威','BeEffect',(r,p,d,e)=>p.phase===Phase.Play&&d.context?.from===p&&d.use_skill?.skill&&d.use_skill?.skill!==e.skill,
    (a,r,p)=>phaseFlag(r,p,'armed'),'*')
on('神威','CardBeUse',(r,p,d)=>d.from===p&&p.phase===Phase.Play,(a,r,p,d)=>{
    memo(d.card).charged=!!inPhase(r,p,'armed');phaseFlag(r,p,'armed',scroll(d.card))
},'*')
on('神威','CauseDamage1',(r,p,d)=>d.from===p&&p.phase===Phase.Play&&d.channel&&memo(d.channel).charged&&(inPhase(r,p,'rolls')||0)<3,async(a,r,p,d)=>{
    memo(d.channel).charged=false;phaseFlag(r,p,'rolls',(inPhase(r,p,'rolls')||0)+1)
    if((await a.judge()).result?.color===1)d.number++
})
on('护身','BeCost KeleTargeted',(r,p,d)=>d.use_skill?.skill&&d.context?.targets?.includes(p)&&d.context.from!==p&&duelists(r,p).includes(d.context.from),async(a,r,p,d)=>{
    if((await a.duel(d.context.from))?.win===p){
        d.context.targets=d.context.targets.filter(t=>t!==p)
        if(!d.context.targets.length)d.context.kelePrevented=true
    }
},'!')
on('镇神','InflictDamage2',(r,p,d)=>d.number>=d.to.hp&&!memo(p)['protect'+d.to.playerId],async(a,r,p,d)=>{
    memo(p)['protect'+d.to.playerId]=true
    d.number--;await a.draw()
},'H')
on('气合','DamageStart',always,(a,r,p,d)=>{memo(d).start=d.number},'*')
on('气合','DamageEnd',(r,p,d)=>d.from?.alive&&d.from!==p&&area(d.from).length&&(d.number<memo(d).start||!history(r,Damage,x=>x===d).length),
    (a,r,p,d)=>a.take(d.from,area(d.from)),'T')
active('万变',(r,p)=>canDiscard(p).length,async(a,r,p)=>{
    const [c]=await a.cards(canDiscard(p));if(!c)return false
    await a.drop([c]);memo(p).shieldColor=c.color
},'L')
on('万变','TurnStart BeforeDeath',same,(a,r,p)=>{delete memo(p).shieldColor},'*')
on('万变','InflictDamage2',(r,p,d)=>memo(p).shieldColor&&d.channel?.color===memo(p).shieldColor,(a,r,p,d)=>d.number--,'*')
on('画斩','CauseDamage2 InflictDamage2',(r,p,d)=>(d.trigger==='CauseDamage2'?d.from===p:d.to===p)&&token(p,'附魔').length>=2,async(a,r,p,d)=>{
    const pile=token(p,'附魔')
    d.number+=(d.trigger==='CauseDamage2'?1:-1)*Math.floor(pile.length/2)
    await spend(a,p,'附魔',pile)
})
on('饕餮','PlayPhaseStarted',(r,p,d)=>actual(r,p,d)&&token(p,'附魔').length,async(a,r,p)=>{
    await a.obtain(await a.cards(token(p,'附魔')))
    p.setMark('附魔',token(p,'附魔').length,{visible:true})
},'D')
on('贪狼','MoveCardAfter2',(r,p,d)=>!p.inturn&&gained(d,p).some(c=>hand(p).includes(c)),async(a,r,p,d)=>{
    const available=gained(d,p).filter(c=>hand(p).includes(c))
    const picked=await a.cards(available,1,available.length,'将获得的牌置为附魔',p,true)
    if(picked.length)await save(a,p,'附魔',picked)
})
on('贪狼','UseCardEnd1',(r,p,d)=>d.from===p&&sha(d)&&!hits(r,d).length&&token(p,'附魔').length,
    (a,r,p)=>spend(a,p,'附魔',token(p,'附魔')),'!')
on('铁臂','EntryDying',same,async(a,r,p)=>{
    const suits=new Set(),helpers=[]
    const others=a.other.slice();r.sortResponse(others)
    for(const t of others){
        const list=await a.cards(canDiscard(t),1,own(t).length,'可弃牌协助集齐三种花色',t,true)
        if(!list.length)continue
        await a.drop(list,t);helpers.push(t)
        list.forEach(c=>suits.add(c.suit))
        if(suits.size>=3){
            for(const ally of helpers)await a.draw(ally)
            await a.heal(p,2-p.hp);await a.turn?.end();await moreTurn(a);break
        }
    }
},'L')
on('踏破','CauseDamaged',(r,p,d)=>d.from===p&&p.phase===Phase.Play&&d.channel&&history(r,Use,u=>u.from===p,ph(r))[2]?.card===d.channel&&own(d.to).length,
    (a,r,p,d)=>a.take(d.to),'D')
active('豪烈',(r,p)=>hand(p).length,async(a,r,p)=>{
    const cards=hand(p).slice(),n=cards.length
    await a.drop(cards)
    if(cards.some(c=>c.name==='shan'))p.setMark('kele_range',1)
    try{
        const ts=inRange(r,p)
        if(ts.length)await a.use('sha',ts,[],{custom:{dodgeCount:n}})
    }finally{p.removeMark('kele_range')}
},'L')
state('豪烈',{[S.Range_Correct](p){if(this.isOwner(p))return p.getMark('kele_range')||0}})


function seek(r,p,d){
    const ranks=token(p,'谋').map(c=>c.number)
    const resolved=d.reason==='process'&&(d.source instanceof Use||d.source instanceof PlayCardEvent)
    return d.move_datas.filter(m=>m.toArea===r.discardArea&&([Move.Use,Move.Play].includes(m.reason)||resolved&&m.reason===Move.PutTo))
        .flatMap(m=>m.cards).filter(c=>c.area===r.discardArea&&(c.type===1||c.subtype===21)&&!ranks.includes(c.number))
}
on('寻谋','MoveCardAfter2',(r,p,d)=>seek(r,p,d).length,async(a,r,p,d)=>{
    const cards=await a.cards(seek(r,p,d))
    if(cards.length)await save(a,p,'谋',cards)
})
on('寻谋','CardBeUse',(r,p,d)=>p===d.from&&token(p,'谋').some(c=>c.number===d.card.number),async(a,r,p,d)=>{
    await spend(a,p,'谋',token(p,'谋').filter(c=>c.number===d.card.number));await a.draw()
},'!')
function aceChoices(r,p,d){
    const choices=[]
    const cards=own(p).filter(c=>c.number>0)
    const pile=token(p,'谋').filter(c=>d.has(c.name))
    const max=Math.max(...pile.map(c=>c.number))
    function search(i,sum,paid){
        if(sum>max)return
        if(paid.length>=2)for(const c of pile)if(c.number===sum)
            choices.push({name:c.name,number:sum,ids:paid.map(t=>t.id)})
        for(let j=i;j<cards.length;j++)if(cards[j].number+sum<=max)search(j+1,sum+cards[j].number,[...paid,cards[j]])
    }
    search(0,0,[])
    return choices
}
function ace(skill){
    skill.addEffect(sgs.TriggerEffect({
        trigger:['NeedUseCard3','NeedPlayCard3'],auto_log:1,
        can_trigger(r,p,d){return this.isOwner(p)&&p===d.from&&!turns(r,p,'ace')&&token(p,'谋').length&&aceChoices(r,p,d).length>0},
        context(r,p,d){return {choices:aceChoices(r,p,d)}},
        getSelectors(r,c){return {skill_cost:()=>{
            const choices=c.choices.map(({name,number,ids})=>{
                const v=r.createVirtualCard(name,r.getCards(ids),{number},true,false)
                v.custom.method=1;v.custom.kele='王牌'
                return v.vdata
            })
            return {selectors:{card:r.createChooseVCard({step:1,count:1,selectable:choices,
                onChange(type,item){if(type==='add')this._use_or_play_vcard=r.createVirtualCardByData(item,false,false)}
            })},options:{canCancle:true,showMainButtons:true,prompt:'王牌 · 选择转化组合'}}
        }}},
        async effect(r,d,c){flag(r,c.from,'ace')}
    } as any))
}
on('王牌','UseCardEnd1 PlayCardEnd',(r,p,d)=>d.from===p&&d.card?.custom.kele==='王牌'&&[1,11,12,13].includes(d.card.number),field)
on('轻食','TurnEnd',(r,p,d)=>d.player.alive&&hand(d.player).length>d.player.hp,async(a,r,p,d)=>{
    const t=d.player
    const cards=await a.cards(hand(t),1,1,'选择一张手牌展示',p,false,t===p?undefined:t)
    await a.reveal(cards,t)
    const to=await a.one(others(r,t))
    if(!to)return
    await a.give(cards,to,t)
    if(to.hp===Math.min(...a.all.map(x=>x.hp)))await a.heal(to)
})
on('食用','CauseDamaged',(r,p,d)=>d.from&&friend(p,d.from),async(a,r,p,d)=>{
    d.from.setMark('kele_food',1)
    await a.obtain(live(r,components(r,d.channel)))
},'T')
state('食用',{[S.MaxHand_Correct](p){return p.getMark('kele_food')||0}})
on('食用','TurnEnded',(r)=>r.players.some(t=>t.hasMark('kele_food')),(a,r)=>r.players.forEach(t=>t.removeMark('kele_food')),'*')
on('水息','PlayPhaseStarted',(r,p,d)=>d.executor!==p&&hand(p).length,async(a,r,p,d)=>{
    if(!await a.cost(1,p,hand(p)))return false
    const t=d.executor
    const cards=await a.cards(own(t),1,1,'交一张牌，否则本回合少用一张杀',t,true)
    if(cards.length)await a.give(cards,p,t);else t.setMark('kele_water',true)
})
state('水息',{[S.TargetMod_CorrectTime](p,c){if(c.name==='sha'&&p.hasMark('kele_water'))return -1}})
on('水息','TurnEnded',always,(a,r)=>r.players.filter(t=>t.hasMark('kele_water')).forEach(t=>t.removeMark('kele_water')),'*')
active('守心',(r,p)=>hand(p).length&&others(r,p).some(t=>hand(t).length),async(a,r,p)=>{
    const t=await a.one(a.other.filter(t=>hand(t).length))
    const [x]=await a.cards(hand(p)),[y]=await a.cards(hand(t),1,1,'展示一张手牌',t)
    if(!x||!y)return false
    await a.reveal([x]);await a.reveal([y],t)
    if(x.color===y.color)await a.take(t,own(t),1,p,true);else await a.draw()
})
on('神乐','EndPhaseStarted',(r,p,d)=>d.executor!==p&&history(r,DyingEvent,e=>e.player===p).length,async(a,r,p)=>{
    const cards=await a.top(3),reds=cards.filter(c=>c.color===1)
    await a.obtain(reds);await a.clear(cards)
    for(const t of await a.many(a.other,reds.length,'可选择至多'+reds.length+'名目标',1,p,true))await a.hit(t)
},'L')
active('契约',(r,p)=>hand(p).length,async(a,r,p)=>{
    const cards=await a.cards(hand(p),1,a.other.length,'弃置与目标数相同的手牌')
    const n=cards.length,ts=await a.many(a.other,n,'选择 '+n+' 名其他角色',n)
    if(!n||ts.length!==n)return false
    await a.drop(cards)
    for(const t of ts)if(t.alive){
        if(!area(t).length||await a.opt(['受到雷电伤害','令其弃你区域一张牌'],'请选择',t)===0)await a.hit(t,1,2)
        else await a.take(t,area(t),1,p,true)
    }
})
const isHarm=c=>['sha','juedou','huogong','huoshaolianying','nanmanruqin','wanjianqifa','shuiyanqijun','shandian'].includes(c.name)
on('守护','BecomeTarget',(r,p,d)=>r.aliveCount>=4&&target(d)!==p&&d.targets.length===1&&d.card.subtype===21&&isHarm(d.card)&&r.getQueue(p).includes(target(d))&&canDiscard(p).some(c=>c.color===1),
    async(a,r,p,d)=>{if(await a.cost(1,p,own(p).filter(c=>c.color===1)))await d.cancleCurrent()})
state('橡胶',{tag:[Tag.Lock],[S.TargetMod_PassDistanceCheck](p,c){return this.isOwner(p)&&isHarm(c)}})
on('橡胶','CauseDamage1',using,(a,r,p,d)=>{d.damageType=2},'!')
view('斗争','juedou',(r,p)=>hand(p).filter(scroll),(r,p)=>!inPhase(r,p,'fight'),'PA',undefined,(a,r,p)=>phaseFlag(r,p,'fight'))
on('斗争','CauseDamaged',(r,p,d)=>p===d.from&&d.channel?.custom.kele==='斗争',
    (a,r,p,d)=>a.draw(p,d.channel.subcards.length))

// 带伤害来源的临时防具失效沿用 V1 的青釭剑清理效果。
for(const name of ['陷阵','冲坚'])on(name,'AssignTargeted',(r,p,d)=>p===d.from&&sha(d)&&
    (name==='陷阵'?p.getMark('kele_trap')===target(d).playerId:d.card.custom.kele===name),async(a,r,p,d)=>{
    target(d).setMark('qinggangjian_invalidity',true)
    const e=await r.addEffect('qinggnagjian_end')
    e.setData('qinggangjian_data',d);e.setData('qinggangjian_target',d.current)
},'*')
const wineId='diy.shared.jinjiu'
function wine(r,p){
    return r.skills.some(s=>s.name===byName.get('禁酒')&&s.player?.alive&&s.isOpen()&&friend(s.player,p)&&s.effects.some(e=>e.check()))
}
state('禁酒',{tag:[Tag.Lock],regard_skill(r,p){if(friend(p,this.player))return wineId},
    [S.Prohibit_UseCard](p,c){return c.name==='jiu'&&friend(p,this.player)}})
for(const n of ['sha','shan'])view('禁酒转化',n,(r,p)=>own(p).filter(c=>c.name==='jiu'),wine,'R')
import {bind,bindViews} from './kele-kit'
const hpCost={'灭刚':[Tag.Head,1],'业障':[Tag.Head,0.5],'镇神':[Tag.Head,0.5],'饕餮':[Tag.Deputy,0.5],'踏破':[Tag.Deputy,0.5]}
export function installKele(cards:any[]){
    const wineSkill=sgs.Skill({name:wineId})
    bindViews(wineSkill,'禁酒转化')
    sgs.SkillSetting(wineSkill,{name:'禁酒转化',desc:'将酒当杀或闪使用或打出。'})
    for(const c of cards){
        byName.set('@'+c.name,'diy.'+c.id)
        c.skills.forEach((id,i)=>byName.set(c.labels[i],id))
    }
    for(const c of cards)c.skills.forEach((id,i)=>{
        const label=c.labels[i]
        if(!id.startsWith('diy.')){
            if(!sgs.getSkill(id)?.effects.length)throw Error('缺少复用技能 '+id)
            return
        }
        const skill=sgs.Skill({name:id})
        bind(skill,label);bindViews(skill,label)
        if(label==='王牌')ace(skill)
        if(!skill.effects.length)throw Error('缺少尅乐技能 '+label)
        if(hpCost[label]){
            const [tag,yinyangCost]=hpCost[label]
            skill.addEffect(sgs.copy(sgs.common_rules.get('reduce_yinyangyu'),{tag:[tag,Tag.Secret],yinyangCost}))
        }
        sgs.SkillSetting(skill,{name:label,desc:c.descriptions[i]})
    })
}
