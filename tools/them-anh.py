# Thêm ảnh cho bài đã đăng: python3 tools/them-anh.py <thư mục dot-N>  (đọc anh-bo-sung.json và anh/)
import json,sys
from PIL import Image
P=sys.argv[1].rstrip('/')+'/';D=json.load(open('src/bao-tang.json'));M={b['id']:b for b in D}
for a in json.load(open(P+'anh-bo-sung.json')):
  b=M[a['id']];f=a['tep'].rsplit('.',1)[0]
  if any(p['f']==f for p in b['ph']):continue
  m=Image.open(P+'anh/'+a['tep']).convert('RGB');w,h=m.size
  if not b['ph']:
    c=1200/630;nw,nh=(w,int(w/c)) if w/h<c else (int(h*c),h);l,t=(w-nw)//2,(h-nh)//2
    m.crop((l,t,l+nw,t+nh)).resize((1200,630)).save(f'public/assets/og/{a["id"]}.jpg',quality=82)
  m.thumbnail((800,800));m.save(f'public/assets/img/{f}.webp',quality=78)
  b['ph'].append(dict(f=f,c=a['chu_thich'],by=a['tac_gia'],lic=a['giay_phep'],lu=a['giay_phep_link'] or a['link'],u=a['link'],w=m.width,h=m.height));print(a['id'],f)
open('src/bao-tang.json','w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in D)+'\n]\n')
