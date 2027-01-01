// ---- cài lên điện thoại, chạy khi mất mạng
{
const $=s=>document.querySelector(s),APP=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),AND=/Android/.test(UA);
let dp=null;const an=()=>{try{return localStorage.getItem('btvn.cai')}catch{}};
const ve=()=>{const c=$('#cai'),n=$('#cai-nut');if(n)n.hidden=!dp||APP;
 if(c&&!APP&&!an()&&(dp||IOS||AND)){c.hidden=false;c.innerHTML=`<img src="/assets/icon-192.png" width="44" height="44" alt=""><p><b>Cài lên điện thoại</b><br>Xem được cả khi mất mạng.</p>${dp?'<button class="sec" id="cai-go2">Cài</button>':'<a class="sec" href="/cai-dat/">Cách cài</a>'}<button id="cai-x" aria-label="Ẩn lời mời cài">✕</button>`;if(dp)$('#cai-go2').onclick=cai;$('#cai-x').onclick=()=>{c.hidden=true;try{localStorage.setItem('btvn.cai','1')}catch{}}}else if(c)c.hidden=true};
const cai=async()=>{const e=dp;if(!e)return;dp=null;e.prompt();await e.userChoice.catch(()=>{});ve()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;ve()});addEventListener('appinstalled',()=>{dp=null;try{localStorage.setItem('btvn.cai','1')}catch{}ve()});
if($('#cai-go'))$('#cai-go').onclick=cai;if($('#cai-ok'))$('#cai-ok').hidden=!APP;if(AND&&$('#os-and'))$('#os-ios').before($('#os-and'));ve();
if(APP)navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
 const moi=()=>{if($('#moi'))return;const d=document.createElement('div');d.id='moi';d.setAttribute('role','status');d.innerHTML='Trang có nội dung mới. <button>Tải lại</button>';d.lastChild.onclick=()=>location.reload();document.body.append(d)};
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data?.ver&&e.data.ver!==document.body.dataset.v)moi()});
 const dk=()=>navigator.serviceWorker.register('/sw.js').then(r=>{let t=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-t>6e5){t=Date.now();r.update().catch(()=>{})}})}).catch(()=>{});
 document.readyState==='complete'?dk():addEventListener('load',dk)}
}
