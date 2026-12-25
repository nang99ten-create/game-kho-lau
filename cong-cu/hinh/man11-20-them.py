# Sau cat1120.py: nền ban ngày giữ nguyên độ sáng, mặt bàn che người ngồi sau, khử viền hồng, hình hù trong bẫy, đốm sáng
import numpy as np,cv2,glob,os
from phong import phong
G='/home/claude/art/goc/*/'; O='/home/claude/game-kho-lau/public/hinh/'; W=[cv2.IMWRITE_WEBP_QUALITY]
def nen(n): return cv2.resize(phong(cv2.imread(glob.glob(G+n+'.png')[0])[...,:3]),(1296,2304),interpolation=cv2.INTER_AREA)
def ghi(p,im,q=85): cv2.imwrite(O+p+'.webp',im,W+[q])
def che(im,p,polys,elip=()):
    m=np.zeros(im.shape[:2],np.uint8)
    for q in polys: cv2.fillPoly(m,[(np.array(q,np.float32)*1.2).astype(np.int32)],255,cv2.LINE_AA)
    for x,y,a,b in elip: cv2.ellipse(m,(int(x*1.2),int(y*1.2)),(int(a*1.2),int(b*1.2)),0,0,360,255,-1,cv2.LINE_AA)
    ghi(p,np.dstack([im,cv2.GaussianBlur(m,(0,0),.8)]))
for m in range(11,16):
    i=nen(f'M{m}-A'); ghi(f'm{m}/nen',i)
    if m==11: che(i,'m11/truoc',[[(295,1116),(785,1116),(843,1172),(843,1195),(223,1195),(223,1172)],[(285,1190),(785,1190),(785,1214),(285,1214)],[(247,1190),(293,1190),(293,1325),(247,1325)],[(775,1190),(819,1190),(819,1325),(775,1325)],[(285,1234),(785,1234),(785,1262),(285,1262)]])
i18=cv2.imread(O+'m18/nen.webp')
che(i18,'m18/truoc',[[(322,945),(345,930),(375,926),(405,932),(428,946),(424,985),(400,1006),(348,1006),(326,985)],[(438,985),(465,968),(478,930),(510,918),(560,920),(580,926),(590,914),(612,918),(622,934),(622,975),(638,985),(630,1005),(440,1005)],[(646,985),(664,948),(690,942),(735,944),(752,985),(765,995),(740,1015),(650,1010)],[(766,992),(782,965),(810,956),(872,966),(880,992),(868,1035),(840,1050),(790,1045)],[(218,1010),(236,1000),(240,980),(300,974),(335,995),(355,1015),(340,1035),(225,1035)]],[(532,1085,413,122)])
def hu(m,ten,im,box,vien=.62,dam=1.):
    x0,y0,x1,y1=box; h,w=im.shape[:2]; c=im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]; a=c[...,3:].astype(np.float32)/255; c=(c[...,:3]*a+np.array([26,18,14])*(1-a)).astype(np.uint8); H,WW=1888,1062; k=max(WW/c.shape[1],H/c.shape[0])
    if k>1.4: c=phong(c); k/=2
    c=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k>1 else cv2.INTER_AREA); y=(c.shape[0]-H)//2; x=(c.shape[1]-WW)//2; c=c[y:y+H,x:x+WW].astype(np.float32)/255; yy,xx=np.mgrid[0:H,0:WW].astype(np.float32); v=np.clip(1.25-(((xx/WW-.5)/vien)**2+((yy/H-.47)/.6)**2)*1.05,0,1)[...,None]
    c=np.clip((c-.08)*1.14*dam,0,1)**1.15*np.array([1.03,.96,.9],np.float32)*v; ghi(f'm{m}/{ten}',(np.clip(c,0,1)*255).astype(np.uint8),84)
D=lambda p:cv2.imread(O+p+'.webp',-1)
def khu(p): # viền hồng còn sót: kéo đỏ và xanh dương về gần xanh lá
    im=D(p); 
    if im is None or im.shape[2]<4: return
    c=im[...,:3].astype(np.int16); d=np.minimum(c[...,0],c[...,2])-c[...,1]; t=np.clip(d-14,0,None); 
    if (t[im[...,3]>60]>0).mean()<.0005: return
    c[...,0]-=t; c[...,2]-=t; c[...,1]+=t//4; im[...,:3]=np.clip(c,0,255); cv2.imwrite(O+p+'.webp',im,W+[88])
for f in glob.glob(O+'chung/[XYZ]*.webp')+[f for m in range(11,21) for f in glob.glob(O+f'm{m}/[bc]*.webp')]: khu(f[len(O):-5])
hu(11,'hu2',D('m11/b2'),(.05,0,.95,.62)); hu(12,'hu2',D('m12/b7'),(0,0,1,1),.9); hu(13,'hu2',D('m13/b3'),(.18,.0,1,.62)); hu(15,'hu2',D('m15/b3'),(0,0,1,.75),.8); hu(17,'hu2',D('m17/b7'),(.16,.12,.84,.84),.8); hu(18,'hu2',D('m18/b3'),(.24,0,.78,1),.8); hu(14,'hu2',D('m14/b6'),(.02,0,.5,.62),.7); hu(19,'hu2',D('m19/b5'),(.1,0,.9,.32),.7)
g=np.zeros((400,400,4),np.float32); yy,xx=np.mgrid[0:400,0:400]; r=np.hypot(xx-200,yy-200)/200; g[...,:3]=(150,225,255); g[r<.4,:3]=(225,250,255); g[...,3]=np.clip(1-r,0,1)**1.5*255*1.3; ghi('m20/dom',np.clip(g,0,255).astype(np.uint8),90)

