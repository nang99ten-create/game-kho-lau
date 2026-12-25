import numpy as np,cv2,time
from phong import phong
G='/home/claude/work/goc1/'
for n in ('00','08','09','01','04','02','03','06','05','07'):
    t=time.time(); im=cv2.imread(G+n+'.png')
    if n in ('00','01','08','09'): cv2.imwrite(f'ra/{n}.png',phong(im)); print(n,round(time.time()-t),flush=True); continue
    b,g,r=[c.astype(np.int16) for c in cv2.split(im)]; nen=(np.minimum(r,b)-g>150); m=(~nen).astype(np.uint8)
    _,l=cv2.distanceTransformWithLabels(1-m,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); bang=np.zeros((l.max()+1,3),np.uint8); bang[l[m>0]]=im[m>0]; f=bang[l]
    c=phong(f); a=phong(np.dstack([m*255]*3),'c')[...,1]; cv2.imwrite(f'ra/{n}.png',np.dstack([c,a])); print(n,round(time.time()-t),flush=True)
