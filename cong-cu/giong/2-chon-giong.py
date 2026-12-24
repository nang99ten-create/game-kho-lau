import json,re
K=dict(vai='nhat_gan',mp='teo')
G={1:dict(kho=K,bac=dict(vai='bo',mp='bo_ba')),2:dict(kho=K,con=dict(vai='con_vat',mp='mimi'),tay=dict(vai='ma_nam',mp='quy')),
3:dict(linh=dict(vai='co_gai',mp='linh'),co=dict(vai='ma',mp='mo'),gam=dict(vai='quai_vat',mp='quy')),
4:dict(teo=dict(vai='nam_tre_2',mp='tuan'),khach=dict(vai='ma',mp='mo'),loa=dict(vai='robot',mp='ai')),
5:dict(na=dict(vai='be_gai',mp='na'),ba=dict(vai='phu_thuy',mp='phu'),that=dict(vai='ba_gia',mp='bay')),
6:dict(chu=dict(vai='nam_tram',mp='hung'),ma2=dict(vai='ma',mp='ha'),khach=dict(vai='phu_nu',mp='vy')),
7:dict(khoa=dict(vai='nam_tre',mp='khoa'),bup=dict(vai='be_gai',mp='bong'),ngoai=dict(vai='ma',mp='ty')),
8:dict(vy=dict(vai='thieu_nu',mp='thao'),tai=dict(vai='ma_nam',mp='quy'),chi=dict(vai='phu_nu',mp='lan'),anh=dict(vai='nam_tre',mp='nam')),
9:dict(my=dict(vai='co_gai',mp='mai'),bong=dict(vai='ma',mp='mai'),that=dict(vai='co_gai',mp='mai'),toi=dict(vai='ma',mp='mai')),
10:dict(chu=dict(vai='ong_gia',mp='tu'),tu=dict(vai='ma',mp='bi'),ca=dict(vai='ma_nam',mp='nam'),kho=K)}
MA={(3,'co'),(4,'khach'),(8,'tai'),(9,'bong'),(10,'tu')}
R={ # câu riêng
'Rón rén':'thi_tham','Hức':'khoc','Suỵt':'thi_tham','Tui là rau':'thi_tham','Khò':'met_moi','khò khò':'met_moi','CHAY?!':'bat_ngo','Trả chân':'gian','Chạy!':'hoang_loan','THÀ GẶP':'het','Trời ơi, đúng thứ':'vui','Đã quá':'vui','Bài tủ':'vui','cục đường phèn':'xau_ho','Cảm ơn chị':'nhe_nhom','Chuyển khoản':'mia_mai','MỘT SAO':'de_doa','Đừng một sao':'van_xin','ÂM PHỦ':'bat_ngo','Mập lên rồi':'do_danh','Lại đây ngoại':'do_danh','Khai mau':'gian','Cay!':'dau','Chói!':'gian','trả lương':'xau_ho','bà kêu con GIỮ':'cau_kinh','Ma mà cũng':'mia_mai','Tao thấy hết':'quyet_tam','đừng giết':'van_xin','Nhột':'cuoi_dien','ngày xưa':'diu_dang','Hết đau':'nhe_nhom','Vứt anh':'de_doa','Vứt mày':'gian','cho con xuống':'van_xin','Mẹ ơi':'thi_tham','Mẹ gọi':'hoang_loan','tăng ca ba ngày':'met_moi','hết hồn':'nhe_nhom','Chỉ có tui':'de_doa','Cho tôi ra':'van_xin','là BÓNG hả':'so_hai','Sáu giờ sáng':'dac_y','cô làm y':'dac_y','Đập là mở':'hoang_loan','HẮT XÌ':'het','Đã nói LẠNH':'gian','Chú ngủ ở đó':'lanh_lung','Rồi rồi':'met_moi','Cửa khoá kỹ':'de_doa','Ngủ thôi':'nhe_nhom','Có... có mắt':'hoang_loan','Bật lại':'hoang_loan','XƯƠNG mà bác':'xau_ho','Đẹp trai':'dac_y','ninja':'dac_y','Đừng dùng em':'van_xin','cho mượn đó':'diu_dang','Hả?!':'bat_ngo','cho tụi em vô':'van_xin','Tụi em theo nhắc':'diu_dang','Đừng đuổi':'van_xin','sợ lắm':'so_hai','Thôi thôi':'hoang_loan','Đừng! Đừng':'hoang_loan','chờ':'thuong','Đừng chớp mắt':'thi_tham','Trống trơn':'nghi_ngo','Điểm danh':'vui','Khách cho thêm':'vui','Nóng! ':'dau','cỡ hai mươi':'thuong','ăn cho nổi':'cau_kinh','mướp':'thuong'}
SO={'12 tầng':'mười hai tầng','tầng 13':'tầng mười ba','số 10':'số mười','tủ 11':'tủ mười một','Hức... hức...':'Hức, hức...','Khò... Hả?':'Khò, khò. Hả?','(ráng đứng im...)':''}
def cx(c):
  t=c['chu']; 
  for k,v in R.items():
    if k in t: return v
  if (c['so'],c['ai']) in MA: return 'lanh_run' if 'ạnh' in t else 'buon' if t.count('...') else 'lanh_lung'
  if '?!' in t: return 'bat_ngo'
  if re.search(r'\b(Ê ê|Trời|Đừng|Khoan|Chết rồi|Ủa|Thôi)',t): return 'bat_ngo' if '!' in t or 'Ủa' in t else 'nghi_ngo'
  if c['o']=='nham': return 'hai_huoc' if c['ai'] in('kho','bac') else 'cau_kinh'
  if c['o']=='goi': return 'quyet_tam' if t.endswith('!') else 'nghi_ngo'
  if t.endswith('?'): return 'nghi_ngo'
  if t.count('...')>1: return 'so_hai'
  if t.endswith('!'): return 'bat_ngo'
  return 'hai_huoc' if c['ai']=='kho' else 'thuong'
ds=[]
for i,c in enumerate(json.load(open('/tmp/cau.json'))):
  t=c['chu']
  for a,b in SO.items(): t=t.replace(a,b)
  if not t: continue
  g=G[c['so']][c['ai']]; ds.append(dict(i=i,so=c['so'],ai=c['ai'],chu=c['chu'],loi=t,cx=cx(c),**g))
json.dump(ds,open('ds.json','w'),ensure_ascii=False); print(len(ds)); 
for c in ds: print(c['so'],c['ai'],c['cx'],'|',c['loi']) if c['i']%4==0 else None
