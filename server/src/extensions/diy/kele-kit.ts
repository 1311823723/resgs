// 共用 V1 的事件、选牌窗口和虚拟牌。注册表只保存行为，所有局内状态均随对象释放。
import { SkillTag as Tag, StateEffectType as State } from '../../core/skill/skill.types'
import { Phase } from '../../core/player/player.types'
import { Gender } from '../../core/general/general.type'
import { MoveCardReason as Move } from '../../core/room/room.types'
import { CardPut } from '../../core/card/card.types'
import { UseCardEvent } from '../../core/event/types/event.use'
import { DamageEvent } from '../../core/event/types/event.damage'
import { MoveCardEvent } from '../../core/event/types/event.move'
import { DyingEvent, DieEvent } from '../../core/event/types/event.die'
import { PindianEvent } from '../../core/event/types/event.pindian'
import { TurnEvent } from '../../core/event/types/event.turn'
import { UseSkillEvent } from '../../core/event/types/event.skill'
export {Tag,State,Phase,Gender,Move,CardPut,UseCardEvent,DamageEvent,MoveCardEvent,DyingEvent,DieEvent,PindianEvent,TurnEvent,UseSkillEvent}
type Fn=(...args:any[])=>any
type Rule={event:string, check:Fn, run:Fn, flags:string}
const rules=new Map<string,Rule[]>()
const states=new Map<string,any[]>()
export const byName=new Map<string,string>()
const buckets=new WeakMap<object,any>()
export function memo(owner:any){
    if(!owner)return {}
    if(!buckets.has(owner))buckets.set(owner,Object.create(null))
    return buckets.get(owner)
}
export function on(name:string,event:string,check:Fn,run:Fn,flags=''){
    if(!rules.has(name))rules.set(name,[])
    rules.get(name).push({event,check,run,flags})
}
export function state(name:string,fields:any){
    if(!states.has(name))states.set(name,[])
    states.get(name).push(fields)
}
export const active=(name:string,check:Fn,run:Fn,flags='')=>on(name,'PlayPhaseProceeding',check,run,flags)
export const hand=(p:any)=>p?.getHandCards()??[]
export const equip=(p:any)=>p?.getEquipCards()??[]
export const own=(p:any)=>hand(p).concat(equip(p))
export const area=(p:any)=>own(p).concat(p?.getJudgeCards()??[])
export const friend=(p:any,t:any)=>p===t||p.isSelfCamp(t)
export const others=(r:any,p:any)=>r.playerAlives.filter(t=>t!==p)
export const ph=(r:any)=>r.getCurrentPhase()
export const history=(r:any,T:any,f:Fn,period=r.currentTurn)=>period?r.getHistorys(T,f,period):[]
export const lost=(d:any,p:any,pos='he')=>d.getLoseDatas(p,pos).flatMap(m=>m.cards)
export const gained=(d:any,p:any)=>d.getObtainDatas(p).flatMap(m=>m.cards)
export const discarded=(d:any,p:any,pos='he')=>d.getLoseDatas(p,pos).filter(m=>m.reason===Move.DisCard).flatMap(m=>m.cards)
export const components=(r:any,c:any)=>c?.cardIds?r.getCards(c.cardIds):[]
export const free=(r:any,c:any)=>c?.area===r.discardArea||c?.area===r.processingArea
export const hits=(r:any,u:any)=>u?history(r,DamageEvent,d=>d.channel===u.card&&d.number>0,u):[]
export const target=(d:any)=>d.current?.target
export const isWeapon=(c:any)=>c.subtype===31
export const tags=(flags:string)=>[
    ['!',Tag.Lock],['L',Tag.Limit],['H',Tag.Head],['D',Tag.Deputy],['S',Tag.Secret]
].filter(([key])=>flags.includes(String(key))).map(([,value])=>value) as any[]
function selector(r:any,c:any){
    const {kind,count,prompt,optional,choices,rows}=c.kele
    const options:any={canCancle:!!optional,showMainButtons:kind!=='option'&&!rows,prompt,thinkPrompt:c.effect.name}
    let pick
    if(kind==='target'){
        const valid=new Set(c.targets)
        pick=r.createChoosePlayer({step:1,count,filter:item=>valid.has(item)})
    }else if(kind==='card'){
        const valid=new Set(c.cards)
        const config:any={step:1,count,selectable:c.cards.slice(),filter:item=>valid.has(item)}
        if(rows){
            const other=r.getPlayer(rows)
            config.selecte_type='rows'
            config.selectable=other.getAreaCards()
            config.data_rows=other.getCardsToArea('hej')
            config.windowOptions={title:prompt,prompt,timebar:r.responseTime}
        }
        pick=r.createChooseCard(config)
    }else pick=r.createChooseOptions({step:1,count:1,selectable:choices.slice()})
    return {selectors:{[kind]:pick},options}
}
const prevented=Symbol('护身')
export class Action{
    constructor(public r:any,public p:any,public d:any,public e:any,public label:string){}
    get base(){return {reason:this.e.name,source:this.d}}
    get turn(){return this.r.currentTurn}
    get phase(){return ph(this.r)}
    get other(){return others(this.r,this.p)}
    get all(){return this.r.playerAlives}
    get key(){return this.label+':'+this.p.playerId}
    get local(){return memo(this.p)}
    // 一部分自制技能在支付费用后才选人。此时补一次目标通知，不重跑发动和支付流程。
    private async targeted(list:any[],min:number){
        if(!list.some(t=>t!==this.p&&this.r.skills.some(s=>s.player===t&&s.name===byName.get('护身'))))return list
        const context={from:this.p,targets:list.slice()}
        const data=this.r.createEventData(UseSkillEvent,{use_skill:this.e,context,source:this.d,reason:this.e.name})
        await this.r.trigger('KeleTargeted',data,list.slice())
        if(context.targets.length<min)throw prevented
        return context.targets
    }
    async pick(kind:string,list:any[],prompt:string,min=1,max=min,chooser=this.p,optional=false,rows?:any){
        list=Array.from(new Set(list.filter(Boolean)))
        if(!chooser?.alive||!list.length||list.length<min||max<1)return []
        max=Math.min(max,list.length)
        if(min===list.length&&!optional)return kind==='target'?this.targeted(list,min):list.slice()
        const kele={kind,count:min===max?min:[min,max],prompt:this.label+' · '+prompt,optional,choices:kind==='option'?list:[],rows:rows?.playerId}
        const context={from:chooser,effect:this.e,kele,targets:kind==='target'?list:[],cards:kind==='card'?list:[]}
        const req=await this.r.doRequest({player:chooser,get_selectors:{selectorId:this.e.getSelectorName('pick'),context}})
        if(!req||req.result?.cancle)return []
        const got=this.r.getResult(req,kind).result
        const valid=Array.from(new Set<any>(got.filter(x=>list.includes(x))))
        const picked=valid.length<min||valid.length>max?(optional?[]:list.slice(0,min)):valid
        return kind==='target'&&picked.length?this.targeted(picked,min):picked
    }
    async one(list:any[],prompt='选择一名角色',who=this.p,optional=false){return (await this.pick('target',list,prompt,1,1,who,optional))[0]}
    async many(list:any[],max:number,prompt='选择角色',min=1,who=this.p,optional=false){return this.pick('target',list,prompt,min,max,who,optional)}
    async cards(list:any[],min=1,max=min,prompt='选择牌',who=this.p,optional=false,rows?:any){return this.pick('card',list,prompt,min,max,who,optional,rows)}
    async opt(items:string[],prompt='请选择',who=this.p){
        const val=(await this.pick('option',items,prompt,1,1,who))[0]
        return items.indexOf(val)
    }
    async yes(prompt:string,who=this.p){return !!who?.alive&&await this.r.chooseYesOrNo(who,{prompt:this.label+' · '+prompt,thinkPrompt:this.e.name})}
    async draw(player=this.p,count=1){if(player?.alive&&count>0)return this.r.drawCards({...this.base,player,count})}
    async hp(player=this.p,number=1){if(player?.alive&&number>0)return this.r.losehp({...this.base,player,number})}
    async heal(player=this.p,number=1){if(player?.alive&&number>0&&player.hp<player.maxhp)return this.r.recoverhp({...this.base,player,number})}
    async hit(to:any,number=1,damageType=0,from=this.p){if(to?.alive&&number>0)return this.r.damage({...this.base,to,from:from||undefined,number,damageType})}
    async drop(cards:any[],player=this.p){if(cards.length)return this.r.dropCards({...this.base,player,cards})}
    async cost(n=1,player=this.p,list=own(player),prompt='选择要弃置的牌',optional=false){
        const valid=list.filter(c=>player.canDropCard(c,this.e.name))
        const pay=await this.cards(valid,n,n,prompt,player,optional)
        if(!pay.length)return false
        await this.drop(pay,player);return true
    }
    async obtain(cards:any[],player=this.p){if(cards.length&&player?.alive)return this.r.obtainCards({...this.base,player,cards})}
    async give(cards:any[],to:any,from=this.p){if(cards.length&&to?.alive&&from!==to)return this.r.giveCards({...this.base,from,to,cards})}
    async reveal(cards:any[],player=this.p){if(cards.length)await this.r.showCards({...this.base,player,cards})}
    async take(from:any,list=own(from),n=1,who=this.p,discard=false){
        const chosen=await this.cards(list,Math.min(list.length,n),n,discard?'弃置牌':'获得牌',who,false,from)
        if(discard)await this.drop(chosen,from);else await this.obtain(chosen,who)
        return chosen
    }
    async duel(to:any,from=this.p,card?:any){
        if(!to?.alive||!from.alive||!hand(from).length||!from.canPindian([to],this.e.name))return
        const cards=new Map()
        if(card)cards.set(from,card)
        return this.r.pindian({...this.base,from,targets:[to],cards})
    }
    async issue(to:any,command?:number){return (await this.r.command({...this.base,from:this.p,to,command}))?.execute}
    async judge(player=this.p){return this.r.judge({...this.base,player})}
    async turnOver(player=this.p){if(player.alive)return this.r.skip({...this.base,player,to_state:!player.skip})}
    async use(name:string,targets:any[],cards:any[]=[],props:any={},from=this.p){
        if(!from?.alive||targets.some(t=>!t?.alive))return
        const card=this.r.createVirtualCard(name,cards,props)
        card.custom.method=1
        Object.assign(card.custom,props.custom)
        card.custom.kele=this.label
        if(targets.some(t=>this.r.getStates(State.Prohibit_UseCard,[from,card,t,this.e.name]).some(Boolean)))return
        return this.r.usecard({...this.base,card,from,targets:targets.slice()})
    }
    async add(player:any,id:string){
        if(!player?.alive||!sgs.getSkill(id))return
        if(this.r.skills.some(s=>s.player===player&&s.name===id))return
        return this.r.addSkill(id,player,{source:this.e.name,showui:'default'})
    }
    async top(n:number){
        const cards=await this.r.getNCards(n)
        if(cards.length)await this.r.puto({...this.base,player:this.p,cards,toArea:this.r.processingArea,movetype:CardPut.Up,puttype:CardPut.Up})
        return cards
    }
    async clear(cards:any[]){
        const rest=cards.filter(c=>c.area===this.r.processingArea)
        if(rest.length)await this.r.puto({...this.base,player:this.p,cards:rest,toArea:this.r.discardArea,movetype:CardPut.Up,puttype:CardPut.Up})
    }
}

