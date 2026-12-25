# Trộn tiếng cả màn như lúc xuất video, ghi ra wav để nghe hoặc đo. Chạy: python3 cong-cu/thu-tieng.py <màn> [cách 0-2] [file.wav]
import http.server, threading, functools, sys, os, base64
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public'); so = int(sys.argv[1]); ca = int(sys.argv[2]) if len(sys.argv) > 2 else 0; R = sys.argv[3] if len(sys.argv) > 3 else '/tmp/tieng.wav'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
JS = """async([so,ca])=>{const [{MAN},A,T,{napHinhMan}]=await Promise.all(['cac-man','am','tu-choi','may'].map(x=>import('./js/'+x+'.js')));const m=MAN.find(q=>q.so===so);m.V.dungHinh(await napHinhMan(m));const c=m.cach[ca],d=T.daiCach(m,c),b=await A.tronVideo(T.tuChoi(m,c),d,30,m.nhac),x=b.getChannelData(0),y=new Int16Array(x.length);for(let i=0;i<x.length;i++)y[i]=Math.max(-1,Math.min(1,x[i]))*32767;const u=new Uint8Array(y.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/'); d = base64.b64decode(g.evaluate(JS, [so, ca])); b.close()
import wave; w = wave.open(R, 'wb'); w.setparams((1, 2, 48000, 0, 'NONE', '')); w.writeframes(d); w.close(); print(R, len(d) / 96000)
