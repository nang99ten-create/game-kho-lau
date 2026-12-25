# Chọn giọng, cảm xúc rồi thu từng câu. Cần mở máy chủ thử của Xưởng Short ở cổng 8123. Chạy: python3 2-thu.py (thêm -f để thu lại hết)
import json, base64, sys, os
from playwright.sync_api import sync_playwright
G = {'vy': ('co_gai', 'linh'), 'bin': ('em_be', 'bi'), 'ba': ('ma', 'bay'), 'gau': ('con_vat', 'mimi'), 'me': ('me', 'ha')}
CX = {'Suỵt': 'thi_tham', 'Chút xíu': 'nhe_nhom', 'Mưa nữa': 'quyet_tam', 'Nhốt được': 'vui', 'không có mắt thiệt': 'so_hai', 'Tắt!': 'hoang_loan', 'ồn quá': 'hoang_loan', 'Có chị đây': 'diu_dang', 'Đồng hồ sắp': 'hoang_loan', 'Bịt nó': 'hoang_loan', 'Mau lên': 'hoang_loan', 'Khoan': 'hoang_loan', 'bà tới liền': 'hoang_loan', 'bóng của em': 'so_hai', 'mà ngủ gì': 'cau_kinh', 'trong tủ có người': 'lanh_lung', 'bà đi ngang em kìa': 'vui', 'Hay quá': 'vui', 'Gấu này': 'nghi_ngo', 'Chơi với tớ': 'vui', 'À... ơi': 'diu_dang', 'Cháu đang ôm': 'nghi_ngo', 'Bin ngủ với mẹ': 'diu_dang', 'thò đầu ra rồi': 'so_hai'}
LOI = {'1 tin nhắn': 'một tin nhắn'}
def cx(c):
    for k, v in CX.items():
        if k in c['chu']: return v
    return {'vy': 'thi_tham', 'bin': 'lanh_lung', 'ba': 'buon', 'gau': 'vui', 'me': 'diu_dang'}[c['ai']]
JS = '''async(c)=>{const G=await import('/js/giong.js');const k={loi:c.loi,cam_xuc:c.cx,tieng:'',nv:'a'};await G.thuMotCau(k,{id:'a',vai:c.vai,ten:'',tinh:'',giong:{mp:c.mp}},null,'free');const x=k.am.x,b=new Uint8Array(new Int16Array(Float32Array.from(x,v=>Math.max(-1,Math.min(1,v))*32000)).buffer);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}'''
ds = []
for i, c in enumerate(json.load(open('/tmp/gg/cau.json'))): ds.append(dict(c, i=i, loi=LOI.get(c['chu'], c['chu']), cx=cx(c), vai=G[c['ai']][0], mp=G[c['ai']][1], f=f"/tmp/gg/wav/{c['so']}-{c['ai']}-{i:03d}.raw"))
json.dump(ds, open('/tmp/gg/ds.json', 'w'), ensure_ascii=False)
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('http://localhost:8123/'); g.wait_for_timeout(1500)
    for c in ds:
        if os.path.exists(c['f']) and '-f' not in sys.argv: continue
        try: open(c['f'], 'wb').write(base64.b64decode(g.evaluate(JS, c))); print(c['i'], end=' ', flush=True)
        except Exception as e: print('LOI', c['i'], str(e)[:200], flush=True)
    b.close()
