const path=require('node:path');
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {gzipSync}=require('node:zlib');

// 每次启动从同一份脚本计算版本和压缩内容。只有带正确版本的 URL 可长期缓存。
function mountScripts(app){
  const index=fs.readFileSync(path.join(__dirname,'www/index.html'),'utf8');
  return index.replace(/<script src="(\/[^"]+\.js)"/g,(_,url)=>{
    const filename=path.join(__dirname,url.startsWith('/libs/')?'laya':'www',path.basename(url));
    const raw=fs.readFileSync(filename);
    const version=createHash('sha256').update(raw).digest('hex').slice(0,16);
    const compressed=gzipSync(raw);
    app.get(url,(req,res,next)=>{
      if(req.query.v!==version)return next();
      res.vary('Accept-Encoding').type('application/javascript')
        .set('Cache-Control','private, max-age=31536000, immutable');
      if(req.acceptsEncodings('gzip','identity')==='gzip'){
        res.set('Content-Encoding','gzip').send(compressed);
      }else res.sendFile(filename,{cacheControl:false});
    });
    return '<script src="'+url+'?v='+version+'"';
  });
}
module.exports=(app,express)=>{
  const local=Number(process.env.SANDBOX_PORT);
  const client=path.resolve(__dirname,'../client');
  app.use((req,res,next)=>{
    res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data: blob:; worker-src 'self' blob:; script-src 'self' 'unsafe-eval' blob:; media-src 'none'; frame-ancestors 'none'; connect-src 'self' blob: data: ws://127.0.0.1:"+local);
    if(/\.(mp3|ogg|wav|m4a|flac|mp4|aac)$/i.test(req.path))return res.sendStatus(404);
    next();
  });
  app.get(['/configs/config.production.json','/configs/config.development.json'],(_,res)=>res.json({
    serverHost:'127.0.0.1',serverPort:local,gameAssetsUrl:'.'
  }));
  const opts={index:false,redirect:false,cacheControl:false,setHeaders:r=>r.setHeader('Cache-Control','no-cache')};
  // 仅向本机 V1 追加模板，保留现有模板与本地配置文件。
  const original = require('../client/bin/configs/roomoptions.json');
  const {wars2019,warsId,warsKele,keleId,keleTitle} = require('../server/build/wars2019');
  const {diyPack}=require('../server/build/extensions/diy/catalog.generated');
  const {kelePack}=require('../server/build/extensions/diy/kele.generated');
  const {diyId,diyOptions}=require('../server/build/diy-room');
  const template=(templete_name,options)=>({templete_name,
    code:require('node:zlib').deflateSync(JSON.stringify(options)).toString('base64')});
  const presets={...original,
    [warsId]:template('国战2019·阵势君主',wars2019()),
    [keleId]:template(keleTitle,warsKele())};
  if(diyPack.cards.length){
    presets[diyId]=template('国战·自制测试',diyOptions());
  }
  // 只开放实装清单中的文件。无自备立绘时显示同尺寸题签，避免头像裁剪越界。
  const palette = {wei:'#264f78',shu:'#85332b',wu:'#256054',qun:'#575561'};
  const glyph = {wei:'魏',shu:'蜀',wu:'吴',qun:'群'};
  const cards = new Map([...diyPack.cards,...kelePack.cards].map(c=>[c.file,c]));
  for(const [file, card] of cards){
    const localImage = path.join(__dirname,'diy-assets',file);
    app.get('/diy-cards/'+file,(_,res)=>{
      if(fs.existsSync(localImage)) return res.sendFile(localImage,{immutable:true,maxAge:'365d'});
      const [x,y,w,h] = card.portrait;
      const [left,top,size] = card.avatar || [0,0,250];
      const [first,second=first] = card.factions;
      const label = card.factions.map(f=>glyph[f]).join('·');
      const cx = x + w*(left+size/2)/250;
      const cy = y + h*(top+size*0.45)/292;
      const font = Math.round(w*size/250*(card.factions.length===1 ? 0.45 : 0.28));
      res.type('image/svg+xml').set('Cache-Control','no-store').send(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${x+w}" height="${y+h}">
          <defs><linearGradient id="bg" x2="1" y2="1">
            <stop stop-color="${palette[first]}"/><stop offset="1" stop-color="${palette[second]}"/>
          </linearGradient></defs>
          <rect width="100%" height="100%" fill="url(#bg)"/>
          <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central"
             font-family="serif" font-size="${font}" fill="#e9d5ac">${label}</text>
        </svg>`);
    });
  }
  app.get('/configs/roomoptions.json',(_,res)=>res.set('Cache-Control','no-store').json(presets));
  const html=mountScripts(app);
  app.get(['/','/index.html'],(_,res)=>res.set('Cache-Control','no-store').type('html').send(html));
  app.use(express.static(path.join(__dirname,'www'),opts));
  app.use('/libs',express.static(path.join(__dirname,'laya'),opts));
  for(const dir of ['resources','animation'])app.use('/'+dir,express.static(path.join(client,'assets',dir),opts));
  for(const dir of ['configs','image','generals','update'])app.use('/'+dir,express.static(path.join(client,'bin',dir),opts));
};
