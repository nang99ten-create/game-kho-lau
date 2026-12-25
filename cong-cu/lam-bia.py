# Làm ảnh bìa tĩnh từ hinh/bia.webp và chữ trong giao-dien.css. Chạy: python3 cong-cu/lam-bia.py [thư mục để ảnh bìa to]
import http.server, threading, functools, os, sys
from playwright.sync_api import sync_playwright as P
G = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public')); O = sys.argv[1] if len(sys.argv) > 1 else '/tmp'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
CH = '<h1><span>Trong Tủ</span> Có Người</h1>'
DOC = '<style>body{display:block}#a{position:relative;width:1080px;height:1920px;container-type:size;background:url(/hinh/bia.webp) center/cover}#a h1{padding-top:7cqw;margin:0 auto}</style><div id=a>' + CH + '</div>'
NGANG = '<style>body{display:block}#a{position:relative;width:1200px;height:630px;overflow:hidden;background:#07080c}#a img{position:absolute;left:0;top:-330px;width:800px}#a i{position:absolute;inset:0;background:linear-gradient(90deg,transparent 42%,#07080c 66%)}#a div{position:absolute;right:26px;top:120px;width:560px;height:400px;container-type:size}#a h1{font-size:25cqw}#a h1 span{font-size:22cqw}</style><div id=a><img src=/hinh/bia.webp><i></i><div>' + CH + '</div></div>'
IC = '<style>body{display:block}#a{width:512px;height:512px;overflow:hidden;position:relative;background:#07080c}#a img{position:absolute;width:1500px;left:-330px;top:-690px}</style><div id=a><img src=/hinh/bia_chop.webp></div>'
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(viewport={'width': 1200, 'height': 1920})
    for t, f, k in ((DOC, f'{O}/bia-doc.png', {}), (NGANG, f'{G}/hinh/chia-se.jpg', dict(type='jpeg', quality=88)), (IC, f'{G}/hinh/bieu-tuong.png', {})):
        g.goto(f'http://127.0.0.1:{sv.server_port}/giao-dien.css'); g.set_content(f'<base href="http://127.0.0.1:{sv.server_port}/"><link rel=stylesheet href=/giao-dien.css>' + t, wait_until='networkidle'); g.evaluate('document.fonts.load("400 90px Tủ","ỦÓƯỜI")'); g.wait_for_timeout(400); g.locator('#a').screenshot(path=f, **k); print(f, os.path.getsize(f) // 1000, 'KB')
    b.close()