// T 每回合一次，L 限定，H/D 主副将，! 锁定，* 被动的后续结算。主动次数可在结算后返还。
export function bind(skill:any,label:string){
    const set=rules.get(label)??[]
    for(const {event,check,run,flags} of set){
        const play=event==='PlayPhaseProceeding', locked=flags.includes('!'), tail=flags.includes('*')
        const quota=Number(flags.match(/[123]/)?.[0]||1)
        const scope=(r:any,p:any)=>flags.includes('L')?p:flags.includes('T')?r.currentTurn:play&&!flags.includes('+')?ph(r):undefined
        const key=(p:any)=>label+':'+p.playerId+':count'
        const body:any={
            tag:tags(flags),auto_log:tail?0:1,
            trigger:event.split(' '),
            can_trigger(r,p,d){
                if(!this.isOwner(p)||!p?.alive||(play&&p!==d.executor))return false
                if(tail&&!this.isOpen())return false
                const group=scope(r,p)
                if(group&&memo(group)[key(p)]>=quota)return false
                if(memo(p)['busy:'+label]&&!tail)return false
                return !!check(r,p,d,this)
            },
            context(r,p){return {from:p,maxTimes:play?-1:1}},
            getSelectors(r,c){
                return {skill_cost:()=>locked||tail?{}:r.createCac({prompt:'发动「'+label+'」？',thinkPrompt:this.name}),pick:()=>selector(r,c)}
            },
            async effect(r,d,c){
                const p=c.from,k=key(p),group=scope(r,p),counter=memo(group)
                if(group)counter[k]=(counter[k]||0)+1
                const busy='busy:'+label
                if(!tail)memo(p)[busy]=true
                try{
                    const a=new Action(r,p,d,this,label)
                    const value=await run(a,r,p,d)
                    if(group&&value===false)counter[k]--
                }catch(error){
                    if(error!==prevented)throw error
                }finally{if(!tail)delete memo(p)[busy]}
            }
        }
        skill.addEffect(sgs.TriggerEffect(body))
    }
    for(const fields of states.get(label)??[])skill.addEffect(sgs.StateEffect(fields))
}

