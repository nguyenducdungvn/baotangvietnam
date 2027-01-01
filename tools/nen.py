# Thêm sông, đường lớn, vùng đô thị (Natural Earth 1:10m, phạm vi công cộng) vào src/ban-do.json, chỉ phần trong đất liền Việt Nam.
# Tải các tệp geojson từ github.com/nvkelso/natural-earth-vector vào một thư mục rồi chạy: python3 tools/nen.py <thư mục>
import json,sys,math
D=sys.argv[1]+'/';K,X0=50,101.7
mer=lambda a:math.log(math.tan(math.pi/4+a*math.pi/360))*180/math.pi
N0=mer(23.75);P=lambda p:((p[0]-X0)*K,(N0-mer(p[1]))*K)
L=lambda f:json.load(open(D+f))['features']
vn=[f for f in L('vn.json') if f['properties']['ADM0_A3']=='VNM'][0]['geometry']['coordinates']
R=[p[0] for p in vn if len(p[0])>60]
def ins(x,y):
  for r in R:
    c=False;j=len(r)-1
    for i in range(len(r)):
      a,b=r[i],r[j]
      if(a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:c=not c
      j=i
    if c:return True
  return False
def dp(p,e):
  if len(p)<3:return p
  (ax,ay),(bx,by)=p[0],p[-1];dx,dy=bx-ax,by-ay;l=math.hypot(dx,dy);m=k=0
  for i in range(1,len(p)-1):
    d=abs(dy*(p[i][0]-ax)-dx*(p[i][1]-ay))/l if l else math.hypot(p[i][0]-ax,p[i][1]-ay)
    if d>m:m,k=d,i
  return dp(p[:k+1],e)[:-1]+dp(p[k:],e) if m>e else [p[0],p[-1]]
def path(q,z=''):
  s=dp([P(p) for p in q],.12);o='';c=(0,0)
  for i,p in enumerate(s):
    n=(round(p[0]*10),round(p[1]*10));o+=('l' if i else 'M')+f"{n[0]-c[0] if i else n[0]} {n[1]-c[1] if i else n[1]}".replace(' -','-');c=n
  return o+z
def lines(f):
  o=''
  for x in L(f):
    g=x['geometry']
    if not g:continue
    for l in(g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]):
      cur=[]
      for p in l+[[0,0]]:
        if 102<p[0]<109.6 and 8.4<p[1]<23.5 and ins(p[0],p[1]):cur.append(p)
        else:
          if len(cur)>1:o+=path(cur)
          cur=[]
  return o
m=json.load(open('src/ban-do.json'));m['song']=lines('ne_10m_rivers_lake_centerlines.json');m['duong']=lines('ne_10m_roads.json')
u=''
for x in L('ne_10m_urban_areas.json'):
  g=x['geometry']
  for p in(g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
    r=p[0];cx=sum(a[0] for a in r)/len(r);cy=sum(a[1] for a in r)/len(r)
    if 102<cx<109.6 and 8.4<cy<23.5 and ins(cx,cy):u+=path(r,'z')
m['dothi']=u;json.dump(m,open('src/ban-do.json','w'),separators=(',',':'));print({k:len(m[k]) for k in('land','song','duong','dothi')})
