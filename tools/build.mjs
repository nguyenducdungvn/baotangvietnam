// Dựng trang tĩnh vào public/. Dữ liệu: src/bao-tang.json, bài: src/bai.txt. Mỗi bảo tàng một trang /bao-tang/{id}/.
import fs from 'fs';
const D='https://baotangvietnam.com',R=f=>fs.readFileSync('src/'+f,'utf8'),W=(p,s)=>{const d='public/'+p;fs.mkdirSync(d.replace(/[^/]*$/,''),{recursive:true});fs.writeFileSync(d,s)};
const ch=R('chung.js'),{esc,U,CD,MI,TY,nd,plate,row,km,kmt}=new Function(ch+';return{esc,U,CD,MI,TY,nd,plate,row,km,kmt}')();
const BT=JSON.parse(R('bao-tang.json')),bai={};for(const b of R('bai.txt').split(/^@/m).slice(1)){const i=b.indexOf('\n');bai[b.slice(0,i).trim()]=b.slice(i+1).trim().split('\n')}
for(const b of BT){if(b.g){b.ti=b.n;b.ld='';b.tx=[];b.im='';continue}const L=bai[b.id];if(!L)throw Error('Thiếu bài '+b.id);b.ti=L[0].slice(2);b.ld=L[1].slice(2);b.tx=L.slice(2);b.im=b.ph[0]?.f||''}
for(const d of['bao-tang','tinh','chu-de','loai'])fs.rmSync('public/'+d,{recursive:true,force:true});
const VB=BT.filter(b=>!b.g),GH=BT.filter(b=>b.g);
const slug=s=>nd(s).replace(/[^a-z0-9]+/g,'-'),grp=(f)=>{const g={};for(const b of BT)for(const k of[f(b)].flat())(g[k]??=[]).push(b);return g};
// trang gom: tỉnh có từ 2 nơi, chủ đề có từ 3 nơi, hai loại
const PV=Object.entries(grp(b=>b.pv)).filter(([,l])=>l.length>1).sort((a,b)=>b[1].length-a[1].length),TH=Object.entries(grp(b=>b.cd)).filter(([,l])=>l.length>2).sort((a,b)=>b[1].length-a[1].length),LO=Object.entries(grp(b=>b.t)).filter(([k])=>k);
const pu=k=>PV.some(p=>p[0]==k)?`/tinh/${slug(k)}/`:'',cu=k=>TH.some(p=>p[0]==k)?`/chu-de/${k}/`:'',lu=t=>`/loai/${{p:'tu-nhan',s:'nha-nuoc',d:'di-tich'}[t]}/`,ln=(u,t)=>u?`<a href="${u}">${esc(t)}</a>`:esc(t);
// dữ liệu cho trình duyệt: bản gọn, chữ trong bài để riêng ở tim.json
const lite=BT.map(b=>({id:b.id,n:b.n,t:b.t,pv:b.pv,a:b.a,mi:b.mi,cu:b.cu,cd:b.cd,lat:b.lat,lng:b.lng,ap:b.ap,im:b.im,ld:b.ld,...(b.g?{g:1}:{}),...(b.dong?{dong:1}:{})}));
const js=`${ch}const MAP=${R('ban-do.json').trim()};\nconst BT=${JSON.stringify(lite)};\n${R('app.js')}`,css=R('phong.css')+R('s.css');
W('assets/app.js',js);W('assets/s.css',css);W('assets/tim.json',JSON.stringify(Object.fromEntries(VB.map(b=>[b.id,nd([b.ti,b.ld,...b.tx].join(' ')).replace(/[^a-z0-9]+/g,' ')]))));
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)},vj=hash(js),vc=hash(css);
const logo=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" class="p0"/><circle cx="24" cy="24" r="18" class="p1"/><path class="p2" d="M12 20 24 12l12 8M14 34h20M17 22v10M24 22v10M31 22v10"/></svg>`;
W('favicon.svg',logo.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replace('class="p0"','fill="#fff" stroke="#1c3fae" stroke-width="2"').replace('class="p1"','fill="#1c3fae"').replace('class="p2"','fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"'));
const urls=[];
const page=({u,t,d,p,id='',body,ld,og='og.jpg',no,cls=''})=>{if(!no)urls.push([u,id?BT.find(b=>b.id==id).ngay:null]);const T=esc(t),X=esc(d);return`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>${T}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${X}">
${no?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${D+u}">`}<meta property="og:type" content="${id?'article':'website'}"><meta property="og:site_name" content="Bảo tàng Việt Nam"><meta property="og:locale" content="vi_VN"><meta property="og:title" content="${T}"><meta property="og:description" content="${X}"><meta property="og:url" content="${D+u}"><meta property="og:image" content="${D}/assets/og/${og}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/touch.png"><meta name="theme-color" content="#1c3fae">
<link rel="preload" href="/assets/fonts/phudu-vietnamese.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/s.css?v=${vc}">
${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`:''}</head><body data-p="${p||''}"${id?` data-id="${id}"`:''}>
<a class="skip" href="#chinh">Đến nội dung</a>
<header><a class="brand" href="/">${logo}Bảo tàng Việt Nam</a><nav aria-label="Trình đơn chính"><a href="/"${p=='home'?' aria-current="page"':''}>Bản đồ</a><a href="/hanh-trinh/"${p=='ht'?' aria-current="page"':''}>Hành trình<b id="nv" hidden></b></a></nav></header>
${body}
<footer><div class="ft"><div><h2>Theo nơi</h2>${PV.map(([k])=>`<a href="${pu(k)}">${esc(k)}</a>`).join('')}</div><div><h2>Theo chủ đề</h2>${TH.map(([k])=>`<a href="${cu(k)}">${CD[k]}</a>`).join('')}</div><div><h2>Trang này</h2><a href="/loai/tu-nhan/">Bảo tàng tư nhân</a><a href="/loai/nha-nuoc/">Bảo tàng nhà nước</a><a href="/loai/di-tich/">Di tích, nhà lưu niệm</a><a href="/gioi-thieu/">Giới thiệu và quyền riêng tư</a></div></div><p>Trang cá nhân giới thiệu các bảo tàng ở Việt Nam, không thuộc bảo tàng nào. Hãy hỏi bảo tàng về giờ mở cửa và giá vé trước khi đi.</p><p>Nền bản đồ: Natural Earth. Vị trí: © những người đóng góp <a class="i" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>.</p></footer>
<div id="toast" role="status" hidden></div><script src="/assets/app.js?v=${vj}" defer></script></body></html>
`};
const crumb=(...a)=>({'@type':'BreadcrumbList',itemListElement:a.map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:D+u}))}),G=(...a)=>({'@context':'https://schema.org','@graph':a}),IL=(n,l)=>({'@type':'ItemList',name:n,numberOfItems:l.length,itemListElement:l.map((b,i)=>({'@type':'ListItem',position:i+1,name:b.n,url:D+U(b.id)}))});
const L=l=>`<ul id="list" class="ls">${l.map(b=>row(b)).join('')}</ul>`;
// trang chủ
W('index.html',page({u:'/',p:'home',t:'Bảo tàng Việt Nam: bản đồ và danh bạ bảo tàng cả nước',d:`Tìm bảo tàng ở Việt Nam trên bản đồ: ${BT.length} nơi, từ bảo tàng nhà nước, tư nhân đến di tích, nhà lưu niệm, ${VB.length} nơi có bài giới thiệu. Xem nơi nào gần bạn, đánh dấu nơi đã đến, sưu tầm huy hiệu.`,
ld:G({'@type':'WebSite',name:'Bảo tàng Việt Nam',url:D+'/',inLanguage:'vi',potentialAction:{'@type':'SearchAction',target:D+'/?q={q}','query-input':'required name=q'}},IL('Bảo tàng ở Việt Nam',BT)),
body:R('trang-chu.html').replace('{{list}}',BT.map(b=>row(b)).join('')).replace('{{n}}',BT.length+' bảo tàng')}));
// trang từng bảo tàng
const art=b=>{let o='',ul=0;for(const l of b.tx){if(l.startsWith('- ')){if(!ul)o+='<ul>';ul=1;o+=`<li>${esc(l.slice(2))}</li>`;continue}if(ul){o+='</ul>';ul=0}if(!l.trim())continue;o+=l.startsWith('## ')?`<h2>${esc(l.slice(3))}</h2>`:l.startsWith('! ')?`<div class="tip"><b>Nhớ tìm</b><p>${esc(l.slice(2))}</p></div>`:`<p>${esc(l)}</p>`}return o+(ul?'</ul>':'')};
for(const b of VB){const near=BT.filter(x=>x!=b).map(x=>[km(b.lat,b.lng,x.lat,x.lng),x]).sort((a,c)=>a[0]-c[0]).slice(0,5),f=b.ph[0],own=b.id=='kinh-mau';
const t=b.ti.length<62?b.ti:b.n,d=(b.ld+' '+b.n+', '+b.a+'.').slice(0,300);
W('bao-tang/'+b.id+'/index.html',page({u:U(b.id),p:'bt',id:b.id,t:t+' | Bảo tàng Việt Nam',d,og:f?b.id+'.jpg':'og.jpg',
ld:G({'@type':'Museum','@id':D+U(b.id)+'#bt',name:b.n,description:b.ld,url:D+U(b.id),...(b.web?{sameAs:[b.web]}:{}),address:{'@type':'PostalAddress',streetAddress:b.a,addressRegion:b.pv,addressCountry:'VN'},...(b.ap?{}:{geo:{'@type':'GeoCoordinates',latitude:b.lat,longitude:b.lng}}),...(f?{image:D+'/assets/og/'+b.id+'.jpg'}:{})},{'@type':'Article',headline:b.ti,about:{'@id':D+U(b.id)+'#bt'},inLanguage:'vi',datePublished:b.ngay,dateModified:b.ngay,mainEntityOfPage:D+U(b.id),publisher:{'@type':'Organization',name:'Bảo tàng Việt Nam',url:D+'/'}},crumb(['Bản đồ','/'],...(pu(b.pv)?[[b.pv,pu(b.pv)]]:[]),[b.n,U(b.id)])),
body:`<main id="chinh" class="bt"><p class="cr"><a href="/">Bản đồ</a>${pu(b.pv)?` › <a href="${pu(b.pv)}">${esc(b.pv)}</a>`:''}</p><div class="top"><div class="ph">${b.ph.map((p,i)=>`<figure><img src="/assets/img/${p.f}.webp" width="${p.w}" height="${p.h}" alt="${esc(p.c)}"${i?' loading="lazy"':' fetchpriority="high"'}><figcaption>${esc(p.c)}. Ảnh: ${p.u?`<a href="${esc(p.u)}">${esc(p.by)}</a>, <a href="${esc(p.lu)}">${esc(p.lic)}</a>`:esc(p.by)}</figcaption></figure>`).join('')||`<div class="noimg">${plate(b.cd[0])}</div>`}</div><div><h1>${esc(b.n)}</h1><p class="ld">${esc(b.ld)}</p><dl class="fx">${b.dong?`<dt>Tình trạng</dt><dd>${esc(b.dong)}</dd>`:''}<dt>Địa chỉ</dt><dd>${esc(b.a)}</dd><dt>Loại</dt><dd>${ln(lu(b.t),TY[b.t])}</dd>${b.y?`<dt>Từ năm</dt><dd>${b.y}</dd>`:''}<dt>Chủ đề</dt><dd>${b.cd.map(c=>ln(cu(c),CD[c])).join(', ')}</dd>${b.ap?'<dt>Vị trí</dt><dd>Ghim trên bản đồ là gần đúng, hãy đi theo địa chỉ.</dd>':''}</dl>
<div class="act" id="ci-box"></div><div class="act"><a class="sec" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.n+', '+b.a)}">Chỉ đường</a><a class="sec" href="/#${b.id}">Xem trên bản đồ</a>${b.web?`<a class="sec" href="${esc(b.web)}">${own?'Giờ mở cửa, giá vé, đặt lịch':'Trang của bảo tàng'}</a>`:''}</div></div></div>
<div class="art"><article class="txt"><p class="sl">${esc(b.ti.includes(': ')?b.ti.slice(b.ti.indexOf(': ')+2).replace(/^./,c=>c.toUpperCase()):b.ti)}</p>${art(b)}<details><summary>Nguồn của bài (${b.src.length})</summary><ul>${b.src.map(x=>`<li><a href="${esc(x[1])}">${esc(x[0])}</a></li>`).join('')}</ul></details></article><aside class="by"><h2>Gần đây còn có</h2><ol>${near.map(([k,x])=>`<li><a href="${U(x.id)}">${esc(x.n)}<span>${esc(x.pv)}, cách ${kmt({ap:b.ap||x.ap},k)}</span></a></li>`).join('')}</ol></aside></div></main>`}))}
// nơi mới có địa chỉ: trang ngắn, không đưa vào Google cho đến khi có bài
for(const b of GH)W('bao-tang/'+b.id+'/index.html',page({u:U(b.id),p:'bt',id:b.id,no:1,t:`${b.n}, ${b.pv} | Bảo tàng Việt Nam`,d:b.n+', '+b.a+'.',body:`<main id="chinh" class="bt"><p class="cr"><a href="/">Bản đồ</a>${pu(b.pv)?` › <a href="${pu(b.pv)}">${esc(b.pv)}</a>`:''}</p><div class="top"><div class="noimg">${plate(b.cd[0])}</div><div><h1>${esc(b.n)}</h1><p class="ld">Nơi này chưa có bài giới thiệu. Tên và vị trí lấy từ OpenStreetMap, trang chưa xác minh nơi này có đang mở cửa hay không. Bạn hãy hỏi trước khi đến.</p><dl class="fx"><dt>Địa chỉ</dt><dd>${esc(b.a)}</dd>${b.t?`<dt>Loại</dt><dd>${ln(lu(b.t),TY[b.t])}</dd>`:''}<dt>Chủ đề</dt><dd>${b.cd.map(c=>ln(cu(c),CD[c])).join(', ')}</dd></dl><div class="act" id="ci-box"></div><div class="act"><a class="sec" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.n+', '+b.a)}">Chỉ đường</a><a class="sec" href="/#${b.id}">Xem trên bản đồ</a>${b.web?`<a class="sec" href="${esc(b.web)}">Trang của bảo tàng</a>`:''}</div><p class="sr">Nguồn: <a href="${esc(b.src[0][1])}">OpenStreetMap</a></p></div></div></main>`}));
// trang gom
const ab=l=>{const n=l.filter(b=>!b.g).length;return n==l.length?'':n?` ${n} nơi đã có bài giới thiệu, các nơi còn lại mới có địa chỉ và vị trí.`:' Các nơi này mới có địa chỉ và vị trí, bài giới thiệu sẽ bổ sung dần.'};
const gom=(u,h,t,d,l,more='')=>W(u.slice(1)+'index.html',page({u,p:'ds',t,d,ld:G(IL(h,l),crumb(['Bản đồ','/'],[h,u])),body:`<main id="chinh" class="ds"><p class="cr"><a href="/">Bản đồ</a></p><h1>${esc(h)}</h1><p class="ld">${esc(d)}</p>${L(l)}${more}</main>`}));
const names=l=>l.slice(0,3).map(b=>b.n.replace(/^Bảo tàng /,'')).join(', ');
for(const[k,l]of PV)gom(pu(k),'Bảo tàng ở '+k,`Bảo tàng ở ${k}: ${l.length} nơi nên ghé`,`${l.length} bảo tàng ở ${k}: ${names(l)}${l.length>3?' và nhiều nơi khác':''}.${ab(l)}`,l);
for(const[k,l]of TH)gom(cu(k),'Bảo tàng về '+CD[k].toLowerCase(),`Bảo tàng về ${CD[k].toLowerCase()} ở Việt Nam: ${l.length} nơi`,`${l.length} bảo tàng ở Việt Nam có chủ đề ${CD[k].toLowerCase()}: ${names(l)}${l.length>3?' và nhiều nơi khác':''}.${ab(l)}`,l);
for(const[t,l]of LO)if(t=='d')gom(lu(t),'Di tích và nhà lưu niệm ở Việt Nam','Di tích, nhà lưu niệm, khu chứng tích ở Việt Nam: '+l.length+' nơi',`${l.length} nơi giữ lại ngôi nhà, địa điểm hoặc dấu tích gắn với một người, một sự kiện: ${names(l)}${l.length>3?' và nhiều nơi khác':''}.${ab(l)}`,l);else gom(lu(t),t=='p'?'Bảo tàng tư nhân ở Việt Nam':'Bảo tàng nhà nước ở Việt Nam',(t=='p'?'Bảo tàng tư nhân độc lạ ở Việt Nam: ':'Bảo tàng nhà nước ở Việt Nam: ')+l.length+' nơi',t=='p'?`${l.length} bảo tàng do cá nhân, gia đình, doanh nghiệp hoặc cộng đồng lập nên, từ nước mắm, cà phê, phở đến áo dài, nhiếp ảnh và vũ khí cổ.`:`${l.length} bảo tàng công lập: ${names(l)} và nhiều nơi khác.${ab(l)}`,l);
W('hanh-trinh/index.html',page({u:'/hanh-trinh/',p:'ht',t:'Hành trình và huy hiệu của bạn | Bảo tàng Việt Nam',d:'Đánh dấu các bảo tàng bạn đã đến, xem còn nơi nào chưa ghé và sưu tầm 13 huy hiệu. Mọi thứ lưu trên máy của bạn, không cần đăng ký.',body:'<main id="chinh" class="ht"><div class="hero"><h1>Hành trình của bạn</h1><p class="nx">Đánh dấu bảo tàng đã đến để sưu tầm huy hiệu. Không cần đăng ký, mọi thứ lưu trên máy của bạn.</p></div></main>'}));
W('gioi-thieu/index.html',page({u:'/gioi-thieu/',t:'Giới thiệu và quyền riêng tư | Bảo tàng Việt Nam',d:'Trang Bảo tàng Việt Nam là gì, lấy thông tin từ đâu và làm gì với vị trí, check-in của bạn.',body:R('gioi-thieu.html')}));
W('404.html',page({u:'/404.html',no:1,t:'Không tìm thấy trang | Bảo tàng Việt Nam',d:'Trang này không có.',body:'<main id="chinh" class="ds"><h1>Trang này không có</h1><p class="ld">Có thể địa chỉ đã đổi. Bạn hãy tìm lại trên bản đồ.</p><p><a class="sec" href="/">Mở bản đồ</a></p></main>'}));
const last=BT.map(b=>b.ngay).sort().at(-1);
W('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(([u,l])=>`<url><loc>${D+u}</loc><lastmod>${l||last}</lastmod></url>`).join('\n')+'\n</urlset>\n');
W('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${D}/sitemap.xml\n`);const ik=R('indexnow.txt').trim();W(ik+'.txt',ik);
W('_headers',`/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(self), camera=(), microphone=()
  Strict-Transport-Security: max-age=31536000
  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'
/assets/*
  Cache-Control: public, max-age=604800
`);
console.log(BT.length,'bảo tàng,',urls.length,'trang');
