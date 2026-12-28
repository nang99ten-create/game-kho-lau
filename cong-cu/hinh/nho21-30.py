# Làm ảnh nhỏ màn 21-30 ngay từ cảnh đang chơi: python3 cong-cu/hinh/nho21-30.py
import http.server, threading, functools, os, base64, io
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
# màn: [điều kiện dừng, khung cắt x, y, rộng]
CH = {21: ["s.tro&&s.lop21&&s.lop21.p==='len'&&s.fx.lam>s.t-.5&&s.vai.mai.dong", 40, 470, 1000], 22: ['s.tro&&s.keo22===0&&s.tro.giat', 20, 900, 1040], 23: ["s.tro&&s.mieng23&&s.kh23.h==='e2'&&s.t-s.tro.t0>.35", 60, 520, 960], 24: ["s.tro&&s.ca24===1&&s.co.x_loa1&&s.vai.ut.s==='c1'", 0, 740, 1080], 25: ['s.tro&&s.may25&&s.may25.filter(m=>m.xong).length>=4&&s.co.x_cap1', 120, 560, 840], 26: ['s.tro&&s.soi26&&s.tro.doi&&s.tro.i===0&&s.t-s.tro.t0>1', 20, 450, 1040], 27: ['s.tro&&s.bu27&&s.tro.n>=5', 40, 640, 1000], 28: ["s.tro&&s.bong28&&!s.bong28.lui&&s.bong28.h==='trai'&&s.t-s.bong28.t0>.5", 0, 860, 1080], 29: ['s.tro&&s.chua29&&s.tro.i>=4&&s.lon29.on>=0', 20, 480, 1040], 30: ['s.tro&&s.khuya30>.55&&s.co.x_thang1', 0, 560, 1080]}
JS = """async([so,dk,x,y,w])=>{const [{MAN},{napHinhMan},T]=await Promise.all(['cac-man','may','tu-choi'].map(x=>import('./js/'+x+'.js')));const m=MAN.find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));m.D.khongBong={includes:()=>true};const t=T.tuChoi(m,m.cach[1]),f=new Function('s','return '+dk);let n=0;while(!f(t.s)&&n++<6000)t.buoc(1/30);t.s.rung=0;if(t.s.tro)t.s.tro.b={...t.s.tro.b,nhan:''};const c=document.createElement('canvas');c.width=1080;c.height=1920;const tr=t.s.tro;t.s.tro=null;m.V.ve(c.getContext('2d'),t.s,{nen:1});const k=document.createElement('canvas');k.width=480;k.height=360;const q=k.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(c,x,y,w,w*.75,0,0,480,360);return [n,k.toDataURL('image/webp',.86).split(',')[1]]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for so, a in CH.items():
        if os.environ.get("MAN") and str(so) not in os.environ["MAN"].split(","): continue
        n, d = g.evaluate(JS, [so, *a]); open(f'{G}/hinh/nho/{so}.webp', 'wb').write(base64.b64decode(d)); print(so, n)
    b.close()
