from cat1 import *
import sys; os.chdir('/home/claude/work/sr')
def loang(im,hat,tol,vung=None): # loang từ các hạt, dừng ở nét đen
    h,w=im.shape[:2]; m=np.zeros((h+2,w+2),np.uint8)
    if vung is not None: m[1:-1,1:-1][vung==0]=1
    for x,y in hat: cv2.floodFill(im.copy(),m,(x,y),0,(tol,)*3,(tol,)*3,4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
    return (m[1:-1,1:-1]==255).astype(np.uint8)
def lap(m,n=400): # lấp lỗ nhỏ
    c,nh,st,_=cv2.connectedComponentsWithStats(1-m,connectivity=4); r=m.copy()
    for i in range(1,c):
        if st[i,4]<n: r[nh==i]=1
    return r
def rgba(im,m,mo=1.2): a=cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),np.uint8))*255,(0,0),mo); return np.dstack([im,a])
b=cv2.imread(R+'01.png'); H,W=b.shape[:2]
# --- nền: hạ kệ xuống
tho=loang(b,[(1000,400),(1500,900),(300,1200),(740,1750),(695,2070),(680,2230),(100,200),(1100,100),(60,700),(640,1500)],5); tuong=lap(tho,5000); ke0=lap(tho,260)
ke=np.zeros((H,W),np.uint8); ke[300:520,16:950]=1-ke0[300:520,16:950]; c,nh,st,_=cv2.connectedComponentsWithStats(cv2.dilate(ke,np.ones((5,5),np.uint8))); ke=((nh==1+int(np.argmax(st[1:,4])))&(ke>0)).astype(np.uint8); ke=cv2.dilate(ke,np.ones((3,3),np.uint8)); ys,xs=np.nonzero(ke); print('kệ',xs.min(),xs.max(),ys.min(),ys.max())
vk=cv2.dilate(ke,np.ones((25,25),np.uint8)); nen=b.copy(); t0,t1=270,560
for x in range(0,980):
    c=vk[t0:t1,x]>0
    if c.any(): y0=t0+np.argmax(c); y1=t0+len(c)-np.argmax(c[::-1]); A=np.median(b[y0-22:y0-4,max(0,x-2):x+3].reshape(-1,3),0); B=np.median(b[y1+4:y1+22,max(0,x-2):x+3].reshape(-1,3),0); p=np.linspace(0,1,y1-y0)[:,None]; nen[y0:y1,x]=A*(1-p)+B*p
r=nen[t0:t1,:980].copy(); r=cv2.GaussianBlur(r,(0,0),5); n=np.random.default_rng(1).normal(0,2.2,r.shape[:2]); n=cv2.GaussianBlur(n,(0,0),1.1)*1.6; k=cv2.GaussianBlur(vk[t0:t1,:980].astype(np.float32),(0,0),3)[...,None]; nen[t0:t1,:980]=np.clip(nen[t0:t1,:980]*(1-k)+(r+n[...,None])*k,0,255)
DY=360; al=cv2.GaussianBlur(cv2.erode(ke,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),1.)[...,None]; s=np.roll(b,DY,0); a2=np.roll(al,DY,0); bong=cv2.GaussianBlur(np.roll(ke.astype(np.float32),DY+16,0),(0,0),9)[...,None]*.35; nen=np.clip(nen*(1-bong),0,255); nen=np.clip(nen*(1-a2)+s*a2,0,255).astype(np.uint8)
ghi('nen',nen,.75,84); print('mặt kệ y', (ys.min()+DY)*.625,'đáy',(ys.max()+DY)*.625)
# --- lớp trước: ghế và khung giường
mt=np.zeros((H,W),np.uint8); pg=lambda *p: cv2.fillPoly(mt,[np.array(p,np.int32)],1); k=1-tuong
v=np.zeros((H,W),np.uint8); v[1340:1912,1100:]=1; v[1420:1912,700:]=1; v[1590:2262,560:930]=1; mt=(k&v).astype(np.uint8); mo=np.zeros((H,W),np.uint8); cv2.fillPoly(mo,[np.array([(808,1910),(1650,1878),(1650,2620),(808,2620)],np.int32)],1); mt[mo>0]=0
pg((722,1890),(807,1890),(807,2472),(780,2480),(722,2476)); pg((1651,1830),(1727,1830),(1727,2612),(1656,2606)); pg((585,2255),(621,2255),(614,2336),(577,2336)); pg((623,2255),(650,2255),(643,2297),(619,2297))
mt=lap(mt,300); cv2.imwrite('/tmp/mt.png',np.where(mt[...,None]>0,b,np.array([255,0,255],np.uint8))[1300:2700,480:]); ghi('truoc',rgba(b,mt,1.),.75,86)
# --- Vy và Bin dưới giường
a=cv2.imread(R+'00.png'); vung=np.zeros((H,W),np.uint8); cv2.fillPoly(vung,[np.array([(806,1912),(1643,1880),(1643,2500),(806,2500)],np.int32)],1); 

