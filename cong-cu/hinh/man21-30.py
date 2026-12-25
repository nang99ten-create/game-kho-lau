# Cắt hình màn 21-30 (dùng lại hàm của man11-20.py)
import sys,time; sys.path.insert(0,'/home/claude/work')
import cat1120 as C, numpy as np, cv2, glob
from phong import phong
import os; os.makedirs('/home/claude/art/goc4/x',exist_ok=True)
for f in glob.glob('/home/claude/art/goc3/**/*.png',recursive=True): os.path.exists('/home/claude/art/goc4/x/'+os.path.basename(f)) or os.symlink(f,'/home/claude/art/goc4/x/'+os.path.basename(f))
C.G='/home/claude/art/goc4/*/'; G=C.G
C.LUOI={'V6':(3,3),'V7':(3,3),'M21-B':(3,2),'M22-B':(3,2),'M23-B':(3,2),'M24-B':(3,2),'M25-B':(3,3),'M26-B':(3,2),'M28-B':(3,2),'M28-C':(3,2),'M30-B':(3,2)}
doc=lambda n:cv2.imread(glob.glob(G+n+'.png')[0])[...,:3]; W=[cv2.IMWRITE_WEBP_QUALITY]
full=lambda n:cv2.resize(phong(doc(n)),(1296,2304),interpolation=cv2.INTER_AREA); sang=lambda i:np.clip(i/C.NEN,0,255).astype(np.uint8)
for m in range(21,31):
    for c in 'ABCDE':
        n=f'M{m}-{c}'
        if n=='M27-B' or not glob.glob(G+n+'.png'): continue
        t=time.time()
        if n in C.LUOI: C.to(n,lambda q:f'm{m}/{c.lower()}{q}')
        else: i=full(n); C.ghi(f'm{m}/'+{'A':'nen','C':'cua','D':'hu','E':'sang'}[c],sang(i) if c in 'AC' else i,85)
        print(n,round(time.time()-t),flush=True)
C.ghi('chung/tu8',full('V8'),85)
for n,k in (('V6','W'),('V7','U')): C.to(n,lambda q:f'chung/{k}{q}')
print('XONG',flush=True)