// 在原生“使用/打出牌”窗口提供转化，牌名及实体牌由服务端给出。
type Conversion={names:Fn,materials:Fn,check:Fn,mode:string,props:Fn,paid?:Fn}
const conversions=new Map<string,Conversion[]>()
export function view(label:string,names:string|Fn,materials:Fn,check:Fn,mode='',props:Fn=()=>({}),paid?:Fn){
    if(!conversions.has(label))conversions.set(label,[])
    conversions.get(label).push({names:typeof names==='string'?()=>[names]:names,materials,check,mode,props,paid})
}
export function bindViews(skill:any,label:string){
    for(const {names,materials,check,mode,props,paid} of conversions.get(label)??[]){
        const trigger=['NeedUseCard3']
        if(mode.includes('R'))trigger.push('NeedPlayCard3')
        const getNames=(r,p,d)=>names(r,p,d).filter(n=>d.has(n))
        skill.addEffect(sgs.TriggerEffect({
            trigger,auto_log:1,tag:tags(mode),
            can_trigger(r,p,d){
                if(!this.isOwner(p)||p!==d.from||!p.alive)return false
                if(mode.includes('P')&&d.reason!=='playphase')return false
                if(!check(r,p,d)||!getNames(r,p,d).length)return false
                return mode.includes('0')||materials(r,p,d).length>0
            },
            context(r,p,d){return {canNames:getNames(r,p,d),cards:materials(r,p,d),methods:d.cards}},
            getSelectors(r,c){
                return {skill_cost:()=>{
                    const names=c.canNames, pool=c.cards||[],user=c.from
                    const options={canCancle:true,showMainButtons:true,prompt:label+' · 选择要转化的牌'}
                    const make=(n,cards)=>{
                        const v=r.createVirtualCard(n,cards,props(n,cards,user),true,false)
                        v.custom.method=c.methods?.find(m=>m.name===n)?.method??1
                        v.custom.kele=label
                        return v
                    }
                    if(names.length===1&&!mode.includes('0')&&!mode.includes('A')){
                        const selected:any[]=[]
                        return {selectors:{card:r.createChooseCard({step:1,count:mode.includes('2')?2:1,selectable:pool.slice(),
                            onChange(type,item){
                                if(type==='add')selected.push(item)
                                else if(selected.includes(item))selected.splice(selected.indexOf(item),1)
                                this._use_or_play_vcard=make(names[0],selected.slice())
                            }})},options}
                    }
                    const groups=mode.includes('0')?[[]]:mode.includes('A')?[pool]:pool.map(v=>[v])
                    const choices=names.flatMap(n=>groups.map(g=>make(n,g).vdata))
                    return {selectors:{card:r.createChooseVCard({step:1,count:1,selectable:choices,onChange(type,item){
                        if(type==='add')this._use_or_play_vcard=r.createVirtualCardByData(item,false,false)
                    }})},options}
                },pick:()=>selector(r,c)}
            },
            async effect(r,d,c){
                if(paid)await paid(new Action(r,c.from,d,this,label),r,c.from,d,c)
            }
        } as any))
    }
}
