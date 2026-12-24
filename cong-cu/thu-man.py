# Tua nhanh từng màn, chụp ảnh ghép mọi đoạn diễn để soát vị trí. Chạy: python3 cong-cu/thu-man.py "2,3" [thang|thua|nho] [thư mục]
import http.server, threading, functools, os, sys, base64
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); KI = sys.argv[2] if len(sys.argv) > 2 else 'thang'; O = sys.argv[3] if len(sys.argv) > 3 else '/tmp/man'; os.makedirs(O, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
JS = """async([so,ki,w,cot])=>{const m=THU.MAN[so-1];await THU.nap(m);const h=Math.round(w*16/9),c=new OffscreenCanvas(1080,1920),q=c.getContext('2d');let ra=[],t,dai;
 const anh=async(o)=>{const b=await o.convertToBlob({type:'image/jpeg',quality:.86});const r=new FileReader();return new Promise(k=>{r.onload=()=>k(r.result.split(',')[1]);r.readAsDataURL(b)})};
 if(ki==='nho'){const s=m.M.moi();s.t=1;m.V.ve(q,s,{nen:1});const o=new OffscreenCanvas(1080,1920);o.getContext('2d').drawImage(c,0,0);return[await anh(o),0,'']}
 const cach=m.cach[ki==='thua'?2:0];t=THU.T.tuChoi(m,cach);let T=0,cu='',lan=0,sau=[];while(!t.s.xong&&T<110){t.buoc(1/30);T+=1/30;const v=t.s.viec,n=t.s.noi;const id=(v?v.k:'')+(n?n.chu:'');if(id!==cu){cu=id;sau.push(T+(n?.55:.35))}if(sau.length&&T>=sau[0]){sau.shift();THU.T.veTuChoi(m,q,t);const o=new OffscreenCanvas(w,h);o.getContext('2d').drawImage(c,0,0,w,h);ra.push(o)}}
 const o=new OffscreenCanvas(cot*w,Math.ceil(ra.length/cot)*h),x=o.getContext('2d');ra.forEach((a,i)=>x.drawImage(a,i%cot*w,(i/cot|0)*h,w-3,h-3));return[await anh(o),T,t.s.ket+' tim '+t.s.tim]}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); loi = []; g.on('pageerror', lambda e: loi.append(str(e))); g.on('console', lambda m: loi.append(m.text) if m.type == 'error' else 0); g.goto(f'http://127.0.0.1:{sv.server_port}/#thu'); g.wait_for_function('()=>globalThis.THU')
    for so in map(int, sys.argv[1].split(',')):
        d = g.evaluate(JS, [so, KI, 300, 8]); open(f'{O}/{KI}{so}.jpg', 'wb').write(base64.b64decode(d[0])); print(so, KI, '%.1f giây' % d[1], d[2])
    print('LỖI:', loi); b.close()