B=a.astype(int); b_,g_,r_=B[...,0],B[...,1],B[...,2]
xanh=((abs(r_-41)<13)&(abs(g_-51)<11)&(abs(b_-68)<13)&(b_-r_>=20)&(vung>0)).astype(np.uint8); c,nh,st,_=cv2.connectedComponentsWithStats(xanh,connectivity=4)
bg=np.isin(nh,[nh[y,x] for x,y in [(830,1930),(1500,1950),(1640,1960)]]+[i for i in range(1,c) if st[i,4]>900]).astype(np.uint8); bg[xanh==0]=0
nau=((r_-b_>10)&(r_-b_<64)&(r_<158)&(r_-g_>8)&(vung>0)).astype(np.uint8); nau[:2215]=0; nau=cv2.morphologyEx(nau,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); c,nh,st,_=cv2.connectedComponentsWithStats(nau); nau=np.isin(nh,[i for i in range(1,c) if st[i,4]>700]).astype(np.uint8)
fg=((vung>0)&(bg==0)&(nau==0)).astype(np.uint8); fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((7,7),np.uint8)); c,nh,st,_=cv2.connectedComponentsWithStats(fg); print([tuple(s) for s in st if s[4]>1500]); fg=np.isin(nh,[i for i in range(1,c) if st[i,4]>1500]).astype(np.uint8); fg=lap(fg,900)

x0,y0=780,1860; dg=np.array([(-100,-60),(600,-60),(600,150),(575,150),(558,200),(550,260),(548,320),(540,345),(515,370),(495,400),(482,450),(482,700),(-100,700)])+[x0,y0]; vy=np.zeros((H,W),np.uint8); cv2.fillPoly(vy,[dg.astype(np.int32)],1); fg=cv2.dilate(fg,np.ones((3,3),np.uint8)); fg[2240:]=cv2.dilate(fg,np.ones((5,5),np.uint8))[2240:]
def ra(ten,m,im):
    ys,xs=np.nonzero(m); p=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1)); ghi(ten,np.dstack([im,cv2.GaussianBlur(m*255,(0,0),1.)])[p]); print(ten,'x',(xs.min()+xs.max()+1)/2*.625,'y',(ys.max()+1)*.625)
ra('v0',fg*vy,a); ra('n0',fg*(1-vy),a); den=a.copy()
def mat(im,x,y,rx,ry,g=0):
    m=np.zeros(im.shape[:2],np.float32); cv2.ellipse(m,(x,y),(rx,ry),g,0,360,1,-1,cv2.LINE_AA); m=cv2.GaussianBlur(m,(0,0),1.6)[...,None]; return np.clip(im*(1-m)+np.array([10,8,12])*m,0,255).astype(np.uint8)
den=mat(mat(den,x0+624,y0+341,27,17),x0+712,y0+339,27,17); ra('n1',fg*(1-vy),den); cv2.imwrite('/tmp/a_den.png',den)
# --- tủ, cửa sổ, tranh kết, hình hù
im=doc('06')
for i,c in enumerate((512,512,511)): ghi(f't{i}',im[370:1712,i*1024+c-400:i*1024+c+400],.8)
im=doc('07'); ghi('w0',im[585:1820,858-600:858+600],.8); ghi('w1',im[585:1820,1728+858-800:1728+858+800],.8)
s=im[585:1820,858-600:858+600]; xx=(s[...,0].astype(int)-s[...,2]>50)&(s[...,0]>70); ys,xs=np.nonzero(xx); print('kính w0',xs.min(),xs.max(),ys.min(),ys.max(), 'cột', [int(v) for v in np.nonzero(np.diff((xx[300:700].mean(0)>.5).astype(int)))[0]],'hàng',[int(v) for v in np.nonzero(np.diff((xx[:,450:560].mean(1)>.5).astype(int)))[0]])
s=im[585:1820,1728+858-800:1728+858+800]; xx=(s[...,0].astype(int)-s[...,2]>50)&(s[...,0]>70); print('kính w1 cột',[int(v) for v in np.nonzero(np.diff((xx[300:700].mean(0)>.5).astype(int)))[0]],'hàng',[int(v) for v in np.nonzero(np.diff((xx[:,700:900].mean(1)>.5).astype(int)))[0]])
t8=cv2.imread(R+'08.png'); t9=cv2.imread(R+'09.png'); ghi('thang',t8,.75,84); ghi('thua',t9,.75,84)
from phong import phong
import os; os.chdir('/home/claude/work/sr')
c=t9[80:1968,120:1182]; c=cv2.rotate(c,cv2.ROTATE_180); hh,ww=c.shape[:2]; yy,xx=np.mgrid[0:hh,0:ww]; v=np.clip(1.15-((xx/ww-.5)**2*1.9+(yy/hh-.5)**2*1.7)*1.5,0,1)[...,None]; ghi('hu_ba',np.clip((c.astype(np.float32)-20)*1.12*v,0,255).astype(np.uint8),1,84)
c=phong(t8[950:1768,850:1310],'c'); hh,ww=c.shape[:2]; yy,xx=np.mgrid[0:hh,0:ww]; v=np.clip(1.2-((xx/ww-.5)**2*2.4+(yy/hh-.45)**2*2.2)*1.6,0,1)[...,None]; ghi('hu_bin',np.clip((c.astype(np.float32)-14)*1.2*v,0,255).astype(np.uint8),1,84)
cv2.imwrite('/tmp/hu.jpg',np.hstack([cv2.resize(cv2.imread(O+n+'.webp'),(450,800)) for n in ('hu_ba','hu_bin','thang','thua')]))
