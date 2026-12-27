# Làm ảnh nhỏ màn 11-20 ngay từ cảnh đang chơi: python3 cong-cu/hinh/nho11-20.py
import http.server, threading, functools, os, base64, io
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
# màn: [điều kiện dừng, khung cắt x, y, rộng]
CH = {11: ["s.tro&&s.co.x_lon2&&s.fx.chem>s.t-.3&&s.toc.some(o=>o.no&&o.l>300)", 60, 640, 960], 12: ["s.tro&&s.co.x_ca&&s.tro.pha===2&&s.tro.t>2.4", 60, 480, 960], 13: ["s.viec?.k==='nhay'&&s.t-s.viec.t0>.42", 200, 640, 880], 14: ["s.viec?.k==='to3'&&s.t-s.viec.t0>.6", 60, 460, 1000], 15: ["s.tro&&s.co.x_do1&&s.tro.t>1.5", 60, 330, 1000], 16: ["s.tro&&s.nho16&&s.nho16.n>=2", 20, 740, 1040], 17: ["s.tro&&s.giat!=null&&s.tro.n>=2", 120, 760, 900], 18: ["s.tro&&s.be18&&s.tro.n===1&&s.be18.tt==='roi'&&s.be18.y>620", 120, 460, 900], 19: ["s.tro&&s.co.x_chay2&&s.tro.tt==='dinh'", 20, 860, 1050], 20: ["s.tro&&s.co.x_dap1&&s.tro.n>=2&&s.fx.trung>s.t-.25", 30, 560, 1040]}
JS = """async([so,dk,x,y,w])=>{const [{MAN},{napHinhMan},T]=await Promise.all(['cac-man','may','tu-choi'].map(x=>import('./js/'+x+'.js')));const m=MAN.find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));m.D.khongBong={includes:()=>true};const t=T.tuChoi(m,m.cach[1]),f=new Function('s','return '+dk);let n=0;while(!f(t.s)&&n++<6000)t.buoc(1/30);t.s.rung=0;if(t.s.tro)t.s.tro.b={...t.s.tro.b,nhan:''};const c=document.createElement('canvas');c.width=1080;c.height=1920;const tr=t.s.tro;t.s.tro=null;m.V.ve(c.getContext('2d'),t.s,{nen:1});const k=document.createElement('canvas');k.width=480;k.height=360;const q=k.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,x,y,w,w*.75,0,0,480,360);return [n,k.toDataURL('image/webp',.86).split(',')[1]]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for so, a in CH.items():
        if os.environ.get("MAN") and str(so) not in os.environ["MAN"].split(","): continue
        n, d = g.evaluate(JS, [so, *a]); open(f'{G}/hinh/nho/{so}.webp', 'wb').write(base64.b64decode(d)); print(so, n)
    b.close()
