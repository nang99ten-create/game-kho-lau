# Chơi thử tự động bằng Chrome: kéo thả thật bằng chuột, chụp hình các cảnh. Chạy: python3 cong-cu/thu.py
import http.server, threading, functools, os, sys
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); O = sys.argv[1] if len(sys.argv) > 1 else '/tmp/thu'; os.makedirs(O, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
MON = dict(radio=(155, 373), ot=(300, 398), rau=(490, 372), quat=(938, 660), nap=(940, 915), cai=(150, 1040), dao=(330, 1092), ca=(934, 1095), da=(151, 1798)); DEN = dict(noi=(670, 1400), bac=(580, 800), meo=(180, 1450), bep=(600, 1780), cai=(150, 1040))
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required']); g = b.new_context(viewport={'width': 390, 'height': 760}, device_scale_factor=2).new_page(); loi = []
    g.on('pageerror', lambda e: loi.append(str(e))); g.on('console', lambda m: loi.append(m.text) if m.type == 'error' else 0); g.on('response', lambda r: loi.append(f'{r.status} {r.url}') if r.status >= 400 else 0)
    g.goto(f'http://127.0.0.1:{sv.server_port}/#thu'); g.wait_for_selector('#chu:not([hidden])'); g.wait_for_timeout(500); n = [0]
    def chup(t): g.screenshot(path=f'{O}/{n[0]:02d}_{t}.png'); n[0] += 1
    def tua(d): g.evaluate("d=>{const{s,M}=THU;for(let i=0;i<d*30;i++)if(!s.xong)M.buoc(s,1/30)}", d); g.wait_for_timeout(120)
    def ranh():
        for _ in range(60):
            if g.evaluate("()=>!THU.s.viec||!!THU.s.ket"): return
            tua(.4)
    def keo(k, v, chup_giua=None):
        ranh(); r = g.locator('#c').bounding_box(); f = r['width'] / 1080; (x, y), (u, w) = MON[k], DEN[v]; g.mouse.move(r['x'] + x * f, r['y'] + y * f); g.mouse.down(); g.mouse.move(r['x'] + (x + u) / 2 * f, r['y'] + (y + w) / 2 * f, steps=3); g.mouse.move(r['x'] + u * f, r['y'] + w * f, steps=3)
        if chup_giua: g.wait_for_timeout(60); chup(chup_giua)
        g.mouse.up(); g.wait_for_timeout(60)
    chup('trang_chu'); g.click('text=Chọn màn'); g.wait_for_timeout(200); chup('chon_man'); g.click('#man button'); g.wait_for_timeout(700); chup('mo_man'); g.click('#loa2'); g.wait_for_timeout(200); chup('am_luong_trong_man'); t0 = g.evaluate('THU.s.t'); g.wait_for_timeout(300); assert g.evaluate('THU.s.t') == t0, 'chưa dừng game'; g.locator('#vn').fill('0.2'); assert g.evaluate('THU.A.chinh.nhac') == 0.2; g.click('#tiep'); g.wait_for_timeout(200); assert g.evaluate('THU.s.t') > t0, 'không chơi tiếp'; tua(4); chup('mo_man_2')
    keo('nap', 'noi', 'dang_keo'); tua(.9); chup('nap'); keo('da', 'noi'); tua(1); chup('da'); keo('rau', 'noi'); tua(.8); ranh_ = 0; tua(2.3); tua(.8); chup('soi_noi'); keo('dao', 'cai'); tua(1.4); chup('got'); keo('cai', 'bac'); tua(.8); chup('cu_cai'); keo('ca', 'meo'); tua(.8); chup('ca'); keo('radio', 'bac')
    tua(1); chup('thang_1'); tua(2.6); chup('thang_2'); tua(2.4); chup('thang_3'); tua(1.9); chup('thang_4'); tua(1.8); chup('thang_5'); tua(2.6); chup('thang_6'); tua(3); g.wait_for_timeout(1500); chup('ket_thang'); print('kết', g.evaluate("[THU.s.ket,THU.s.tim]"))
    g.click('#k1'); g.wait_for_timeout(200); keo('cai', 'bac'); tua(.5); chup('tha_nham'); keo('radio', 'bac'); tua(2.9); chup('hat'); keo('ot', 'noi'); tua(1.2); chup('ot'); keo('quat', 'bep'); tua(.9); chup('quat'); ranh(); tua(.8); chup('thua_1'); tua(1.6); chup('thua_2'); tua(3.2); chup('thua_3'); tua(3); g.wait_for_timeout(900); chup('ket_thua'); print('kết', g.evaluate("[THU.s.ket,THU.s.tim]"))
    g.click('#ket [data-di=chon]'); g.wait_for_timeout(200); chup('chon_man_2'); g.click('#chon [data-di=chu]'); g.click('#loa'); g.wait_for_timeout(200); chup('am_thanh'); print('âm', g.evaluate("THU.A.ngu()?.state"), 'LỖI:', loi); b.close()
