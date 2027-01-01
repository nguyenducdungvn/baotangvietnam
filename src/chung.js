// Dùng chung cho bản dựng (tools/build.mjs) và trình duyệt
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const U=id=>'/bao-tang/'+id+'/';
const CD={'lich-su':'Lịch sử','khao-co':'Khảo cổ','chien-tranh':'Chiến tranh','dan-toc':'Dân tộc','my-thuat':'Mỹ thuật','gom':'Gốm','nghe-thu-cong':'Nghề thủ công','am-thuc':'Ẩm thực','trang-phuc':'Trang phục','thien-nhien':'Thiên nhiên','y-hoc':'Y học','nhiep-anh':'Nhiếp ảnh','kien-truc':'Kiến trúc','lang-que':'Làng quê','khoa-hoc':'Khoa học','nhan-vat':'Nhân vật'};
const MI={bac:'Miền Bắc',trung:'Miền Trung',nam:'Miền Nam'},TY={p:'Tư nhân',s:'Nhà nước',d:'Di tích, nhà lưu niệm','':'Chưa rõ loại'};
const nd=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
// ---- hình vẽ kiểu đĩa men lam, dùng cho huy hiệu và nơi chưa có ảnh
const MO={
'lich-su':'M24 11v26M11 24h26M15 15l18 18M33 15 15 33M24 18a6 6 0 1 0 .01 0',
'khao-co':'M14 35h20M18 35V23M30 35V23M24 35V23M13 23h22l-3-5H16zM20 18l4-6 4 6',
'chien-tranh':'M11 26c5 1 8-1 10-5 1-5 5-7 9-5l5 1-4 3c0 8-5 12-12 12l-4 4M21 21c-3-4-3-7-2-10 4 2 7 4 8 8',
'dan-toc':'M10 21 24 10l14 11M14 20v8h20v-8M16 28v9M24 28v9M32 28v9M21 28v-5h6v5',
'my-thuat':'M13 13h22v22H13zM17 30l6-8 4 5 3-3 3 6M29 18.500a1 1 0 1 0 .01 0',
'gom':'M20 11h8M21 11c0 5-7 7-7 14 0 6 4 9 6 12h8c2-3 6-6 6-12 0-7-7-9-7-14M15 22c3 3 6-2 9 0s6 3 9 0',
'nghe-thu-cong':'M14 34h20M17 34c0-4 2-5 2-9a5 5 0 0 1 10 0c0 4 2 5 2 9M19 24h10M24 20V11M20 14c2 2 6 2 8 0',
'am-thuc':'M11 24h26c0 7-5 12-9 12h-8c-4 0-9-5-9-12zM19 19c-2-3 2-4 0-8M25 19c-2-3 2-4 0-8M31 19c-2-3 2-4 0-8',
'trang-phuc':'M21 11c2 2 4 2 6 0l3 3 5 9-4 2-3-5v5l3 12h-5l-2-10-2 10h-5l3-12v-5l-3 5-4-2 5-9z',
'thien-nhien':'M11 24c5-8 15-9 20-1l6-5v13l-6-5c-5 8-15 6-20-2zM18 22.500a1 1 0 1 0 .01 0M24 20c2 2 2 6 0 8',
'y-hoc':'M13 23h22c0 7-4 11-8 11v3h-6v-3c-4 0-8-4-8-11zM26 23l7-12M19 18c-4-1-5-4-4-7 4 0 6 3 4 7z',
'nhiep-anh':'M11 18h7l2-4h8l2 4h7v17H11zM24 20a6 6 0 1 0 .01 0',
'kien-truc':'M12 20c5 0 9-3 12-9 3 6 7 9 12 9M15 20v15M33 20v15M12 35h24M21 35v-9h6v9',
'lang-que':'M24 37V17M24 19c-5 0-7-3-7-7 5 0 7 3 7 7zM24 26c-5 0-8-3-8-7 5 0 8 3 8 7zM24 26c5 0 8-3 8-7-5 0-8 3-8 7zM24 33c-5 0-8-3-8-7 5 0 8 3 8 7zM24 33c5 0 8-3 8-7-5 0-8 3-8 7z',
'khoa-hoc':'M21 11h6M22 11v9l-8 13c-1 2 0 4 2 4h16c2 0 3-2 2-4l-8-13v-9M18 28h12',
'nhan-vat':'M24 11a6 6 0 1 0 .01 0M12 37c0-8 5-12 12-12s12 4 12 12z',
'bia':'M17 37V16c0-6 14-6 14 0v21M12 37h24M21 19h6M21 24h6M21 29h6',
'chan':'M19 11c-5 1-5 8-3 12h6c2-5 1-12-3-12zM16 26c0 6 6 5 6 0zM30 17c-5 0-6 6-4 11h6c3-4 2-11-2-11zM26 31c0 6 6 5 6 0z',
'nui':'M9 34 18 19l5 8 6-12 10 19zM13 38h22M31 12.500a2 2 0 1 0 .01 0',
'la-ban':'M24 11a13 13 0 1 0 .01 0M29 19l-3 7-7 3 3-7z',
'kinh-lup':'M21 12a9 9 0 1 0 .01 0M28 28l8 8M17 21c0-3 2-4 4-4',
'sao':'M24 11l4 9 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1z',
'chum':'M24 24a4 4 0 1 0 .01 0M24 22c-3-4-3-8 0-11 3 3 3 7 0 11zM24 30c-3 3-3 5 0 8 3-3 3-5 0-8zM20 26c-5 2-8 1-10-2 4-2 7-1 10 2zM28 26c5 2 8 1 10-2-4-2-7-1-10 2z'};
const petals=Array.from({length:16},(_,i)=>`<path transform="rotate(${i*22.5} 24 24)" d="M24 2.200c1.800 1.300 1.800 2.700 0 4-1.800-1.300-1.800-2.700 0-4z"/>`).join('');
const plate=m=>`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.300" class="p0"/><g class="pt" fill="#1c3fae">${petals}</g><circle cx="24" cy="24" r="17" class="p1"/><g transform="translate(5.300 5.300) scale(.78)"><path class="p2" d="${MO[m]||MO['lich-su']}"/></g></svg>`;

const km=(a,b,c,d)=>{const r=Math.PI/180,h=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const kmt=(b,d)=>(b.ap?'khoảng ':'')+(d<10&&!b.ap?d.toFixed(1).replace('.',','):Math.max(1,Math.round(d)).toLocaleString('vi'))+' km';
const row=(b,d,seen)=>`<li><a href="${U(b.id)}" data-h="${b.id}"><div class="th">${b.im?`<img src="/assets/img/${b.im}.webp" alt="" loading="lazy" width="96" height="80">`:plate(b.cd[0])}${seen?'<span class="seal">✓</span>':''}</div><div><h3>${esc(b.n)}</h3><p class="m">${d!=null?`<b>${kmt(b,d)}</b>, `:''}${b.dc?`<b>Đã đóng cửa${b.dc.den?' năm '+b.dc.den:''}</b>. `:b.dong?`<b>${b.dong==2||/^Tạm/.test(b.dong)?'Tạm đóng cửa':b.dong==3||/thử nghiệm/.test(b.dong)?'Đón khách thử nghiệm':'Chưa mở cửa'}</b>. `:''}${esc(b.pv)}. ${TY[b.t]}, ${b.cd.map(c=>CD[c].toLowerCase()).join(', ')}</p><p>${esc(b.g?b.a:b.ld)}</p></div></a></li>`;
