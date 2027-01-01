// Ghép sau src/chung.js và dữ liệu (tools/build.mjs). Trang chạy hoàn toàn trên máy người xem: vị trí và check-in không gửi đi đâu.
{
const $=s=>document.querySelector(s),by=Object.fromEntries(TC.map(b=>[b.id,b])),PG=document.body.dataset.p;
for(const b of BT){b.k1=' '+nd(b.n+' '+b.cu).replace(/[^a-z0-9]+/g,' ');b.k2=b.k1+' '+nd([b.pv,b.a,MI[b.mi],TY[b.t],b.cd.map(c=>CD[c])].join(' ')).replace(/[^a-z0-9]+/g,' ');b.k3=''}
// ---- dữ liệu của người xem
const KEY='btvn.1';let S={v:{},w:[]};const okd=d=>/^\d{4}-\d\d-\d\d$/.test(d);
const DOI={'ho-chi-minh-can-tho':'bao-tang-quan-khu-9'};const clean=o=>{const r={v:{},w:[]};for(const[k0,x]of Object.entries(o?.v||{})){const k=DOI[k0]||k0;if(by[k])r.v[k]={d:okd(x?.d)?x.d:today(),n:String(x?.n||'').slice(0,300)}}r.w=(Array.isArray(o?.w)?o.w:[]).map(i=>DOI[i]||i).filter(i=>by[i]);return r};
const today=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const vd=d=>d.split('-').map(Number).reverse().join('/');
try{S=clean(JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast('Máy này đang chặn lưu, check-in sẽ mất khi đóng trang.')}badge()};
const vis=()=>Object.keys(S.v).map(i=>by[i]),badge=()=>{const n=vis().length;$('#nv').textContent=n;$('#nv').hidden=!n};
const cnt=f=>v=>v.filter(f).length,th=c=>cnt(b=>b.cd.includes(c));
const BG=[
['buoc-dau','chan','Bước chân đầu tiên','Ghé bảo tàng đầu tiên',1,v=>v.length],
['nam-noi','la-ban','Quen đường','Ghé 5 bảo tàng',5,v=>v.length],
['muoi-noi','sao','Người sành sỏi','Ghé 10 bảo tàng',10,v=>v.length],
['hai-lam','chum','Bậc kỳ cựu','Ghé 25 bảo tàng',25,v=>v.length],
['ba-mien','nui','Ba miền','Ghé cả miền Bắc, miền Trung và miền Nam',3,v=>new Set(v.map(b=>b.mi)).size],
['nam-tinh','kien-truc','Xê dịch','Ghé bảo tàng ở 5 tỉnh, thành',5,v=>new Set(v.map(b=>b.pv)).size],
['tu-nhan','kinh-lup','Kẻ tìm của lạ','Ghé 5 bảo tàng tư nhân',5,cnt(b=>b.t=='p')],
['di-tich','bia','Người giữ ký ức','Ghé 3 di tích, nhà lưu niệm',3,cnt(b=>b.t=='d')],
['gom','gom','Mê gốm','Ghé 3 nơi có gốm',3,th('gom')],
['dan-toc','dan-toc','Khách nhà sàn','Ghé 3 nơi về các dân tộc',3,th('dan-toc')],
['lich-su','lich-su','Theo dấu lịch sử','Ghé 3 nơi về lịch sử',3,th('lich-su')],
['my-thuat','my-thuat','Mắt nghệ thuật','Ghé 3 nơi về mỹ thuật',3,th('my-thuat')],
['am-thuc','am-thuc','Ăn bằng mắt','Ghé 2 nơi về ẩm thực',2,th('am-thuc')]];
const got=()=>{const v=vis();return BG.filter(b=>b[5](v)>=b[4]).map(b=>b[0])};
let tt;const toast=(t,m)=>{const e=$('#toast');e.innerHTML=(m?plate(m):'')+'<span>'+esc(t)+'</span>';e.style.paddingLeft=m?'':'20px';e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4500)};

