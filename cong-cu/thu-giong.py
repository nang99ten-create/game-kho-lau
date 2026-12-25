# Chạy thử ba cách tự chơi, đo câu nói có đè nhau, bị cắt hay thiếu giọng không, và tiếng nào chưa có file. Chạy: python3 cong-cu/thu-giong.py 1,2,3
import http.server, threading, functools, sys, os
from playwright.sync_api import sync_playwright as P
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=G)); threading.Thread(target=sv.serve_forever, daemon=True).start()
JS = """async(so)=>{const [{MAN},N,T,co]=await Promise.all([import('./js/cac-man.js'),import('./js/noi.js'),import('./js/tu-choi.js'),fetch('am/am.json').then(r=>r.json())]);const m=MAN.find(q=>q.so===so),{napHinhMan}=await import('./js/may.js');m.V.dungHinh(await napHinhMan(m));const ra=[],khong=new Set(m.D.nenAm.filter(k=>!co[k]));for(const c of m.cach){const t=T.tuChoi(m,c);let i=0,xong=0,de=0,cat=0,thieu=[],n=0;while(!t.s.xong&&i<200*30){t.buoc(1/30);i++;const T=i/30;for(const e of t.s.ra.splice(0)){if(e.sfx&&!co[e.sfx])khong.add(e.sfx);if(e.im&&T<xong-.05){cat++;xong=0}if(e.noi){n++;if(T<xong-.05)de++;const g=N.daiCau(so,...e.noi);if(!g)thieu.push(e.noi[1]);xong=T+g}}}ra.push([(i/30).toFixed(1)+' giây',t.s.ket,n+' câu','đè '+de,'cắt '+cat,thieu.length?'THIẾU '+thieu.join('/'):''].join(', '))}return [...ra,khong.size?'THIẾU TIẾNG '+[...khong]:'đủ tiếng']}"""
with P() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); g = b.new_page(); g.on('pageerror', lambda e: print('ERR', e)); g.goto(f'http://127.0.0.1:{sv.server_port}/giao-dien.css'); g.goto(f'http://127.0.0.1:{sv.server_port}/')
    for so in map(int, sys.argv[1].split(',')): print(so, *g.evaluate(JS, so), sep='\n   ')
    b.close()
