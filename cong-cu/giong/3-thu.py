import json,base64,sys,os,time
from playwright.sync_api import sync_playwright
ds=json.load(open('/tmp/gg/ds.json'))
JS='''async(c)=>{const G=await import('/js/giong.js');const k={loi:c.loi,cam_xuc:c.cx,tieng:'',nv:'a'};await G.thuMotCau(k,{id:'a',vai:c.vai,ten:'',tinh:'',giong:{mp:c.mp}},null,'free');const x=k.am.x,b=new Uint8Array(new Int16Array(Float32Array.from(x,v=>Math.max(-1,Math.min(1,v))*32000)).buffer);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}'''
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.goto('http://localhost:8123/'); g.wait_for_timeout(1500); t=time.time()
    for c in ds:
        f=f"/tmp/gg/wav/{c['i']:03d}.raw"
        if os.path.exists(f) and '-f' not in sys.argv: continue
        try: open(f,'wb').write(base64.b64decode(g.evaluate(JS,c)))
        except Exception as e: print('LOI',c['i'],str(e)[:200],flush=True)
        print(c['i'],round(time.time()-t),flush=True)
    b.close()
