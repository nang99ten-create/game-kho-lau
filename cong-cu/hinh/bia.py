from cat1 import *
import re
src=open('/home/claude/work/cat3.py').read(); i=src.index('def loang'); j=src.index("b=cv2.imread(R+'01.png')"); exec(src[i:j])
b=cv2.imread(R+'01.png'); H,W=b.shape[:2]; k0=src.index("tho=loang(b"); k1=src.index("vk=cv2.dilate(ke"); exec(src[k0:k1])
a=cv2.imread(R+'00.png'); vk=cv2.dilate(ke,np.ones((25,25),np.uint8)); vk[486:]=0
def xoa(im):
    im=im.copy(); t0,t1=270,486
    for x in range(0,980):
        c=vk[t0:t1,x]>0
        if c.any():
            y0=t0+np.argmax(c); y1=t0+len(c)-np.argmax(c[::-1]); A=np.median(im[y0-22:y0-4,max(0,x-2):x+3].reshape(-1,3),0); B=np.median(im[y1+2:min(y1+14,494),max(0,x-2):x+3].reshape(-1,3),0) if y1<480 else A; p=np.linspace(0,1,y1-y0)[:,None]; im[y0:y1,x]=A*(1-p)+B*p
    r=cv2.GaussianBlur(im[t0:t1,:980],(0,0),5); k=cv2.GaussianBlur(vk[t0:t1,:980].astype(np.float32),(0,0),3)[...,None]; im[t0:t1,:980]=np.clip(im[t0:t1,:980]*(1-k)+r*k,0,255); return im
vk=cv2.dilate(ke,np.ones((25,25),np.uint8)); bs=b.copy()
for x in range(0,980):
    c=vk[270:560,x]>0
    if c.any(): y0=270+np.argmax(c); y1=270+len(c)-np.argmax(c[::-1]); A=np.median(b[y0-22:y0-4,max(0,x-2):x+3].reshape(-1,3),0); B=np.median(b[y1+4:y1+22,max(0,x-2):x+3].reshape(-1,3),0); p=np.linspace(0,1,y1-y0)[:,None]; bs[y0:y1,x]=A*(1-p)+B*p
bs[260:570,:980]=cv2.GaussianBlur(bs[260:570,:980],(0,0),7); lech=np.median(a[200:300,100:900].reshape(-1,3).astype(int)-b[200:300,100:900].reshape(-1,3),0); mm=np.zeros((H,W),np.float32); mm[292:488,:962]=1; mm=cv2.GaussianBlur(mm,(0,0),5); mm[494:]=0; mm=mm[...,None]; a=np.clip(a*(1-mm)+(bs+lech)*mm,0,255).astype(np.uint8); den=a.copy(); st=src[src.index("def mat("):src.index("ra('n1'")]; x0,y0=780,1860; exec(st)
DY=176
def day(im): r=np.empty_like(im); r[DY:]=im[:H-DY]; r[:DY]=im[8:DY+8][::-1]; r[:DY]=cv2.GaussianBlur(r[:DY],(0,0),4); return r
def den_(im,nen,d,v=.85):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); L=np.zeros((H,W,3),np.float32)+np.array(nen[::-1],np.float32)
    for x,y,r,cr,cg,cb in d: q=np.clip(1-np.hypot(xx-x*1.6,yy-y*1.6)/(r*1.6),0,1); q=q*q*(3-2*q); L+=q[...,None]*np.array([cb,cg,cr],np.float32)
    g=np.clip(1-(np.hypot((xx/W-.5)*1.1,(yy/H-.55)*1.05)-.42).clip(0)*1.5,0,1); L*=(1-v+v*g)[...,None]; top=np.clip((yy/H-.02)/.26,0,1)[...,None]; L*=.16+.84*top; day_=np.clip((1-yy/H)/.17,0,1)[...,None]; L*=.25+.75*day_
    return np.clip(im.astype(np.float32)*L/255,0,255).astype(np.uint8)
dv=[(860,560,560,90,120,150),(700,1450,430,150,130,108),(905,1500,300,70,70,74),(440,700,330,170,140,128),(260,1050,560,60,50,54)]
toi=den_(day(a),(38,46,70),dv); sang=den_(day(den),(170,190,225),[(860,560,700,90,90,90),(905,1500,300,60,60,60)],.5)
ghi('../bia',toi,.75,86); ghi('../bia_chop',sang,.75,80); cv2.imwrite('/tmp/bia.jpg',np.hstack([cv2.resize(toi,(540,960)),cv2.resize(sang,(540,960))]))