badge();
if(PG=='home'){
// ---- bản đồ
const K=50,X0=101.7,mer=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360))*180/Math.PI,N0=mer(23.75);
const P=(la,ln)=>[(ln-X0)*K,(N0-mer(la))*K],inv=(x,y)=>[(Math.atan(Math.exp((N0-y/K)*Math.PI/180))*360/Math.PI)-90,x/K+X0];
for(const b of BT)[b.x,b.yy]=P(b.lat,b.lng);
const M=$('#map'),B=$('#base'),PN=$('#pins'),ZM=200;let W=0,H=0,s0=1,s=1,cx=390,cy=474,me=null,tap=false,rows=BT,hot=null;
const CT=[['Hà Nội',21.028,105.852],['Huế',16.463,107.59],['Đà Nẵng',16.06,108.22],['Nha Trang',12.245,109.19],['Buôn Ma Thuột',12.68,108.04],['TP. Hồ Chí Minh',10.776,106.7],['Cần Thơ',10.034,105.78],['Điện Biên Phủ',21.386,103.02],['Hạ Long',20.95,107.08],['Hải Phòng',20.86,106.68],['Vinh',18.67,105.69],['Quy Nhơn',13.77,109.22],['Đà Lạt',11.94,108.44],['Phú Quốc',10.217,103.96]];
B.innerHTML='<path class="l" transform="scale(.1)" d="'+MAP.land+'"/><g id="ct" transform="scale(.1)"><path class="u" d="'+MAP.dothi+'"/><path class="sg" d="'+MAP.song+'"/><path class="dg" d="'+MAP.duong+'"/></g><g id="isl"></g><g id="lbl"></g>';
const clamp=()=>{s=Math.min(Math.max(s,s0),ZM);const hw=W/2/s,hh=H/2/s,c=(v,h,n)=>h*2>=n?n/2:Math.min(Math.max(v,h),n-h);cx=c(cx,hw,MAP.w);cy=c(cy,hh,MAP.h)};
const scr=(x,y)=>[(x-cx)*s+W/2,(y-cy)*s+H/2];
const draw=()=>{if(!W)return;clamp();B.setAttribute('viewBox',`${cx-W/2/s} ${cy-H/2/s} ${W/s} ${H/s}`);
 const u=1/s;$('#isl').innerHTML=MAP.isl.map(([x,y])=>`<circle class="l" cx="${x}" cy="${y}" r="${1.9*u}"/>`).join('');
 const t=(x,y,a,z=14)=>`<text font-size="${z*u}" x="${x}" y="${y}">${a.map((l,i)=>`<tspan x="${x}" dy="${i?1.2*z*u:0}">${l}</tspan>`).join('')}</text>`;
 const[hx,hy]=P(15.35,112.1),[tx,ty]=P(7.35,113.9);$('#ct').style.display=s>s0*1.6?'':'none';$('#lbl').innerHTML=(s>s0*2.2?CT.map(c=>{const[x,y]=P(c[1],c[2]);return`<text class="tp" font-size="${15*u}" stroke-width="${4*u}" x="${x}" y="${y-16*u}">${c[0]}</text>`}).join(''):'')+t(hx,hy,['Quần đảo Hoàng Sa','(Việt Nam)'])+t(tx,ty,['Quần đảo Trường Sa','(Việt Nam)']);
 // gộp các ghim nằm sát nhau
 const G=[];for(const b of rows){const[x,y]=scr(b.x,b.yy);const g=s<ZM*.98&&G.find(g=>Math.hypot(g.x-x,g.y-y)<30);if(g){g.b.push(b);g.x+=(x-g.x)/g.b.length;g.y+=(y-g.y)/g.b.length}else G.push({x,y,b:[b]})}
 const vG=G.filter(g=>g.x>-20&&g.y>-20&&g.x<W+20&&g.y<H+20);PN.classList.toggle('names',vG.length<26&&s>s0*1.5);
 const LB=[];PN.innerHTML=vG.map(g=>{const b=g.b[0],nm=b.n.replace(/^(Bảo tàng|Di tích) /,''),lw=Math.min(150,nm.length*7.6+14)/2,lh=nm.length>19?40:23,ov=LB.some(o=>Math.abs(o.x-g.x)<o.lw+lw&&g.y+11<o.y+o.lh&&g.y+11+lh>o.y)||vG.some(o=>o!=g&&Math.abs(o.x-g.x)<lw+8&&o.y>g.y&&o.y<g.y+lh+18);if(!ov&&g.b.length<2)LB.push({x:g.x,y:g.y+11,lw,lh});const n=g.b.length,pos=`style="left:${g.x.toFixed(1)}px;top:${g.y.toFixed(1)}px"`;return n>1?`<button class="pin c${g.b.some(b=>b.id==hot)?' on':''}" ${pos} data-c="${g.b.map(b=>b.id)}" aria-label="${n} nơi gần nhau, bấm để phóng to"><i>${n}</i></button>`:`<button class="pin ${b.t}${ov?' nl':''}${S.v[b.id]?' v':''}${b.id==hot?' on':''}" ${pos} data-id="${b.id}"><i>${S.v[b.id]?'✓':''}</i><span>${esc(nm)}</span></button>`}).join('');
 if(me){const[x,y]=scr(me.x,me.y);PN.insertAdjacentHTML('beforeend',`<div class="you" style="left:${x}px;top:${y}px"></div>`)}
 const kpx=s*K/111.32/Math.cos(inv(cx,cy)[0]*Math.PI/180),sk=[1,2,5,10,20,50,100,200,500].find(k=>k*kpx>56)||500;$('#sc').style.width=sk*kpx+'px';$('#sc').textContent=sk+' km';
 M.classList.toggle('z',s>s0*1.02)};
