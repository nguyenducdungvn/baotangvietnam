// Vẽ nền bản đồ Việt Nam cho tab Bảo tàng Việt Nam, ghi src/ban-do.json. Chỉ chạy lại khi muốn đổi bản đồ nền:
//   npm i --no-save world-atlas topojson-client && node tools/vnmap.mjs
// Đường bờ biển, biên giới: Natural Earth 1:10m (thuộc phạm vi công cộng), qua gói world-atlas.
// Hoàng Sa, Trường Sa: lấy đủ các đảo có trong Natural Earth, thêm chấm cho đảo chính mà dữ liệu thiếu (tọa độ: Wikipedia, xem 1/1/2027).
import fs from 'fs';import {createRequire} from 'module';import {K,X0,N0,mer} from './vnproj.mjs';const R=createRequire(process.cwd()+'/');
const t=R('topojson-client'),w=R('world-atlas/countries-10m.json'),F=t.feature(w,w.objects.countries).features,polys=g=>(g.type==='Polygon'?[g.coordinates]:g.coordinates).map(p=>p[0]);
const P=([x,y])=>[(x-X0)*K,(mer(N0)-mer(y))*K];
// rút gọn Douglas-Peucker
const dp=(p,e)=>{if(p.length<3)return p;const[a,b]=[p[0],p.at(-1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);let m=0,k=0;for(let i=1;i<p.length-1;i++){const d=L?Math.abs(dy*(p[i][0]-a[0])-dx*(p[i][1]-a[1]))/L:Math.hypot(p[i][0]-a[0],p[i][1]-a[1]);if(d>m){m=d;k=i}}return m>e?[...dp(p.slice(0,k+1),e).slice(0,-1),...dp(p.slice(k),e)]:[a,b]};
const path=r=>{const q=r.map(P),h=q.length>>1,s=[...dp(q.slice(0,h+1),.22).slice(0,-1),...dp(q.slice(h),.22)];let o='',c=[0,0];s.slice(0,-1).forEach((p,i)=>{const n=p.map(v=>Math.round(v*10));o+=(i?'l':'M')+(i?[n[0]-c[0],n[1]-c[1]]:n).join(' ').replace(/ -/g,'-');c=n});return o+'z'};
const mid=r=>[0,1].map(i=>r.reduce((a,b)=>a+b[i],0)/r.length),inb=([x,y],b)=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3];
const HS=[111,15.6,113,17.3],TS=[111.5,6.9,115.95,11.7];
const land=polys(F.find(f=>f.properties.name==='Vietnam').geometry),arch=F.flatMap(f=>polys(f.geometry)).filter(r=>r.length<60&&(inb(mid(r),HS)||inb(mid(r),TS)));
const D=[[111.92,8.6447],[114.3314,11.4294],[114.3667,10.1794],[114.3297,9.8853],[114.48,10.375],[112.9214,7.8919],[113.7086,8.9753],[112.3375,16.8342],[111.6083,16.5347],[111.5853,16.5056],[111.1978,15.7839],[107.7278,20.1333],[107.35,17.1667],[109.1175,15.3808],[103.4833,9.3]];
const out={w:Math.round((117.3-X0)*K),h:Math.round((mer(N0)-mer(5.5))*K),land:land.map(path).join(''),isl:[...arch.map(r=>P(mid(r))),...D.map(P)].map(p=>p.map(v=>+v.toFixed(1)))};
fs.writeFileSync('src/ban-do.json',JSON.stringify(out)+'\n');console.log(out.w,out.h,out.land.length,out.isl.length,'đảo HS/TS từ dữ liệu:',arch.length);
