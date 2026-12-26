const assert=require('node:assert/strict'),{chromium}=require('playwright-core')
const root='../../'
const game=require(root+'server/build/core/sgs').sgs
game.init('preview',()=>{})
const express=require(root+'server/node_modules/express'), app=express()
const server=app.listen(0,'127.0.0.1',async()=>{
 const port=server.address().port, url='http://127.0.0.1:'+port
 let browser
 try{
 process.env.SANDBOX_PORT=String(port)
 require(root+'runtime/web.cjs')(app,express)
 const presets=await (await fetch(url+'/configs/roomoptions.json')).json()
 assert.equal(JSON.parse(require('node:zlib').inflateSync(Buffer.from(presets.wars_kele.code,'base64'))).generals.length,128)
 browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-background-networking','--no-first-run','--mute-audio']})
 const page=await browser.newPage({viewport:{width:1280,height:720}})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message.slice(0,160))})
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await page.goto(url,{waitUntil:'domcontentloaded'})
 await page.waitForFunction(()=>window.Laya?.stage?.getChildByName('root')?.getChildByName('main')?.getChildByName('game')?.getChildByName('layers')?.getChildByName('entry')?.Btn_EntryGame?.visible,undefined,{timeout:18000})
 const batch=require(root+'server/build/extensions/diy/kele.generated').kelePack.cards
 const data=await page.evaluate(async cards=>{
    const result=[]
    for(const card of cards){
      const t=await Laya.loader.load('diy-portrait/'+card.id+'.png',Laya.Loader.IMAGE)
      result.push([t?.width,t?.height])
    }
    return result
 },batch)
 assert.deepEqual(data,batch.map(c=>c.portrait.slice(2)))
 const rendered=await page.evaluate(async cards=>{
    const avatar=await Laya.loader.load('resources/card/generalavatar.lh')
    const prefab=await Laya.loader.load('resources/card/card.lh')
    await Laya.loader.load('resources/card/generalhp.lh')
    const a=avatar.create(), card=prefab.create()
    // 反复复用同一控件，最后切回原版单势力卡。
    const checks=[]
    for(const id of [...cards.map(c=>'diy.'+c.id),'wars.caocao']){
      const g=sgs.generals.get(id)
      a.set(g)
      card.setGeneral(g)
      const mask=a.img.mask
      checks.push([
        a.img.autoSize,mask.x,mask.y,mask.width,Math.round(a.img.scaleX*mask.width),
        card.kingdom2.visible,card.kingdom2.parent.getController('kingdom').selectedIndex,
        card.hps.numChildren
      ])
    }
    return checks
 },batch)
 assert.deepEqual(rendered,[...batch,{avatar:[28,2,196],factions:['wei'],hp:2}].map(c=>
   [false,...c.avatar,98,c.factions.length===2,c.factions.length-1,Math.ceil(c.hp)]))
 assert.deepEqual(errors,[])
 console.log('PASS V1 web: 59 portraits, avatar masks, dual badges, HP and reuse')
 }catch(e){console.error(e);process.exitCode=1}
 finally{await browser?.close();server.closeAllConnections();server.close()}
})
