import numpy as np,cv2,time,glob,os
from phong import phong
fs=sorted(glob.glob('/home/claude/work/goc2/*/*.png')); fs.sort(key=lambda f:(0 if '/V' in f else int(os.path.basename(f)[1:].split('-')[0])))
for p in fs:
    n=os.path.basename(p)[:-4]; o=f'ra2/{n}.png'
    im=cv2.imread(p)
    if n.endswith(('-A','-D','-E')):
        if not os.path.exists(o): t=time.time(); cv2.imwrite(o,phong(im,'c')); print(n,round(time.time()-t),flush=True)
        continue
    t=time.time(); b,g,r=[c.astype(np.float32) for c in cv2.split(im)]; d=np.minimum(r,b)-g; a=np.clip((205-d)/150,0,1); m=(d<40).astype(np.uint8)
    q=cv2.resize(a,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC); q=(np.clip((cv2.GaussianBlur(q,(0,0),.8)-.3)/.45,0,1)*255).astype(np.uint8)
    if os.path.exists(o):
        c=cv2.imread(o,-1)[...,:3]
    else:
        _,l=cv2.distanceTransformWithLabels(1-m,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); bang=np.zeros((l.max()+1,3),np.uint8); bang[l[m>0]]=im[m>0]; c=phong(bang[l],'c')
    cv2.imwrite(o,np.dstack([c,q])); print(n,round(time.time()-t),flush=True)
