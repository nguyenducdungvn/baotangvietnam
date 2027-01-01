// Bộ đếm của trang: lượt truy cập, lượt xem, tim, chia sẻ. Dùng một Durable Object riêng (Dem), tách khỏi trang Kính màu.
// Người xem có một mã ẩn danh ngẫu nhiên. Mỗi ngày một mã tính một lượt truy cập, một lượt xem và một lượt chia sẻ cho mỗi bài; tim tính một lần. Không lưu IP.
import IDS from './ids.js';
const BOT=/(?<!cu)bot|crawl|spider|slurp|facebookexternalhit|preview|headless|lighthouse|inspection|google-|python|curl|wget|monitor/i;
const dayVN=n=>new Date(n+252e5).toISOString().slice(0,10),J=o=>Response.json(o,{headers:{'cache-control':'no-store'}});
export class Dem{
constructor(s){this.s=s.storage;this.t=null;this.hits=new Map();this.w=0}
async tai(){const n=Date.now(),d=dayVN(n);if(!this.t){this.p=await this.s.get('p')||{};this.t=await this.s.get('t')||{v:0,x:0,tu:d}}
if(this.d!==d){this.n=await this.s.get('n:'+d)||{v:0,x:0,l:0,s:0,b:{}};this.d=d;for(;;){const o=[...(await this.s.list({prefix:'w:',end:'w:'+d,limit:128})).keys()];if(!o.length)break;await this.s.delete(o)}}return n}
ra(p){return J({t:this.t,h:{v:this.n.v,x:this.n.x},...(p?{b:this.p[p]||[0,0,0]}:{})})}
async fetch(r){const u=new URL(r.url),n=await this.tai(),s=this.s;
if(u.pathname==='/api/dem/ngay'){const g=await s.list({prefix:'n:',reverse:true,limit:90});return J({t:this.t,d:this.d,p:this.p,n:[...g].map(([k,v])=>[k.slice(2),v.v,v.x])})}
if(r.method==='GET')return this.ra(IDS.includes(u.searchParams.get('p'))?u.searchParams.get('p'):'');
let b;try{b=await r.json()}catch{b=null}const{id,p='',a}=b||{};
if(typeof id!=='string'||!/^[a-z0-9]{8,32}$/.test(id)||!/^(vao|xem|tim|botim|chiase)$/.test(a)||(a!=='vao'&&!IDS.includes(p))||(p&&!IDS.includes(p)))return new Response('bad',{status:400});
if(BOT.test(r.headers.get('user-agent')||'bot'))return this.ra(p);
// giới hạn mỗi phút; địa chỉ mạng chỉ nằm trong bộ nhớ, xóa mỗi phút, không ghi vào kho
const m=Math.floor(n/6e4);if(this.m!==m){this.m=m;this.w=0;this.hits.clear()}
const qua=(k,max)=>{const c=(this.hits.get(k)||0)+1;if(this.hits.size<5000||this.hits.has(k))this.hits.set(k,c);return c>max};
if(qua('i'+id,60)||qua('a'+(r.headers.get('cf-connecting-ip')||''),150)||this.w>600)return new Response('slow',{status:429});
const N=this.n,c=this.p[p]||[0,0,0],W={},moi=async k=>{k='w:'+this.d+':'+k+':'+id;if(await s.get(k))return false;W[k]=1;return true};
if(a==='vao'){N.x++;this.t.x++;if(await moi('vao')){N.v++;this.t.v++}W.t=this.t}
else if(a==='xem'){if(!await moi('x:'+p))return this.ra(p);c[0]++;if(await moi('vao')){N.v++;N.x++;this.t.v++;this.t.x++;W.t=this.t}/* lượt vào bị rớt mạng thì bù ở đây */N.b[p]=(N.b[p]||0)+1}
else if(a==='chiase'){if(!await moi('s:'+p))return this.ra(p);c[2]++;N.s++}
else{const k='l:'+p+':'+id,co=!!await s.get(k);if(co===(a==='tim'))return this.ra(p);if(co){await s.delete(k);c[1]=Math.max(0,c[1]-1);N.l=Math.max(0,N.l-1)}else{W[k]=1;c[1]++;N.l++}}
if(a!=='vao'){this.p[p]=c;W.p=this.p}W['n:'+this.d]=N;this.w++;await s.put(W);return this.ra(p)}}
export const dem=async(r,env)=>{const u=new URL(r.url);if(r.method!=='GET'&&(r.method!=='POST'||u.pathname!=='/api/dem'))return new Response('Method Not Allowed',{status:405});
if(u.pathname!=='/api/dem'&&u.pathname!=='/api/dem/ngay')return new Response('Not Found',{status:404});
if(r.method==='POST'&&r.headers.get('origin')!==u.origin)return new Response('Forbidden',{status:403});
try{return await env.DEM.get(env.DEM.idFromName('chinh')).fetch(r)}catch{return new Response('off',{status:503})}};
