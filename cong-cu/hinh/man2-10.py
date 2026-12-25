# cắt hình màn 2-10: python3 cat4.py 2 3 ...
import sys; sys.argv0=sys.argv[:]
from cat1 import *
import json
R2='/home/claude/work/sr/ra2/'; GOC=O[:-3]; NEN=np.array([190,172,168],np.float32)/255  # BGR, khớp với NEN trong may.js
def doc2(n):
    im=cv2.imread(R2+n+'.png',-1); a=im[...,3].astype(np.float32); im[...,3]=np.clip((a-60)*255/140,0,255).astype(np.uint8); return im
KH={2:dict(B=(3,2),C=(3,2)),3:dict(B=(3,2),C=(3,3)),4:dict(B=(3,2),C=(3,3)),5:dict(B=(3,2),C=(3,3)),6:dict(B=(3,2),C=(3,3)),7:dict(B=(3,2),C=(3,3)),8:dict(B=(3,3),C=(3,3)),9:dict(B=(3,3),C=(3,2)),10:dict(B=(3,3),C=(3,3))}
def ra(m,t,im,k=1.,q=86):
    if k!=1: im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    os.makedirs(f'{GOC}m{m}',exist_ok=True); cv2.imwrite(f'{GOC}m{m}/{t}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q]); S[t]=im.shape[1::-1]
def hu2(m,im,box,dam=1.,mo=.62):
    from phong import phong
    x0,y0,x1,y1=box; h,w=im.shape[:2]; c=im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]; a=c[...,3:].astype(np.float32)/255; c=(c[...,:3]*a+np.array([26,18,14])*(1-a)).astype(np.uint8); H,W=1888,1062; k=max(W/c.shape[1],H/c.shape[0]); 
    if k>1.4: c=phong(c,'c'); k/=2
    c=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k>1 else cv2.INTER_AREA); y=(c.shape[0]-H)//2; x=(c.shape[1]-W)//2; c=c[y:y+H,x:x+W].astype(np.float32)/255; hh,ww=c.shape[:2]; yy,xx=np.mgrid[0:hh,0:ww].astype(np.float32); v=np.clip(1.25-(((xx/ww-.5)/mo)**2+((yy/hh-.47)/.6)**2)*1.05,0,1)[...,None]
    c=np.clip((c-.1)*1.16*dam,0,1)**1.2*np.array([1.03,.94,.88],np.float32)*v; ra(m,'hu2',(np.clip(c,0,1)*255).astype(np.uint8),1,84)
if __name__=='__main__':
    os.chdir('/home/claude/work/sr')
    for m in map(int,sys.argv[1:]):
        S={}
        if m==0:
            GOC2=GOC; os.makedirs(GOC+'chung',exist_ok=True)
            for j,n in enumerate(('V1','V2')):
                for i,s in enumerate(cat(doc2(n),3,2)): cv2.imwrite(f'{GOC}chung/V{[0,1,2,6,7,8,3,4,5,9,10,11][j*6+i]}.webp',s,[cv2.IMWRITE_WEBP_QUALITY,86]); S[f'V{j*6+i}']=s.shape[1::-1]
            print(S); continue
        a=cv2.imread(R2+f'M{m}-A.png').astype(np.float32); ra(m,'nen',np.clip(a/NEN,0,255).astype(np.uint8),.75,86); ra(m,'hu',cv2.imread(R2+f'M{m}-D.png'),.75,84)
        for ch in 'BC':
            im=doc2(f'M{m}-{ch}'); ds=cat(im,*KH[m][ch])
            for i,s in enumerate(ds): ra(m,ch.lower()+str(i),s,1 if ch=='B' or max(s.shape[:2])<420 else .72)
            if ch=='B' and m==3: hu2(m,ds[4],(.22,-.0,.78,.36))
            if ch=='B' and m==4: hu2(m,ds[5],(.12,.02,.88,.98))
            if ch=='B' and m==7: hu2(m,ds[4],(.18,0,.82,.72))
            if ch=='C' and m==10: hu2(m,ds[3],(.02,0,.98,1))
        if m==10: ra(m,'sang',cv2.imread(R2+'M10-E.png'),.75,84)
        print(m,json.dumps({k:list(map(int,v)) for k,v in S.items()}).replace('"',''),flush=True)