let raf;const req=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)};
const zoom=(f,px=W/2,py=H/2)=>{const x=cx+(px-W/2)/s,y=cy+(py-H/2)/s;s=Math.min(Math.max(s*f,s0),ZM);cx=x-(px-W/2)/s;cy=y-(py-H/2)/s;req()};
const fit=l=>{const X=l.map(p=>p.x),Y=l.map(p=>p.yy??p.y),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);cx=(a+b)/2;cy=(c+d)/2;s=Math.min((W-110)/Math.max(b-a,.01),(H-130)/Math.max(d-c,.01),90);if(l.length>1&&b-a<.5&&d-c<.5)s=Math.min(Math.min((W-110)/Math.max(b-a,.01),(H-130)/Math.max(d-c,.01)),ZM);req()};
const ro=new ResizeObserver(()=>{const w=M.clientWidth,h=M.clientHeight;if(!w)return;const was=s<=s0*1.02;W=w;H=h;s0=Math.min(W/MAP.w,H/MAP.h);if(was)s=s0;draw()});ro.observe(M);
const pt=new Map;let mv=0;const at=e=>{const r=M.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
M.addEventListener('pointerdown',e=>{if(e.button)return;pt.set(e.pointerId,at(e));if(pt.size==1)mv=0});
addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId),n=at(e);if(pt.size==2){const q=[...pt.entries()].find(([k])=>k!=e.pointerId)[1];const d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);mv=99;pt.set(e.pointerId,n);if(d0>5)zoom(d1/d0,(n[0]+q[0])/2,(n[1]+q[1])/2);return}
 mv+=Math.hypot(n[0]-o[0],n[1]-o[1]);pt.set(e.pointerId,n);if(mv>5&&s>s0*1.02){cx-=(n[0]-o[0])/s;cy-=(n[1]-o[1])/s;req()}});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>pt.delete(e.pointerId));
