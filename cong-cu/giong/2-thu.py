# Chọn giọng, cảm xúc rồi thu từng câu. Cần mở máy chủ thử của Xưởng Short ở cổng 8123. Chạy: python3 2-thu.py (thêm -f để thu lại hết)
import json, base64, sys, os, re, hashlib, time
from playwright.sync_api import sync_playwright
# nhân vật: (kiểu, giọng). Ghi "số màn|tên" nếu màn đó dùng giọng khác
G = {'vy': ('co_gai', 'linh'), 'nvy': ('co_gai', 'linh'), 'vyg': ('co_gai', 'linh'), 'bin': ('em_be', 'bi'), 'ba': ('ma', 'bay'), 'gau': ('con_vat', 'mimi'), 'me': ('me', 'ha'), '3|gia': ('me', 'lan'), '9|gia': ('co_gai', 'linh'), 'hx': ('ba_gia', 'bay'), 'ong': ('ong_gia', 'tu'),
     'tn': ('nam_tre', 'khoa'), 'khoa': ('nam_tre', 'khoa'), 'rad': ('phu_nu', 'lan'), 'txt': ('nam_tre', 'nam'), 'loa': ('phu_nu', 'lan'), 'uot': ('be_gai', 'bong'), 'can': ('be_trai', 'ty'), 'doi': ('be_trai', 'ty'), 'cuoi': ('em_be', 'bi'), 'ngoai': ('ba_gia', 'bay'), 'kin': ('ma', 'mo'), 'nhai': ('ma', 'mo')}
CX = {'Suỵt': 'thi_tham', 'Chút xíu': 'nhe_nhom', 'Mưa nữa': 'quyet_tam', 'Nhốt được': 'vui', 'không có mắt thiệt': 'so_hai', 'Tắt!': 'hoang_loan', 'ồn quá': 'hoang_loan', 'Có chị đây': 'diu_dang', 'Đồng hồ sắp': 'hoang_loan', 'Mau lên': 'hoang_loan', 'Khoan': 'hoang_loan', 'bà tới liền': 'hoang_loan', 'bóng của em': 'so_hai', 'mà ngủ gì': 'cau_kinh', 'trong tủ có người': 'lanh_lung', 'bà đi ngang em kìa': 'vui', 'Hay quá': 'vui', 'Gấu này': 'nghi_ngo', 'Chơi với tớ': 'vui', 'À... ơi': 'diu_dang', 'Cháu đang ôm': 'nghi_ngo', 'Bin ngủ với mẹ': 'diu_dang', 'thò đầu ra rồi': 'so_hai',
      'trốn tìm đi chị': 'vui', 'Ngon ghê': 'vui', 'uống giỏi quá': 'so_hai', 'Bắt được chị': 'vui', 'Lẹ lên, lẹ': 'hoang_loan', 'thấy rồi hả': 'lanh_lung', 'Kẻ Nhại': 'lanh_lung', 'áo mưa mẹ khô': 'nghi_ngo', 'ai đang đứng đó': 'so_hai', 'Ra xách đồ': 'diu_dang', 'Sao con rắc muối': 'buon', 'không trả lời mẹ': 'buon', 'Vy ơi!': 'diu_dang', 'Dạ!': 'bat_ngo', 'Ai ở nhà với con': 'nghi_ngo', 'con ngủ chưa': 'diu_dang', 'Mẹ chờ cửa': 'diu_dang', 'Sáng rồi! Cảm ơn': 'vui', 'Phơi luôn': 'quyet_tam', 'Đi! Đi!': 'hoang_loan', 'Trúng mũi': 'dau', 'phơi tám cái': 'nghi_ngo', 'sao xe nặng': 'nghi_ngo', 'Qua được rồi': 'vui',
      'quay lại đây': 'diu_dang', 'Rớt luôn đi': 'cau_kinh', 'rớt tiền kìa': 'bat_ngo', 'Chị ở đây nè': 'vui', 'Giỏi thì chạy': 'dac_y', 'nó nặng thêm': 'hoang_loan', 'Ngoại dặn rồi': 'quyet_tam', 'Chị mua gì?': 'vui', 'Dễ thương ghê': 'vui', 'mình nói chuyện với ai': 'so_hai', 'lấy mặt của tui': 'so_hai', 'xin nghỉ việc': 'met_moi', 'Tim ai nghe': 'do_danh', 'Hai chị em mua': 'vui', 'Hai anh em mua': 'vui', 'Nó... theo tới': 'so_hai', 'tới rồi kìa': 'nhe_nhom', 'Cầu gãy!': 'hoang_loan', 'Ngoan ghê': 'dac_y', 'xoài đây': 'nhe_nhom', 'Khỏi chạy theo': 'dac_y', 'Coi phim hoài': 'dac_y', 'Ui da': 'dau', 'Chị hé kìa': 'vui', 'em tới cửa hàng rồi': 'thuong', 'Nhai hổng': 'buon', 'Về nha chị': 'vui', 'Con ra trường': 'quyet_tam', 'học kỳ trước': 'vui', 'Sao có tên mình': 'so_hai', 'mình là ai': 'so_hai', 'mở cửa cho con': 'buon', 'chị xinh': 'vui', 'Cảm ơn chị': 'vui',
      'Câu đó của tui': 'gian', 'Mẹ! Con nè': 'hoang_loan', 'Nó giả con đó': 'hoang_loan', 'có tim nè': 'bat_ngo', 'không có tim!': 'so_hai', 'ngủ ngáy to': 'vui', 'Nó dữ quá': 'hoang_loan', 'Đừng tới đây': 'gian', 'đứa nào': 'hoang_loan', 'Con là đứa': 'so_hai', 'dậy đi em': 'hoang_loan', 'làm Bin luôn nha': 'do_danh', 'Gỡ... gỡ': 'hoang_loan', 'em ghê': 'met_moi', 'Đi đi cháu': 'diu_dang', 'giống mẹ cháu': 'diu_dang', 'cho em với': 'van_xin', 'Vô đây cháu': 'thi_tham'}
