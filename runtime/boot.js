async function startLocal(){
  const {diyPack}=require('./src/extensions/diy/catalog.generated.ts');
  const {kelePack}=require('./src/extensions/diy/kele.generated.ts');
  const layouts=new Map([...diyPack.cards,...kelePack.cards].map(c=>[c.id,c]));
  const portraits=new Map();
  const assets=/*ASSET_MAP*/;
  const db=Laya.AssetDb.inst;
  Object.assign(db.uuidMap,assets);
  Object.assign(db.metaMap,/*META_MAP*/);
  const load=Laya.Loader.prototype._load1;
  Laya.Loader.prototype._load1=function(url,...args){
    if(url.startsWith('res://'))url=assets[url.slice(6)]||url;
    if(url.startsWith('http://res.resgs.com/'))url=url.slice('http://res.resgs.com/'.length);
    if(/\.(mp3|wav|m4a|ogg)$/i.test(url))return Promise.resolve(null);
    // 自制卡为完整牌面。共享原图纹理，牌桌只展示插图区域。
    const id=url.match(/(?:^|\/)diy-portrait\/(LTKHeroCard\d+)\.png$/)?.[1];
    if(id && layouts.has(id)){
      const card=layouts.get(id);
      if(!portraits.has(id)){
        const task=this.load('diy-cards/'+card.file,Laya.Loader.IMAGE).then(tex=>{
          if(!tex){ portraits.delete(id); return null; }
          const [x,y,w,h]=card.portrait;
          if(x+w>tex.width || y+h>tex.height)throw Error('头像区域超出牌面 '+id);
          return Laya.Texture.create(tex,x,y,w,h);
        }).catch(error=>{
          portraits.delete(id);
          console.warn('加载自制武将头像失败',id,error);
          return null;
        });
        portraits.set(id,task);
      }
      return portraits.get(id);
    }
    return load.call(this,url,...args);
  };
  db.UUID_to_URL_async=async id=>db.uuidMap[id]||null;
  Object.assign(Laya.PlayerConfig,LAYA_SETTINGS); Laya.Config.useRetinalCanvas=true;
  await Laya.init(LAYA_RESOLUTION);
  // 本机预览不加载音乐或音效。
  Laya.SoundManager.playSound=()=>null;
  Laya.SoundManager.playMusic=()=>null;
  const main=await Laya.Scene.open('resources/main.ls',true);
  if(!main)throw Error('主场景加载失败');
  document.getElementById('status').remove();
}
startLocal().catch(e=>{console.error(e);document.getElementById('status').textContent='启动失败  '+e.message});
