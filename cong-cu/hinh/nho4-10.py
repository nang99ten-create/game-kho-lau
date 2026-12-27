# Làm ảnh nhỏ màn 4-10 ngay từ cảnh đang chơi: python3 cong-cu/hinh/nho4-10.py
import http.server, threading, functools, os, base64, io
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
# màn: [điều kiện dừng, khung cắt x, y, rộng]
CH = {4: ["s.tro&&s.tro.i===2&&s.tro.t>1.4", 0, 40, 1080], 5: ["s.viec?.k==='nang'&&s.t-s.viec.t0>.5", 130, 340, 900], 6: ["s.tro&&s.tro.ha&&s.vai.banh.s==='c4'&&s.tro.t>1.4", 40, 930, 1000], 7: ["s.tro&&s.co.tay7&&s.tro.t>1.2", 100, 780, 980], 8: ["s.tro&&s.co.cuoi8&&s.tro.p>.3", 30, 470, 1000], 9: ["s.tro&&s.tro.quay===2", 80, 640, 1000], 10: ["s.tro&&s.tro.i===1&&s.tro.t>.9", 110, 210, 870]}
JS = """async([so,dk,x,y,w])=>{const [{MAN},{napHinhMan},T]=await Promise.all(['cac-man','may','tu-choi'].map(x=>import('./js/'+x+'.js')));const m=MAN.find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));m.D.khongBong={includes:()=>true};const t=T.tuChoi(m,m.cach[1]),f=new Function('s','return '+dk);let n=0;while(!f(t.s)&&n++<6000)t.buoc(1/30);t.s.rung=0;if(t.s.tro)t.s.tro.b={...t.s.tro.b,nhan:''};const c=document.createElement('canvas');c.width=1080;c.height=1920;const tr=t.s.tro;t.s.tro=null;m.V.ve(c.getContext('2d'),t.s,{nen:1});const k=document.createElement('canvas');k.width=480;k.height=360;const q=k.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,x,y,w,w*.75,0,0,480,360);return [n,k.toDataURL('image/webp',.86).split(',')[1]]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for so, a in CH.items(): n, d = g.evaluate(JS, [so, *a]); open(f'{G}/hinh/nho/{so}.webp', 'wb').write(base64.b64decode(d)); print(so, n)
    b.close()
