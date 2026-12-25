# Chụp ảnh nhỏ của từng màn cho trang chọn màn. Chạy: python3 cong-cu/lam-nho.py 2:560:960 3:... (màn:tâm x:tâm y[:cỡ])
import http.server, threading, functools, os, sys, base64
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
JS = """async([so,x,y,k])=>{const [{napHinhMan},...ds]=await Promise.all(['may','man1','man2','man3-4','man5-7','man8-10'].map(x=>import('./js/'+x+'.js')));const m=ds.flatMap(d=>Object.values(d)).find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));const c=document.createElement('canvas');c.width=1080;c.height=1920;const s=m.M.moi();s.t=2;m.M.tua(s,'mo');s.cam=null;s.con={};m.V.ve(c.getContext('2d'),s,{nen:1});const o=document.createElement('canvas');o.width=480;o.height=360;const w=1080/k,h=w*.75;o.getContext('2d').drawImage(c,x-w/2,y-h/2,w,h,0,0,480,360);return o.toDataURL('image/webp',.86).split(',')[1]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/giao-dien.css'); g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for a in sys.argv[1:]:
        q = [float(v) for v in a.split(':')] + [1.0]; open(f'{G}/hinh/nho/{int(q[0])}.webp', 'wb').write(base64.b64decode(g.evaluate(JS, [int(q[0]), q[1], q[2], q[3]]))); print(a)
    b.close()
