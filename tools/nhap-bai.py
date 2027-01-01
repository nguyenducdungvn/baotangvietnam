# Nhập một đợt bài đã soát: python3 tools/nhap-bai.py <thư mục dot-N> <ngày> [sửa.py]
# sửa.py (tùy chọn) nhận hàm r(cũ, mới) để sửa bai.txt và S[id] để sửa dữ liệu trước khi nhập.
import json,re,sys
from PIL import Image
P=sys.argv[1].rstrip('/')+'/';N=sys.argv[2];T=open(P+'bai.txt').read();S={x['id']:x for x in json.load(open(P+'du-lieu.json'))}
def r(a,b):
  global T
  assert T.count(a)==1,(T.count(a),a);T=T.replace(a,b)
if len(sys.argv)>3:exec(open(sys.argv[3]).read())
T=T.replace('Anh chị','Bạn').replace('anh chị','bạn')
B={b.split('\n')[0].strip():b for b in map(str.strip,re.split(r'(?m)^@id ',T)) if b}
old=open('src/bai.txt').read();assert not any('@'+i+'\n' in old for i in B),'bài đã có'
open('src/bai.txt','w').write(old.rstrip('\n')+''.join('\n\n@'+'\n'.join(l for l in b.split('\n') if l.strip()) for b in B.values())+'\n')
D=json.load(open('src/bao-tang.json'));pos={b['id']:i for i,b in enumerate(D)}
for i in B:
  x=S[i];ph=[]
  for k,a in enumerate(x['anh']):
    f=a['tep'].rsplit('.',1)[0];m=Image.open(P+'anh/'+a['tep']).convert('RGB');w,h=m.size
    if k==0:
      c=1200/630;nw,nh=(w,int(w/c)) if w/h<c else (int(h*c),h);l,t=(w-nw)//2,(h-nh)//2
      m.crop((l,t,l+nw,t+nh)).resize((1200,630)).save(f'public/assets/og/{i}.jpg',quality=82)
    m.thumbnail((800,800));m.save(f'public/assets/img/{f}.webp',quality=78)
    ph.append(dict(f=f,c=a['chu_thich'],by=a['tac_gia'],lic=a['giay_phep'],lu=a['giay_phep_link'] or a['link'],u=a['link'],w=m.width,h=m.height))
  b=dict(id=i,n=x['ten'],t={'tu-nhan':'p','nha-nuoc':'s','di-tich':'d'}[x['loai']],y=x['nam'],a=x['dia_chi'],pv=x['tinh'],mi=x['mien'],cu=', '.join(filter(None,[x['tinh_cu'],x.get('ten_en'),*x['ten_khac']])),cd=x['chu_de'],lat=x['lat'],lng=x['lng'],ap=int(bool(x.get('toa_do_gan_dung'))),web=x['web'] or '',src=x['nguon'],ph=ph,ngay=N)
  if x.get('dong'):b['dong']=x['dong']
  if x.get('tinh_trang')=='da-dong':b['dc']=dict(tu=x['nam'],den=x.get('nam_dong'),ng=x.get('dong_nguon'))
  if i in pos:D[pos[i]]=b
  else:D.append(b)
open('src/bao-tang.json','w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in D)+'\n]\n');print(len(D),'nơi,',sum(not b.get('g') for b in D),'có bài')