# Không dùng cảm xúc 'thi_tham' của Xưởng Short: nó trộn thêm tiếng xì nên nghe bị rè. 'hoi_hop' là nói khẽ, nín thở, sạch tiếng.
def cx(c): r = cx0(c); return 'hoi_hop' if r == 'thi_tham' else r
def cx0(c):
    for k, v in CX.items():
        if k in c['chu']: return v
    d = {'vy': 'thi_tham', 'nvy': 'lanh_lung', 'vyg': 'lanh_lung', 'bin': 'thuong' if c['so'] > 8 else 'lanh_lung', 'ba': 'buon', 'gau': 'vui', 'me': 'nghi_ngo' if c['so'] == 9 else 'diu_dang', 'gia': 'diu_dang', 'cuoi': 'lanh_lung', 'kin': 'thi_tham', 'nhai': 'lanh_lung', 'loa': 'lanh_lung', 'rad': 'lanh_lung', 'tn': 'vui'}.get(c['ai'], 'thuong')
    if c['ai'] == 'vy' and c['so'] > 1: d = 'nghi_ngo' if c['chu'].endswith('?') else 'quyet_tam' if c['o'] == 'goi' else 'cau_kinh' if c['o'] == 'nham' else 'so_hai' if '...' in c['chu'] else 'thi_tham' if c['o'] == 'ranh' else 'quyet_tam'
    return d
JS = '''async(c)=>{const G=await import('/js/giong.js');const k={loi:c.loi,cam_xuc:c.cx,tieng:'',nv:'a'};await G.thuMotCau(k,{id:'a',vai:c.vai,ten:'',tinh:'',giong:{mp:c.mp}},null,'free');const x=k.am.x,b=new Uint8Array(new Int16Array(Float32Array.from(x,v=>Math.max(-1,Math.min(1,v))*32000)).buffer);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}'''
ds = []
for c in json.load(open('/tmp/gg/cau.json')):
    g = G.get(f"{c['so']}|{c['ai']}") or G[c['ai']]; loi = re.sub(r'\(.*?\)', '', c['chu']).strip(' .') + ('' if c['chu'][-1] in '!?)' else '.'); ds.append(dict(c, loi=loi.strip(), cx=cx(c), vai=g[0], mp=g[1], f=f"/tmp/gg/wav/{c['so']}-{c['ai']}-{hashlib.md5(('%s|%s|%s' % (c['so'], c['ai'], c['chu'])).encode()).hexdigest()[:10]}.raw"))
json.dump(ds, open('/tmp/gg/ds.json', 'w'), ensure_ascii=False)
with sync_playwright() as p:
    t0 = time.time(); b = p.chromium.launch(); g = b.new_page(); g.goto('http://localhost:8123/'); g.wait_for_timeout(1500)
    for c in ds:
        if os.path.exists(c['f']) and os.path.getsize(c['f']) > 20000 and '-f' not in sys.argv: continue
        try: open(c['f'], 'wb').write(base64.b64decode(g.evaluate(JS, c))); print(c['so'], c['ai'], round(time.time() - t0), flush=True)
        except Exception as e: print('LOI', c['chu'], str(e)[:200], flush=True)
    b.close()
