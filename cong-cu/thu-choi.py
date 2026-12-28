# Chơi thật bằng chuột mọi màn như người chơi thường, giữa chừng đóng trang mở lại. Chạy: python3 cong-cu/thu-choi.py [thư mục]
import http.server, threading, functools, os, sys, time
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); O = sys.argv[1] if len(sys.argv) > 1 else '/tmp/choi'; os.makedirs(O, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self): self.send_response(200); self.end_headers(); self.wfile.write(b'{}')
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required']); x = b.new_context(viewport={'width': 390, 'height': 760}, device_scale_factor=2); loi = []
    def mo():
        g = x.new_page(); g.on('pageerror', lambda e: loi.append(str(e))); g.on('console', lambda m: loi.append(m.text) if m.type == 'error' else 0); g.goto(f'http://127.0.0.1:{sv.server_port}/#thu'); g.wait_for_selector('#chu:not([hidden])'); return g
    g = mo(); g.wait_for_timeout(300); g.screenshot(path=f'{O}/00.png'); n = g.evaluate('THU.MAN.length')
    def tua(d): g.evaluate("d=>{const{s,man}=THU;for(let i=0;i<d*30;i++)if(!s.xong)man.M.buoc(s,1/30)}", d); g.wait_for_timeout(40)
    def ranh():
        for _ in range(120):
            if g.evaluate("()=>!THU.s.viec||!!THU.s.ket"): return
            tua(.4)
    def vao(so): g.wait_for_function(f"()=>THU.man.so==={so}&&THU.s&&!THU.s.xong&&!document.getElementById('choi').hidden", timeout=20000)
    tu = int(os.environ.get('TU', 1)); g.evaluate("""t=>{for(let i=1;i<t;i++)localStorage.setItem('tu_'+i,JSON.stringify({sao:2,ket:{thang:1}}))}""", tu); g.close(); g = mo(); g.click('#bchoi'); vao(tu)  # TU=5: bắt đầu từ màn 5
    for so in range(int(os.environ.get('TU', 1)), n + 1):
        ranh(); buoc = g.evaluate("()=>THU.man.cach[1].ds.map(b=>b.tro?null:b)"); goi = g.evaluate("()=>THU.man.M.goiY(THU.s)[0]"); assert not buoc[0] or goi == buoc[0][0], (so, goi, buoc[0])
        for i, b_ in enumerate(buoc):
            if b_ is None:  # cách chơi mới: ngón tay tự chơi chỉ chỗ, chuột thật làm theo
                ranh(); r = g.locator('#c').bounding_box(); f = r['width'] / 1080; nhan = False; n0 = g.evaluate("()=>Object.keys(THU.s.co).length"); t0 = time.time()
                while time.time() - t0 < 60:
                    v = g.evaluate("()=>{const s=THU.s,q=s.tro;return{x:!!s.viec||!!s.ket,tim:s.tim,p:q&&THU.man.D.tro[q.b.tro].tu(s,q)}}")
                    if v['x']: break
                    q = v['p']
                    if q and q['xuong']:
                        g.mouse.move(r['x'] + q['x'] * f, r['y'] + q['y'] * f)
                        if not nhan: g.mouse.down(); nhan = True
                    elif nhan: g.mouse.up(); nhan = False
                    g.wait_for_timeout(12)
                if nhan: g.mouse.up()
                k = g.evaluate("()=>[THU.s.viec?.k,THU.s.tim,THU.s.sai]"); print('  ', so, 'lượt', i + 1, k, round(time.time() - t0, 1), 'giây', flush=True); assert v['x'], (so, i, 'kẹt')
                if v['x'] and v['tim'] == 0 and k[0] == 'thua': raise SystemExit(f'màn {so} thua')
                if g.evaluate("()=>!THU.man.D.buoc.find(b=>b.viec===THU.s.viec?.k)?.dung"): buoc.insert(i + 1, None)
                continue
            k, d = b_
            ranh(); assert g.evaluate("()=>!THU.s.ket"), (so, k, 'thua sớm'); r = g.locator('#c').bounding_box(); f = r['width'] / 1080; a, c2, cham = g.evaluate("([k,d])=>{const m=THU.man.M.MON[k];return[[m.x,m.y],d?THU.man.M.tam(THU.s,d):null,!!m.cham]}", [k, d]); X = lambda q: (r['x'] + q[0] * f, r['y'] + q[1] * f)
            if cham: g.mouse.click(*X(a))
            elif (so + i) % 2: g.mouse.move(*X(a)); g.mouse.down(); g.mouse.move(*X([(a[0] + c2[0]) / 2, (a[1] + c2[1]) / 2]), steps=3); g.mouse.move(*X(c2), steps=3); g.mouse.up()
            else: g.mouse.click(*X(a)); g.wait_for_timeout(40); g.mouse.click(*X(c2))
            g.wait_for_timeout(50); assert g.evaluate("()=>!!THU.s.viec"), (so, k, d, 'không ăn')
        ranh(); tua(60); g.wait_for_selector('#ket:not([hidden])', timeout=5000); g.wait_for_timeout(1200 if so in (2, n) else 50); g.screenshot(path=f'{O}/{so:02d}.png'); print(so, g.inner_text('#kt'), '| nút:', g.inner_text('#k1'))
        if so == 2 and n > 2:  # tắt máy sau màn 2, mở lại
            g.close(); g = mo(); print('   mở lại, nút trang chủ:', g.inner_text('#bchoi')); g.click('text=Chọn màn'); g.wait_for_timeout(500); g.screenshot(path=f'{O}/02c.png'); print('   màn mở được:', g.locator('#man [data-man]').count()); g.click('#chon [data-di=chu]'); g.click('#bchoi'); vao(3)
        elif so < n: g.click('#k1'); vao(so + 1)
    print('LỖI:', loi); b.close()
