import json,numpy as np,subprocess,os,sys
ds=json.load(open('/tmp/gg/ds.json')); O='/home/claude/game-kho-lau/public/am/noi'; os.makedirs(O,exist_ok=True); SR=44100; bang={}; thieu=[]
for so in range(1,11):
    ph=[];t=0;b={}
    for c in [c for c in ds if c['so']==so]:
        f=f"/tmp/gg/wav/{c['i']:03d}.raw"
        if not os.path.exists(f) or os.path.getsize(f)<90000 and np.abs(np.fromfile(f,"<i2")).max(initial=0)<2000: thieu.append(c['i']); continue
        x=np.fromfile(f,'<i2').astype(np.float32)/32768; k=SR//100; e=np.abs(x[:len(x)//k*k]).reshape(-1,k).max(1); ng=e.max()*.045; s=np.where(e>ng)[0]; a=max(0,s[0]-3); 
        z=s[-1]+4; d=(z-a)/100; vang=c['vai'] in('ma','ma_nam','quai_vat')
        if vang: # tiếng vang đuôi không tính vào giờ nói
            z2=np.where(e>e.max()*.16)[0][-1]+6; d=(z2-a)/100
        y=x[a*k:min(len(x),z*k+k*4)].copy(); r=np.sqrt((y[np.abs(y)>.02]**2).mean()); y*=.15/r; m=min(300,len(y)); y[-m:]*=np.linspace(1,0,m); y=np.tanh(y*1.05)*.95
        b[c['ai']+'|'+c['chu']]=[round(t/SR,2),round(d,2)]; ph+= [y,np.zeros(int(SR*.3),np.float32)]; t+=len(y)+int(SR*.3)
    if not ph: continue
    x=np.concatenate(ph); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','24000','-b:a','40k',f'{O}/m{so}.mp3'],input=x.tobytes(),check=True); bang[so]=b; print(so,len(b),round(t/SR,1),'giây',os.path.getsize(f'{O}/m{so}.mp3')//1000,'KB',round(max(v[1] for v in b.values()),1))
open('/home/claude/game-kho-lau/public/js/noi-bang.js','w').write('// Tự sinh, đừng sửa tay. Câu: [bắt đầu ở giây nào trong file, nói bao lâu]\nexport const NOI = '+json.dumps(bang,ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')+';\n'); print('thiếu',len(thieu),thieu[:9])
