const fs=require('node:fs');
function read(path){return fs.readFileSync('src/'+path,'utf8')}
let html=read('main.html');
const fonts=[['400Regular',400,'Rush','normal'],['700Bold',700,'Rush','normal'],['Italic',700,'Spin','italic'],['bn',700,'Bengali','normal']].map(([file,weight,name,style])=>{
const src=fs.readFileSync("src/fonts/"+file+".woff").toString('base64');
return "@font-face{font-family:"+name+";font-weight:"+weight+";font-style:"+style+";font-display:swap;src:url(data:font/woff;base64,"+src+") format('woff')}"
}).join('\n');
for (const [key,val] of Object.entries({FONTS:fonts,STYLE:read('style.css')+'\n'+read('dashboard.css'),PROFILES:read('profiles.js')+'\n'+read('browser.js'),CITY:read('city.js'),APP:read('app.js').replace('/*PLAYER*/',()=>read('dashboard.js')).replace('/*SCORE*/',()=>read('game.js').replace('/*RULES*/null',()=>JSON.stringify(JSON.parse(read('rules.json'))))),ART:read('art.svg'),WORDMARK:read('wordmark.svg'),FONTLICENSE:'<!-- '+read('fonts/LICENSE.txt').replace(/--+/g,'-')+' -->'})) {
  html=html.replace('/*'+key+'*/',()=>val).replace('<!--'+key+'-->',()=>val);
}
new Function(html.split('<script>')[1].split('</script>')[0]);
fs.mkdirSync('server/views',{recursive:true});
fs.writeFileSync('server/views/home.html',html);
console.log('Built single HTML, '+Buffer.byteLength(html)+' bytes');
const ownerScript=read('admin.js')+'\n'+read('support.js');
const dashboard=read('admin.html').replace('/*FONTS*/',()=>fonts)
 .replace("/*ADMIN_STYLE*/",()=>read("admin.css"))
 .replace('<!--WORDMARK-->',()=>read('wordmark.svg'))
 .replace('/*DASHBOARD*/',()=>ownerScript)
 .replace('<!--FONTLICENSE-->',()=>'<!-- '+read('fonts/LICENSE.txt').replace(/--+/g,'-')+' -->');
new Function(ownerScript);
fs.writeFileSync('server/views/admin.html',dashboard);
const {createHash}=require('node:crypto');
function scriptHash(page){
 const scripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
 if(scripts.length!==1)throw Error('Expected one inline script per page');
 return 'sha256-'+createHash('sha256').update(scripts[0][1].replace(/\r\n?/g,'\n')).digest('base64')
}
fs.writeFileSync('server/views/hashes.ts','export const scripts='+JSON.stringify({home:scriptHash(html),admin:scriptHash(dashboard)})+';\n');
