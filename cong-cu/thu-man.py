# Tua nhanh từng màn, chụp ảnh ghép mọi đoạn diễn để soát vị trí. NHIP=0.5 thì chụp thêm mỗi nửa giây lúc đang chơi. Chạy: python3 cong-cu/thu-man.py "1,2" [thang|thua|bay|nguy] [thư mục]
import http.server, threading, functools, os, sys, base64
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); KI = sys.argv[2] if len(sys.argv) > 2 else 'thang'; O = sys.argv[3] if len(sys.argv) > 3 else '/tmp/man'; os.makedirs(O, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self): self.send_response(200); self.end_headers(); self.wfile.write(b'{}')
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
JS = """async([so,ki,w,cot,nh])=>{const [{MAN},{napHinhMan},T]=await Promise.all(['cac-man','may','tu-choi'].map(x=>import('./js/'+x+'.js')));await Promise.all(['700 46px "Be Vietnam Pro"','400 58px "Tủ"'].map(f=>document.fonts.load(f,'ẾỐươ')));const m=MAN.find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));const h=Math.round(w*16/9),c=document.createElement('canvas');c.width=1080;c.height=1920;const q=c.getContext('2d');let ra=[],t;
 const chup=(s,o)=>{const k=document.createElement('canvas');k.width=w;k.height=h;m.V.ve(q,s,o);k.getContext('2d').drawImage(c,0,0,w,h);ra.push(k)};let T0=0,kq='';
 if(ki==='nguy'){const co=[];for(const b of [null,...m.cach[1].ds.filter(x=>!x.tro)]){if(b)co.push(m.D.buoc.find(x=>x.k===b[0]&&x.den===b[1]).viec);for(const n of [15,40,60,85]){const s=m.M.moi();s.t=3;for(const k of ['mo',...co.slice(0,-1)])m.M.tua(s,k);if(co.length)m.M.tua(s,co.at(-1));if(s.ket)continue;s.nguy=s.nguyVe=n;s.t+=3;chup(s,{})}}}
 else{const ch=ki==='bay'?{ds:m.cach[2].ds}:m.cach[ki==='thua'?2:0];t=T.tuChoi(m,ch);let cu='',sau=[];while(!t.s.xong&&T0<170){t.buoc(1/30);T0+=1/30;if(nh&&(t.s.tro&&!t.s.viec)&&T0-(t.cp||0)>nh){t.cp=T0;sau.push(T0)}const v=t.s.viec,n=t.s.noi,id=(v?v.k+'/'+v.i:'')+(n?n.chu:'');if(id!==cu){cu=id;if(!sau.length||T0+.4-sau.at(-1)>.35)sau.push(T0+(t.s.hu&&t.s.t-t.s.hu.t0<.5?.25:.4))}if(sau.length&&T0>=sau[0]){sau.shift();T.veTuChoi(m,q,t);const k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(c,0,0,w,h);ra.push(k)}}kq=t.s.ket+' tim '+t.s.tim}
 const o=document.createElement('canvas');o.width=cot*w;o.height=Math.ceil(ra.length/cot)*h;const x=o.getContext('2d');ra.forEach((a,i)=>x.drawImage(a,i%cot*w,(i/cot|0)*h,w-3,h-3));return[o.toDataURL('image/jpeg',.86).split(',')[1],T0,kq]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); loi = []; g.on('pageerror', lambda e: loi.append(str(e))); g.on('console', lambda m: loi.append(m.text) if m.type == 'error' else 0); g.goto(f'http://127.0.0.1:{sv.server_port}/giao-dien.html' if os.path.exists(G + '/giao-dien.html') else f'http://127.0.0.1:{sv.server_port}/')
    for so in map(int, sys.argv[1].split(',')):
        d = g.evaluate(JS, [so, KI, int(os.environ.get('W', 230)), int(os.environ.get('COT', 8)), float(os.environ.get('NHIP', 0))]); open(f'{O}/{KI}{so}.jpg', 'wb').write(base64.b64decode(d[0])); print(so, KI, '%.1f giây' % d[1], d[2])
    print('LỖI:', loi[:6]); b.close()
