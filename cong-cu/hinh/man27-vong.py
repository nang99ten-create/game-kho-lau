# Mặt gốc cây màn 27: cắt theo hình tròn, tô cả mặt một màu gỗ cho giống khắc
import sys; sys.path.insert(0,'/home/claude/work')
import cv2, numpy as np, glob, cat1120 as C
from phong import phong
i=cv2.imread(glob.glob('/home/claude/art/goc4/*/M27-B.png')[0])[...,:3]; b,g,r=[c.astype(np.float32) for c in cv2.split(i)]; n=(np.minimum(r,b)-g>90).astype(np.uint8); m=1-n
k,l,st,_=cv2.connectedComponentsWithStats(m); q=1+st[1:,4].argmax(); x0,y0,w,h=st[q][:4]; cx,cy,R=x0+w/2,y0+h/2,(w+h)/4-3
y=cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; hsv=cv2.cvtColor(i,cv2.COLOR_BGR2HSV); y=np.where(hsv[...,1]>165,y*1.08,y); y=np.where((hsv[...,0]>95)&(hsv[...,0]<175)&(hsv[...,1]>12),y*1.25,y); y=np.clip(y,0,1)
go=np.stack([y**1.45*140,y**1.15*190,y**.95*240],2).astype(np.uint8); f=phong(go); s=f.shape[0]/i.shape[0]
Y,X=np.mgrid[:f.shape[0],:f.shape[1]]; a=np.clip(R*s-np.hypot(X-cx*s,Y-cy*s)+.5,0,1)*255; o=np.dstack([f,a.astype(np.uint8)])[int((cy-R)*s):int((cy+R)*s),int((cx-R)*s):int((cx+R)*s)]
C.ghi('m27/vong',cv2.resize(o,(1500,1500),interpolation=cv2.INTER_AREA),86); cv2.imwrite('/tmp/vong.png',cv2.resize(cv2.imread('/home/claude/game-kho-lau/public/hinh/m27/vong.webp',-1),(700,700))[...,:3])
