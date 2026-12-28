# Làm ảnh nhỏ màn 31-40 ngay từ cảnh đang chơi: python3 cong-cu/hinh/nho31-40.py
import http.server, threading, functools, os, base64, io
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
# màn: [điều kiện dừng, khung cắt x, y, rộng]
CH = {31: ["s.tro&&s.tro.b?.tro==='ran'&&s.tro.t>4.5", 60, 1040, 960], 32: ["s.tro&&s.tro.b?.tro==='lat'&&s.tro.t>1", 60, 380, 960], 33: ["s.tro&&s.ong33&&s.ong33.nuoc>.8", 20, 340, 1040], 34: ["s.tro&&s.trong34&&s.tro.t>2.2", 60, 760, 960], 35: ["s.tro&&s.tay35&&s.tay35.i===1&&s.tay35.tay", 60, 340, 960], 36: ["s.tro&&s.tim36&&s.tim36.xong", 60, 500, 960], 37: ["s.tro&&s.keo37&&s.tro.t>1.2", 40, 330, 1000], 38: ["s.tro&&s.giu38&&s.giu38.i===1&&s.t-s.giu38.t>.4", 40, 660, 1000], 39: ["s.tro&&s.lan39&&s.lan39.con.length===4&&s.tro.nhay&&s.t-s.tro.nhay>.2", 40, 440, 1000], 40: ["s.tro&&s.dien40&&s.dien40.i===1&&s.dien40.xong", 60, 420, 960]}
JS = """async([so,dk,x,y,w])=>{const [{MAN},{napHinhMan},T]=await Promise.all(['cac-man','may','tu-choi'].map(x=>import('./js/'+x+'.js')));const m=MAN.find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));m.D.khongBong={includes:()=>true};const t=T.tuChoi(m,m.cach[1]),f=new Function('s','return '+dk);let n=0;while(!f(t.s)&&n++<6000)t.buoc(1/30);t.s.rung=0;if(t.s.tro)t.s.tro.b={...t.s.tro.b,nhan:''};const c=document.createElement('canvas');c.width=1080;c.height=1920;const tr=t.s.tro;t.s.tro=null;m.V.ve(c.getContext('2d'),t.s,{nen:1});const k=document.createElement('canvas');k.width=480;k.height=360;const q=k.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,x,y,w,w*.75,0,0,480,360);return [n,k.toDataURL('image/webp',.86).split(',')[1]]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for so, a in CH.items():
        if os.environ.get("MAN") and str(so) not in os.environ["MAN"].split(","): continue
        n, d = g.evaluate(JS, [so, *a]); open(f'{G}/hinh/nho/{so}.webp', 'wb').write(base64.b64decode(d)); print(so, n)
    b.close()
