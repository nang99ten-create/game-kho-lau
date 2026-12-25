import cv2,numpy as np
o='/home/claude/nang99ten-create/game-kho-lau/public/hinh/m5/'
im=cv2.imread(o+'b3.webp',-1); L=im[:,:372].copy().astype(np.float32); c=L[...,:3]
for x in range(228,372):
    y0,y1=374,456
    if x>=350: y1=470
    A=np.median(c[y0-10:y0,x],0); B=np.median(c[y1+(0 if x>=316 else 8):y1+(10 if x>=316 else 12),x],0) if x>=316 else A*np.array([.96,.96,.96]); p=np.linspace(0,1,y1-y0)[:,None]; c[y0:y1,x]=A*(1-p)+B*p
r=cv2.GaussianBlur(c[374:456,228:350],(0,0),3); c[376:452,232:346]=r[2:78,4:118]
L=np.clip(L,0,255).astype(np.uint8); ra=np.hstack([L,L[:,::-1][:,:im.shape[1]-372]]); k=930; cv2.imwrite(o+'ao.webp',ra,[cv2.IMWRITE_WEBP_QUALITY,86]); a=ra[...,3:].astype(float)/255; cv2.imwrite('/tmp/ao.jpg',(ra[...,:3]*a+np.array([120,140,120])*(1-a)).astype(np.uint8))
