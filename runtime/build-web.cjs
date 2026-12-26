// 本机开发构建。按项目 .meta 文件映射 Laya 资源和组件。
const fs=require('node:fs'),path=require('node:path'),esbuild=require('../server/node_modules/esbuild');
const client=path.resolve(__dirname,'../client'), out=path.join(__dirname,'www');
fs.mkdirSync(out,{recursive:true});
const ids={}, meta={}, scripts=[];
const load=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
for(const file of fs.readdirSync(client+'/assets',{recursive:true})) {
  if(!file.endsWith('.meta'))continue;
  const m=JSON.parse(load(client+'/assets/'+file));
  if(m.uuid)ids[m.uuid]=file.slice(0,-5).replaceAll('\\','/');
  if(m.uuid && m.importer){
    const info={...m.importer};
    // 编辑器的 importer 与运行时的纹理元数据字段不同。
    // UI 按预乘透明度混合，否则边框内全透明的像素会盖住人物。
    if(info.textureType===2){
      info.pma ??= info.premultiplyAlpha ?? true;
      info.mipmap ??= info.generateMipmap ?? false;
    }
    meta[ids[m.uuid]]=info;
  }
}
for(const f of fs.readdirSync(client+'/src',{recursive:true})) {
  if(!f.endsWith('.ts')||f.endsWith('.d.ts'))continue;
  if(/@regClass\(\)/.test(load(client+'/src/'+f)))scripts.push('import "./src/'+f.replaceAll('\\','/')+'";');
}
const entry=load(__dirname+'/boot.js').replace('/*ASSET_MAP*/',JSON.stringify(ids)).replace('/*META_MAP*/',JSON.stringify(meta));
const options=JSON.parse(load(client+'/settings/PlayerSettings.json'));
esbuild.build({
  absWorkingDir:client, stdin:{resolveDir:client,contents:scripts.join('\n')+'\n'+entry,loader:'ts'},
  outfile:out+'/client.js',bundle:true,platform:'browser',target:'es2022',format:'iife',
  tsconfig:'tsconfig.json',keepNames:true,minifySyntax:true,minifyWhitespace:true,
  minifyIdentifiers:false,legalComments:'inline',
  define:{LAYA_SETTINGS:JSON.stringify(options),LAYA_RESOLUTION:JSON.stringify(options.resolution)},
  plugins:[{name:'register',setup(build){build.onLoad({filter:/\.ts$/},({path:f})=>{
    let s=load(f);
    if(f.endsWith('sgs.ts'))s=s.replace('require(`../extensions/${pkg}/index`)', 'require(`../extensions/${pkg}/index.ts`)');
    if(s.includes('@regClass()')) {
      const id=JSON.parse(load(f+'.meta')).uuid;
      s=s.replaceAll('@regClass()','@regClass("'+id+'")');
    }
    return {contents:s,loader:'ts'};
  })}}],logLimit:6,logLevel:'warning'
}).then(()=>console.log('Web build OK:',scripts.length,'scripts,',Object.keys(ids).length,'resources')).catch(()=>process.exitCode=1);
