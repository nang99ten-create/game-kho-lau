# Thử chế độ dev trên máy: MK='mật khẩu' python3 cong-cu/thu-quay.py [thư mục ra]
import http.server, threading, functools, os, sys, time
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); O = sys.argv[1] if len(sys.argv) > 1 else '/tmp/quay'; os.makedirs(O, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required']); g = b.new_context(viewport={'width': 412, 'height': 800}, device_scale_factor=2, accept_downloads=True).new_page(); loi = []
    g.on('pageerror', lambda e: loi.append(str(e))); g.on('console', lambda m: loi.append(m.text) if m.type == 'error' else 0); g.goto(f'http://127.0.0.1:{sv.server_port}/#thu'); g.wait_for_selector('#chu:not([hidden])')
    g.click('text=Chọn màn'); g.wait_for_timeout(300); g.screenshot(path=f'{O}/1.png'); print('nút quay khi chưa vào dev:', g.locator('#man [data-quay]').count()); g.click('#mdev'); g.fill('#mk', 'sai-roi'); g.click('#dmkf .to'); g.wait_for_timeout(200); g.screenshot(path=f'{O}/2.png'); print(g.inner_text('#mkl'))
    g.fill('#mk', os.environ['MK']); g.click('#dmkf .to'); g.wait_for_timeout(300); g.screenshot(path=f'{O}/3.png'); print('nút quay khi vào dev:', g.locator('#man [data-quay]').count())
    g.click('#man [data-quay]'); g.wait_for_timeout(300); g.screenshot(path=f'{O}/4.png'); print(g.inner_text('#cach')); g.click('#bxem'); g.wait_for_timeout(9500); g.screenshot(path=f'{O}/5.png'); g.click('#c'); g.wait_for_timeout(300); g.screenshot(path=f'{O}/6.png'); g.click('#nghi [data-di=chu]'); g.click('text=Chọn màn')
    for i in (map(int, os.environ.get('CACH', '0').split(','))):
        g.click('#man [data-quay]'); g.locator('[name=cach]').nth(i).check(); t = time.time(); g.click('#bquay'); g.wait_for_timeout(4000); g.screenshot(path=f'{O}/7.png'); g.wait_for_selector('#tai:not([hidden])', timeout=580000); print('quay', i, round(time.time() - t), 'giây', g.inner_text('#qtin'))
        with g.expect_download() as d: g.click('#tai')
        d.value.save_as(f'{O}/v{i}.mp4'); g.screenshot(path=f'{O}/8.png'); g.click('#bdong')
    print('LỖI:', loi); b.close()
