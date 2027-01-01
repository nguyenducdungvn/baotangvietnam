# Nhập danh bạ (chi_ghim) từ dot-N/du-lieu.json vào src/bao-tang.json: python3 tools/nhap.py <du-lieu.json> <ngày>
# Bỏ qua nơi có ghi chú thuộc quân đội cho đến khi có nguồn nói nơi đó đón khách.
import json,sys
S=json.load(open(sys.argv[1]));D=json.load(open('src/bao-tang.json'));I={b['id'] for b in D};n=bo=0
for x in S:
  if x['id'] in I or not x.get('chi_ghim'):continue
  if 'quân đội' in (x.get('ghi_chu_noi_bo') or ''):bo+=1;continue
  D.append(dict(id=x['id'],n=x['ten'],t={'tu-nhan':'p','nha-nuoc':'s','di-tich':'d'}.get(x['loai'],''),y=x['nam'],a=x['dia_chi'],pv=x['tinh'],mi=x['mien'],cu=', '.join(filter(None,[x['tinh_cu'],x.get('ten_en'),*(x['ten_khac'] or [])])),cd=x['chu_de'],lat=x['lat'],lng=x['lng'],ap=int(bool(x.get('toa_do_gan_dung'))),web=x['web'] or '',src=x['nguon'],ph=[],g=1,ngay=sys.argv[2]));n+=1
open('src/bao-tang.json','w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in D)+'\n]\n');print('thêm',n,'giữ lại',bo,'tổng',len(D))
