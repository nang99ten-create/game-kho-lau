# Cắt hình màn 11-20. Nền hồng tách trước, cắt từng ô rồi mới phóng nét gấp đôi (nhanh hơn phóng cả tờ).
import numpy as np,cv2,glob,os,sys,time
from phong import phong
G='/home/claude/art/goc/*/'; O='/home/claude/game-kho-lau/public/hinh/'; NEN=np.array([190,172,168],np.float32)/255
LUOI={'V3':(3,3),'V4':(3,2),'V5':(3,3),'M11-B':(3,3),'M11-C':(3,3),'M12-B':(3,3),'M12-C':(3,3),'M13-B':(3,2),'M13-C':(3,3),'M14-B':(3,3),'M14-C':(3,3),'M15-B':(3,2),'M15-C':(3,2),'M16-B':(3,2),'M16-C':(3,2),'M17-B':(3,3),'M17-C':(3,3),'M18-B':(3,3),'M18-C':(3,2),'M19-B':(3,3),'M19-C':(3,3),'M20-B':(3,3)}
def ghi(p,im,q=86): os.makedirs(os.path.dirname(O+p),exist_ok=True); cv2.imwrite(O+p+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
def to(n,ten):
    im=cv2.imread(glob.glob(G+n+'.png')[0])[...,:3]; b,g,r=[c.astype(np.float32) for c in cv2.split(im)]; d=np.minimum(r,b)-g; a=np.clip((205-d)/150,0,1); m=(d<40).astype(np.uint8)
    _,l=cv2.distanceTransformWithLabels(1-m,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); bang=np.zeros((l.max()+1,3),np.uint8); bang[l[m>0]]=im[m>0]; f=bang[l]
    cot,hang=LUOI[n]; h,w=m.shape; al=(a>.25).astype(np.uint8); c,nh,st,ct=cv2.connectedComponentsWithStats(al); o={}
    for i in range(1,c):
        if st[i,4]>=30: o.setdefault(min(hang-1,int(ct[i][1]//(h/hang)))*cot+min(cot-1,int(ct[i][0]//(w/cot))),[]).append(i)
    for q in range(cot*hang):
        ma=cv2.dilate(np.isin(nh,o[q]).astype(np.uint8),np.ones((5,5),np.uint8)); aa=a*ma; ys,xs=np.nonzero(aa>.05); y0,y1,x0,x1=max(0,ys.min()-2),min(h,ys.max()+3),max(0,xs.min()-2),min(w,xs.max()+3)
        c2=phong(f[y0:y1,x0:x1]); z=cv2.resize(aa[y0:y1,x0:x1],None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); z=(np.clip((cv2.GaussianBlur(z,(0,0),.8)-.3)/.45,0,1)*255).astype(np.uint8); ys,xs=np.nonzero(z>8)
        s=np.dstack([c2,z])[ys.min():ys.max()+1,xs.min():xs.max()+1]
        if ten(q)[-2]=='c' and max(s.shape[:2])>=420: s=cv2.resize(s,None,fx=.72,fy=.72,interpolation=cv2.INTER_AREA)
        ghi(ten(q),s); 
if __name__=='__main__':
    for n in ['M20-E']+[f'M{m}-{c}' for m in range(11,21) for c in 'ABCD']+['V3','V4','V5']:
        if not glob.glob(G+n+'.png'): continue
        t=time.time()
        if n[0]=='V': k={'V3':0,'V4':1,'V5':2}[n]; to(n,lambda q:'chung/'+'XYZ'[k]+str(q))
        else:
            m,c=n[1:].split('-')
            if c in 'BC': to(n,lambda q:f'm{m}/{c.lower()}{q}')
            else:
                im=phong(cv2.imread(glob.glob(G+n+'.png')[0])[...,:3]); im=cv2.resize(im,(1296,2304),interpolation=cv2.INTER_AREA)
                if c=='A': im=np.clip(im/NEN,0,255).astype(np.uint8)
                ghi(f'm{m}/'+{'A':'nen','D':'hu','E':'sang'}[c],im,85)
        print(n,round(time.time()-t),flush=True)