M.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey&&s<=s0*1.02&&e.deltaY>0)return;e.preventDefault();zoom(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.006),...at(e))},{passive:false});
M.addEventListener('dblclick',e=>{if(!e.target.closest('.pin'))zoom(2,...at(e))});
M.addEventListener('keydown',e=>{if(e.target!=M)return;const d=60/s,k={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[e.key];if(k){cx+=k[0];cy+=k[1];req()}else if(e.key=='+'||e.key=='=')zoom(1.6);else if(e.key=='-')zoom(.62);else return;e.preventDefault()});
M.addEventListener('click',e=>{if(mv>8)return;if(tap){const[x,y]=at(e),[la,ln]=inv(cx+(x-W/2)/s,cy+(y-H/2)/s);setTap(false);setMe(la,ln,'chỗ bạn chọn trên bản đồ');return}const p=e.target.closest('.pin');if(!p)return;if(p.dataset.c)fit(p.dataset.c.split(',').map(i=>by[i]));else location.href=U(p.dataset.id)});
$('#zi').onclick=()=>zoom(1.8);$('#zo').onclick=()=>zoom(.55);$('#zr').onclick=()=>{s=s0;req()};

// ---- gần tôi
const setTap=v=>{tap=v;M.classList.toggle('tap',v);$('#tapmsg').hidden=!v};
const setMe=(la,ln,t)=>{const[x,y]=P(la,ln);me={la,ln,x,y,t};list();fit([me,...rows.slice(0,3)]);locbox()};
const locbox=why=>{const L=$('#loc');L.hidden=!why&&!me;L.innerHTML=(why?`<p>${why}</p>`:me?`<p>Đang xếp theo khoảng cách đường chim bay từ <b>${esc(me.t)}</b>.</p>`:'')+`<div class="r"><select id="l-ct" aria-label="Chọn nơi bạn đứng"><option value="">Chọn thành phố…</option>${CT.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('')}</select><button class="sec" id="l-tap">Chạm trên bản đồ</button><button class="sec" id="l-off">${me?'Bỏ vị trí':'Đóng'}</button></div>`;
 $('#l-ct').onchange=e=>{const c=CT[e.target.value];if(c)setMe(c[1],c[2],c[0])};$('#l-tap').onclick=()=>{setTap(true);$('.map').scrollIntoView({block:'nearest'})};$('#l-off').onclick=()=>{me=null;setTap(false);L.hidden=true;s=s0;list()}};
$('#tapx').onclick=()=>setTap(false);
$('#near').onclick=()=>{const no=()=>locbox('Trang chưa lấy được vị trí của bạn. Hãy cho biết bạn đang ở đâu:');if(!navigator.geolocation)return no();let done=0;const t=setTimeout(()=>{if(!done){done=1;no()}},8000);navigator.geolocation.getCurrentPosition(p=>{if(done)return;done=1;clearTimeout(t);setMe(p.coords.latitude,p.coords.longitude,'chỗ bạn đứng')},()=>{if(done)return;done=1;clearTimeout(t);no()},{timeout:7500,maximumAge:6e4})};

// ---- danh bạ
const F={mi:'',t:'',cd:'',v:''};$('#f-cd').innerHTML='<option value="">Mọi chủ đề</option>'+Object.entries(CD).filter(([k])=>BT.some(b=>b.cd.includes(k))).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
// câu tìm: đủ mọi từ ở tên hoặc thông tin (khớp từ đầu chữ), hoặc đúng cả cụm trong bài
const list=()=>{const Q=nd($('#q').value).replace(/[^a-z0-9]+/g,' ').trim().replace(/^bao tang /,''),q=Q.split(' ').filter(Boolean),sc=b=>!q.length||b.k1.includes(' '+Q)?0:q.every(w=>b.k1.includes(' '+w))?1:q.every(w=>b.k2.includes(' '+w))?2:Q.length>2&&b.k3.includes(' '+Q)?3:9;
 let r=BT.map(b=>[sc(b),b]).filter(([x,b])=>x<9&&(!F.mi||b.mi==F.mi)&&(!F.t||b.t==F.t)&&(!F.cd||b.cd.includes(F.cd))&&(!F.v||(F.v=='w'?S.w.includes(b.id):!!S.v[b.id]==(F.v=='1'))));
 if(me)for(const x of r)x[2]=km(me.la,me.ln,x[1].lat,x[1].lng);r.sort((a,b)=>me?a[2]-b[2]:a[0]-b[0]);rows=r.map(x=>x[1]);
 $('#cnt').textContent=r.length?r.length+' nơi':'';$('#clr').hidden=!(q.length||Object.values(F).some(Boolean));
 for(const k in F)$('#f-'+k).classList.toggle('on',!!F[k]);
 $('#list').innerHTML=r.length?r.map(([,b,d])=>row(b,d,!!S.v[b.id])).join(''):'<li class="none">Chưa có nơi nào khớp. Thử từ ngắn hơn hoặc xóa bớt bộ lọc.</li>';req()};
let full=0;$('#q').onfocus=()=>{if(full++)return;fetch('/assets/tim.json').then(r=>r.json()).then(j=>{for(const k in j)if(by[k])by[k].k3=' '+j[k];if($('#q').value)list()}).catch(()=>full=0)};
$('#q').oninput=list;for(const k in F)$('#f-'+k).onchange=e=>{F[k]=e.target.value;list();if(rows.length&&!me){if(Object.values(F).some(Boolean))fit(rows);else{s=s0;req()}}};
$('#clr').onclick=()=>{$('#q').value='';for(const k in F)$('#f-'+k).value=F[k]='';s=s0;list()};
for(const[t,f]of[['pointerover',e=>e.target.closest('[data-h]')?.dataset.h||null],['focusin',e=>e.target.dataset.h||null],['pointerleave',()=>null]])$('#list').addEventListener(t,e=>{const h=f(e);if(h!==hot){hot=h;req()}});

$('#q').value=new URLSearchParams(location.search).get('q')||'';if($('#q').value)$('#q').onfocus();list();
const foc=()=>{const b=by[location.hash.slice(1)];if(b){hot=b.id;if(!W){W=M.clientWidth;H=M.clientHeight;s0=Math.min(W/MAP.w,H/MAP.h)}cx=b.x;cy=b.yy;s=40;req()}};addEventListener('hashchange',foc);foc();
}
// ---- bộ đếm: mã ẩn danh ngẫu nhiên, mất mạng hoặc lỗi thì ẩn số, trang vẫn dùng bình thường
const so=n=>Number(n||0).toLocaleString('vi'),ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
let MA=ls('btvn.ma');if(!MA){MA=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>(x%36).toString(36)).join('');ls('btvn.ma',MA);if(ls('btvn.ma')!==MA)MA=null}
const gui=async b=>{try{const r=await fetch('/api/dem'+(b.a?'':'?p='+b.p),b.a?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:MA,...b})}:{});return r.ok?await r.json():null}catch{return null}};
const vao=()=>{if(document.visibilityState=='hidden')return;document.removeEventListener('visibilitychange',vao);if(MA)gui({a:'vao'}).then(j=>{if(j){const e=$('#dem');e.innerHTML=`<a class="i" href="/thong-ke/truy-cap/">${so(j.t.v)} lượt truy cập</a>, hôm nay ${so(j.h.v)}.`;e.hidden=false}})};
document.addEventListener('visibilitychange',vao);vao();
if($('#sx')){const e=$('#sx'),b=e.dataset.i?{id:e.dataset.i,n:e.dataset.n}:by[document.body.dataset.id],I=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,url='https://baotangvietnam.com'+(e.dataset.u||U(b.id));
let L=new Set((ls('btvn.tim')||'').split(',').filter(Boolean)),B=null,ban=0;
e.innerHTML=`<span id="sx-x" hidden>${I('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>')}<b></b> lượt xem</span><button id="sx-t" aria-pressed="false" hidden>${I('<path d="M12 20.2S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6C20.5 15 12 20.2 12 20.2Z"/>')}<span>Thả tim</span> <b></b></button><button id="sx-s" aria-expanded="false">${I('<path d="M12 15V3.5M7.5 7.5 12 3.2l4.5 4.3M5 12v7.5h14V12"/>')}<span>Chia sẻ</span> <b></b></button><div id="sx-m" hidden><a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook</a><button data-z>Zalo</button><button data-c>Sao chép link</button></div>`;
const X=$('#sx-x'),T=$('#sx-t'),H=$('#sx-s'),M=$('#sx-m');
const ve=()=>{if(!B)return;X.querySelector('b').textContent=so(B[0]);X.hidden=false;T.hidden=!MA;T.setAttribute('aria-pressed',L.has(b.id));T.querySelector('span').textContent=L.has(b.id)?'Đã thả tim':'Thả tim';T.querySelector('b').textContent=B[1]?so(B[1]):'';H.querySelector('b').textContent=B[2]?so(B[2]):''},nhan=j=>{if(j?.b){B=j.b;ve()}return!!j};
gui({p:b.id}).then(nhan);
// một lượt xem: mở trang và ở lại ít nhất 3 giây
if(MA){let t=0;const i=setInterval(()=>{if(!document.hidden&&++t>=3){clearInterval(i);gui({p:b.id,a:'xem'}).then(nhan)}},1000)}
T.onclick=async()=>{if(ban)return;ban=1;const on=!L.has(b.id),cu=[...B];L[on?'add':'delete'](b.id);B[1]=Math.max(0,B[1]+(on?1:-1));ve();if(nhan(await gui({p:b.id,a:on?'tim':'botim'})))ls('btvn.tim',[...L].join());else{L[on?'delete':'add'](b.id);B=cu;ve();toast('Chưa lưu được, bạn thử lại sau nhé.')}ban=0};
const mo=v=>{M.hidden=!v;H.setAttribute('aria-expanded',v)},dem=()=>MA&&gui({p:b.id,a:'chiase'}).then(nhan),chep=async()=>{try{await navigator.clipboard.writeText(url);return true}catch{toast('Hãy sao chép địa chỉ: '+url);return false}};
H.onclick=async()=>{if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:b.n,url});dem()}catch(x){if(x.name!='AbortError')mo(true)}return}mo(M.hidden)};
M.onclick=async v=>{const k=v.target.closest('a,button');if(!k)return;if(k.tagName=='A'){dem();mo(false);return}if(await chep()){dem();mo(false);if(k.dataset.z!==undefined){toast('Đã sao chép link, bạn dán vào Zalo nhé.');window.open('https://chat.zalo.me/','_blank','noopener')}else toast('Đã sao chép link.')}};
document.addEventListener('click',v=>{if(!e.contains(v.target))mo(false)});e.onkeydown=v=>{if(v.key=='Escape'&&!M.hidden){mo(false);H.focus()}}}
if(PG=='tc')fetch('/api/dem/ngay').then(r=>r.ok?r.json():Promise.reject()).then(j=>{const g=Object.fromEntries(j.n.map(x=>[x[0],x])),D=[];for(let i=29;i>=0;i--){const d=new Date(Date.parse(j.d)-i*864e5).toISOString().slice(0,10);D.push(g[d]||[d,0,0])}
const mx=Math.max(1,...D.map(d=>d[1])),P=Object.entries(j.p).filter(([i])=>by[i]||NG[i]),sum=k=>P.reduce((a,[,v])=>a+v[k],0),top=P.filter(x=>x[1][0]).sort((a,b)=>b[1][0]-a[1][0]).slice(0,15),dm=d=>d.slice(5).split('-').reverse().map(Number).join('/');
$('#tc').innerHTML=`<p class="ld">Hôm nay có ${so(D[29][1])} lượt truy cập. Tính từ ngày ${vd(j.t.tu)} đến nay là ${so(j.t.v)}.</p><dl class="sl4">${[['Lượt truy cập',j.t.v],['Trang đã mở',j.t.x],['Lượt xem bài',sum(0)],['Lượt thả tim',sum(1)],['Lượt chia sẻ',sum(2)]].map(([t,n])=>`<div><dt>${t}</dt><dd>${so(n)}</dd></div>`).join('')}</dl>
<section class="ts"><h2>30 ngày gần đây</h2><p>Mỗi cột là số lượt truy cập trong một ngày. Một máy vào nhiều lần trong ngày chỉ tính một lượt.</p><ol class="cl ng">${D.map((d,i)=>`<li tabindex="0" data-t="${dm(d[0])}: ${d[0]<j.t.tu?'chưa có bộ đếm':so(d[1])+' lượt truy cập, '+so(d[2])+' trang đã mở'}"><span class="cb"><b>${d[1]&&(d[1]==mx||i==29)?so(d[1]):''}</b><span style="height:${d[1]/mx*100}%">${d[1]?'<i class="cs" style="flex:1"></i>':''}</span></span><small>${(29-i)%7?'':dm(d[0])}</small></li>`).join('')}</ol></section>
<section class="ts"><h2>Bài được xem nhiều</h2>${top.length?`<p>Tính từ ngày ${vd(j.t.tu)}. Một lượt xem là mở bài và ở lại ít nhất ba giây.</p><ol class="bl rong">${top.map(([i,v])=>`<li><a href="${NG[i]?'/'+i+'/':U(i)}"><span class="n">${esc(NG[i]||by[i].n)}</span><span class="g" data-t="${so(v[0])} lượt xem, ${so(v[1])} tim, ${so(v[2])} chia sẻ"><span class="tb" style="width:${v[0]/top[0][1][0]*100}%"><i class="cs" style="flex:1"></i></span><b>${so(v[0])}</b></span></a></li>`).join('')}</ol>`:'<p>Chưa có lượt xem nào được ghi.</p>'}</section><p class="tn">Trang không lưu địa chỉ mạng hay tên người xem, và bỏ qua máy tìm kiếm.</p>`}).catch(()=>{$('#tc').innerHTML='<p class="ld">Chưa lấy được số liệu. Bạn hãy thử lại khi có mạng.</p>'});
if(PG=='bt'){
const cki=b=>{const v=S.v[b.id],w=S.w.includes(b.id);$('#ci-box').innerHTML=(v||b.dong==1?'':`<button class="pri" id="ci">${b.dc?'Tôi đã từng đến đây':'Tôi đã đến đây'}</button>`)+(v?'':b.dc?'<span id="wi"></span>':`<button class="sec" id="wi" aria-pressed="${w}">${w?'Đã lưu, muốn đến':'Muốn đến'}</button>`)+(v?`<div class="ck" style="flex:1 1 100%"><div class="st">Đã<br>đến</div><div class="r"><label>Ngày đến<input id="ck-d" type="date" max="${today()}" value="${v.d}"></label><label>Ghi chú của bạn<input id="ck-n" maxlength="300" placeholder="Điều bạn nhớ nhất" value="${esc(v.n)}"></label></div><div><button class="lnk" id="cx">Bỏ đánh dấu</button></div></div>`:'');
 if(v){$('#ck-d').onchange=e=>{if(okd(e.target.value)){v.d=e.target.value;save()}};$('#ck-n').oninput=e=>{v.n=e.target.value;save()};$('#cx').onclick=()=>{delete S.v[b.id];save();cki(b)}}
 else{if(b.dong!=1)$('#ci').onclick=()=>{const a=got();S.v[b.id]={d:today(),n:''};S.w=S.w.filter(i=>i!=b.id);save();const n=got().filter(i=>!a.includes(i)).map(i=>BG.find(g=>g[0]==i));cki(b);n.length?toast('Huy hiệu mới: '+n.map(g=>g[2]).join(', '),n[0][1]):toast('Đã đóng dấu vào hành trình của bạn.')};$('#wi').onclick=()=>{S.w=w?S.w.filter(i=>i!=b.id):[...S.w,b.id];save();cki(b)}}};
cki(by[document.body.dataset.id]);
}
if(PG=='ht'){
// ---- hành trình
const trip=()=>{const v=vis(),G=BG.map(g=>[...g,g[5](v)]),n=G.filter(g=>g[6]>=g[4]).length,nx=G.filter(g=>g[6]<g[4]).sort((a,b)=>(a[4]-a[6])-(b[4]-b[6])||b[6]/b[4]-a[6]/a[4])[0],wl=S.w.map(i=>by[i]);
 $('main').innerHTML=`<div class="hero"><h1>Hành trình của bạn</h1><div class="num"><div><b>${v.length}<small> / ${BT.length}</small></b>bảo tàng đã đến</div><div><b>${new Set(v.map(b=>b.pv)).size}<small> / ${new Set(BT.map(b=>b.pv)).size}</small></b>tỉnh, thành</div><div><b>${n}<small> / ${BG.length}</small></b>huy hiệu</div></div><p class="nx">${!v.length?'Mở một bảo tàng bạn từng ghé rồi bấm “Tôi đã đến đây” để nhận huy hiệu đầu tiên.':nx?`Huy hiệu gần nhất: <b>${nx[2]}</b>. ${nx[3]}, còn thiếu ${nx[4]-nx[6]}.`:'Bạn đã có đủ mọi huy hiệu.'}</p>${v.length?'':'<a class="sec" href="/">Mở bản đồ</a>'}</div>
 <section class="w"><h2>Huy hiệu</h2><ul class="grid">${G.map(g=>{const ok=g[6]>=g[4];return`<li class="${ok?'got':'lock'}">${plate(g[1])}<h3>${g[2]}</h3><p>${g[3]}</p><p>${ok?'<b>Đã đạt</b>':`${g[6]} / ${g[4]}`}</p>${ok?'':`<span class="bar"><i style="width:${g[6]/g[4]*100}%"></i></span>`}</li>`}).join('')}</ul></section>
 ${v.length?`<section class="w"><h2>Nơi đã đến</h2><ul class="log">${v.sort((a,b)=>S.v[b.id].d.localeCompare(S.v[a.id].d)).map(b=>`<li><time datetime="${S.v[b.id].d}">${vd(S.v[b.id].d)}</time><div><a href="${U(b.id)}">${esc(b.n)}</a><p>${esc(S.v[b.id].n||b.pv)}</p></div></li>`).join('')}</ul></section>`:''}
 ${wl.length?`<section class="w"><h2>Muốn đến</h2><ul class="log">${wl.map(b=>`<li><time>${esc(b.pv)}</time><div><a href="${U(b.id)}">${esc(b.n)}</a></div></li>`).join('')}</ul></section>`:''}
 <section class="w"><div class="bk" id="mang"><h2>Mang hành trình sang máy khác</h2><p>Hành trình chỉ lưu trong trình duyệt này, trang không nhận được. Sao chép đoạn mã dưới đây, rồi dán vào ô này trên máy mới. Trên iPhone, ứng dụng ở màn hình chính có bộ nhớ riêng với Safari, nên cũng cần chuyển bằng mã này.</p><label class="vh" for="code">Mã hành trình</label><textarea id="code" spellcheck="false">${v.length||wl.length?esc(JSON.stringify(S)):''}</textarea><div class="act"><button class="sec" id="cp">Sao chép</button><button class="sec" id="imp">Nạp mã đã dán</button></div></div></section>`;
 $('#cp').onclick=async()=>{const c=$('#code');try{await navigator.clipboard.writeText(c.value);toast('Đã sao chép.')}catch{c.select();toast('Hãy tự sao chép đoạn đang chọn.')}};
 $('#imp').onclick=()=>{try{const o=clean(JSON.parse($('#code').value));if(!Object.keys(o.v).length&&!o.w.length)throw 0;S={v:{...S.v,...o.v},w:[...new Set([...S.w,...o.w])].filter(i=>!o.v[i]&&!S.v[i])};save();trip();toast('Đã nạp hành trình.')}catch{toast('Mã chưa đúng. Hãy dán lại cả đoạn.')}}};

trip();if(location.hash=='#mang')$('#mang').scrollIntoView();
}
}
