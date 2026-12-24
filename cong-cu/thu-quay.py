# Thử chế độ dev trên máy: MK='mật khẩu' MAN=2,9 CACH=0 python3 cong-cu/thu-quay.py [thư mục ra]
import http.server, threading, functools, os, sys, time
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); O = sys.argv[1] if len(sys.argv) > 1 else '/tmp/quay'; os.makedirs(O, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required']); g = b.new_context(viewport={'width': 412, 'height': 800}, device_scale_factor=2, accept_downloads=True).new_page(); loi = []
    g.on('pageerror', lambda e: loi.append(str(e))); g.on('console', lambda m: loi.append(m.text) if m.type == 'error' else 0); g.goto(f'http://127.0.0.1:{sv.server_port}/#thu'); g.wait_for_selector('#chu:not([hidden])')
    g.screenshot(path=f'{O}/1.png'); print('nút quay khi chưa vào dev:', g.locator('#man [data-quay]').count()); g.click('#dev0'); g.fill('#mk', 'sai-roi'); g.click('#dmkf .to'); g.wait_for_timeout(200); g.screenshot(path=f'{O}/2.png'); print(g.inner_text('#mkl'))
    g.fill('#mk', os.environ['MK']); g.click('#dmkf .to'); g.wait_for_timeout(300); g.screenshot(path=f'{O}/3.png'); print('nút quay khi vào dev:', g.locator('#man [data-quay]').count())
    for so in map(int, os.environ.get('MAN', '1').split(',')):
        g.click(f'#man [data-quay="{so}"]'); g.wait_for_selector('#dquay:not([hidden])'); g.screenshot(path=f'{O}/4.png'); print('màn', so, g.inner_text('#cach').replace(chr(10), ' ')); g.locator('[name=cach]').nth(int(os.environ.get('CACH', '0'))).check(); t = time.time()
        with g.expect_download(timeout=580000) as d: g.click('#bquay')
        print('   quay mất', round(time.time() - t), 'giây.', g.inner_text('#qtin'), d.value.suggested_filename); g.screenshot(path=f'{O}/8.png')
        d.value.save_as(f'{O}/m{so}.mp4'); g.click('#bdong')
    g.click('#man [data-quay]'); g.wait_for_selector('#dquay:not([hidden])'); g.click('#bxem'); g.wait_for_timeout(5000); assert g.evaluate('THU.s.t') > 3; g.click('#c'); g.wait_for_timeout(200); g.click('#nghi [data-di=chu]')
    print('LỖI:', loi); b.close()
