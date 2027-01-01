// Gói public/ vào một Worker (máy đám mây không tải được tệp tĩnh theo cách thường). Giới hạn Worker: 64 MiB chưa nén (tra 1/1/2027).
import fs from 'fs';import path from 'path';
const O='.embed',T={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json; charset=utf-8',webmanifest:'application/manifest+json; charset=utf-8',svg:'image/svg+xml',webp:'image/webp',png:'image/png',ico:'image/x-icon',jpg:'image/jpeg',woff2:'font/woff2',xml:'application/xml; charset=utf-8',txt:'text/plain; charset=utf-8'};
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O);
const F=fs.readdirSync('public',{recursive:true,withFileTypes:true}).filter(e=>e.isFile()&&e.name!=='_headers').map(e=>path.join(e.parentPath,e.name));
const H=[];for(const l of fs.readFileSync('public/_headers','utf8').split('\n')){if(/^\//.test(l))H.push([l.trim(),{}]);else if(l.trim()){const i=l.indexOf(':');H.at(-1)[1][l.slice(0,i).trim()]=l.slice(i+1).trim()}}
let im='',mp='',sz=0;F.forEach((f,i)=>{sz+=fs.statSync(f).size;fs.copyFileSync(f,`${O}/f${i}.bin`);im+=`import f${i} from './f${i}.bin';\n`;const t=T[f.split('.').pop()];if(!t)throw Error('Loại tệp lạ '+f);mp+=`${JSON.stringify('/'+path.relative('public',f))}:[f${i},${JSON.stringify(t)}],\n`});
fs.copyFileSync('src/dem.js',O+'/dem.js');fs.writeFileSync(O+'/ids.js','export default '+JSON.stringify(JSON.parse(fs.readFileSync('src/bao-tang.json','utf8')).map(b=>b.id).concat(JSON.parse(fs.readFileSync('src/nghe.json','utf8')).map(n=>'nghe/'+n.id))));
// Trang đã gộp: địa chỉ cũ chuyển sang bài mới
const CH={'/bao-tang/ho-chi-minh-can-tho/':'/bao-tang/bao-tang-quan-khu-9/'};
fs.writeFileSync(O+'/index.js',`import{dem}from'./dem.js';export{Dem}from'./dem.js';
${im}const M={${mp}},H=${JSON.stringify(H)},V=${JSON.stringify(Date.now().toString(36))};
const C=${JSON.stringify(CH)};
export default{async fetch(r,env){const u=new URL(r.url);if(!env.THU&&(u.hostname!=='baotangvietnam.com'||u.protocol==='http:')){u.hostname='baotangvietnam.com';u.protocol='https:';return Response.redirect(u.href,301)}
if(u.pathname.startsWith('/api/'))return dem(r,env);
if(r.method!=='GET'&&r.method!=='HEAD')return new Response('Method Not Allowed',{status:405});let p=u.pathname;const ch=C[p.endsWith('/')?p:p+'/'];if(ch)return Response.redirect(u.origin+ch,301);if(!M[p]&&M[p+'/index.html'])return Response.redirect(u.origin+p+'/'+u.search,301);if(p.endsWith('/'))p+='index.html';else if(p.endsWith('/index.html'))return Response.redirect(u.origin+p.slice(0,-10)+u.search,301);
const ok=Object.hasOwn(M,p),f=ok?M[p]:M['/404.html'],h=new Headers({'content-type':f[1],'cache-control':'public, max-age=0, must-revalidate',etag:'"'+V+'"'});for(const[k,v]of H)if(k==='/*'||(ok&&u.pathname.startsWith(k.slice(0,-1))))for(const n in v)h.set(n,v[n]);
if(ok&&r.headers.get('if-none-match')?.includes(V))return new Response(null,{status:304,headers:h});return new Response(r.method==='HEAD'?null:f[0],{status:ok?200:404,headers:h})}};
`);
fs.writeFileSync(O+'/wrangler.toml',`name = "baotangvietnam"
main = "index.js"
compatibility_date = "2025-06-01"
workers_dev = false
preview_urls = false
routes = [{ pattern = "baotangvietnam.com", custom_domain = true }, { pattern = "www.baotangvietnam.com", custom_domain = true }]
rules = [{ type = "Data", globs = ["**/*.bin"], fallthrough = true }]

[[durable_objects.bindings]]
name = "DEM"
class_name = "Dem"

[[migrations]]
tag = "v1"
new_sqlite_classes = ["Dem"]
`);console.log(F.length,'tệp,',(sz/1048576).toFixed(1),'MB');
