# trộn tiếng cả màn như lúc xuất video, đo chồng câu
import http.server,threading,functools,sys,base64
from playwright.sync_api import sync_playwright as P
G='/home/claude/game-kho-lau/public'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=G));threading.Thread(target=sv.serve_forever,daemon=True).start()
JS="""async(so)=>{const m=THU.MAN[so-1],N=await import('./js/noi.js');await THU.nap(m);const ra=[];for(const c of m.cach){const t=THU.T.tuChoi(m,c);let i=0,xong=0,de=0,cat=0,thieu=[],n=0,het=0;while(!t.s.xong&&i<130*30){t.buoc(1/30);i++;const T=i/30;for(const e of t.s.ra.splice(0)){if(e.im&&T<xong-.05){cat++;xong=0}if(e.noi){n++;if(T<xong-.05)de++;const g=N.daiCau(so,...e.noi);if(!g)thieu.push(e.noi[1]);xong=T+g}}}ra.push([(i/30).toFixed(1),n+' câu','đè '+de,'cắt '+cat,'dư '+(xong-i/30).toFixed(1),thieu.join('/')])}return ra}"""
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(f'http://127.0.0.1:{sv.server_port}/#thu');g.wait_for_function('()=>globalThis.THU')
    for so in map(int,sys.argv[1].split(',')): print(so,g.evaluate(JS,so))
    b.close()
