# Màn 7: hình hù tài xế mới (mặt trong bóng nón, hai mắt sáng). Màn 8: làm phẳng áo ướt của bạn nhỏ cho kín đáo
import sys; sys.argv=['x']; exec(open('/home/claude/work/cat4.py').read().split("if __name__=='__main__':")[0]); os.chdir('/home/claude/work/sr'); S={}
z=cv2.imread(GOC+'m7/b0.webp',-1); print(z.shape); hu2(7,z,(.29,0,.71,.40),1.05,.7)
p=GOC+'m7/hu2.webp'; im=cv2.imread(p); H,W=im.shape[:2]; g=np.zeros((H,W,3),np.float32)
for fx in (.355,.685): cv2.ellipse(g,(int(W*fx),int(H*.605)),(62,30),4 if fx<.5 else -4,0,360,(235,250,255),-1,cv2.LINE_AA)
gl=np.clip(g+cv2.GaussianBlur(g,(0,0),26)*.8,0,255)
for fx in (.355,.685): cv2.circle(gl,(int(W*fx),int(H*.605)),11,(8,6,6),-1,cv2.LINE_AA)
v=(gl.max(2,keepdims=True)>12); im=np.clip(im.astype(np.float32)*(1-np.clip(g.max(2,keepdims=True)/255,0,1))+gl,0,255).astype(np.uint8); cv2.imwrite(p,im,[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite('/tmp/h0.jpg',cv2.resize(im,None,fx=.35,fy=.35))
# màn 8
f=GOC+'m8/b0.webp'; z=cv2.imread(f,-1); h,w=z.shape[:2]; m=np.zeros((h,w),np.float32); k=h/620
cv2.fillPoly(m,[(np.array([(150,232),(290,232),(296,330),(292,420),(306,505),(140,505),(152,420),(150,330)],np.float32)*k).astype(np.int32)],1.); m=cv2.GaussianBlur(m,(0,0),7*k)[...,None]
c=z[...,:3].astype(np.float32); phang=cv2.GaussianBlur(cv2.medianBlur(z[...,:3],41),(0,0),16).astype(np.float32); tb=c[int(300*k):int(420*k),int(170*k):int(280*k)].reshape(-1,3).mean(0); phang=phang*.35+tb*.65
c=c*(1-m*.9)+phang*m*.9; z[...,:3]=np.clip(c,0,255).astype(np.uint8); g=(8,int(300*k))
def net(*p,d=3,mau=(196,150,98)): q=(np.array(p,np.float32)*k).astype(np.int32); q=q[None]; o=z[...,:3].copy(); cv2.polylines(o,q,False,mau,int(d*k),cv2.LINE_AA); z[...,:3]=o
net((168,296),(222,302),(280,296),d=2.2); net((143,470),(180,498),(225,508),(270,500),(303,474),d=2.6);
cv2.imwrite(f,z,[cv2.IMWRITE_WEBP_QUALITY,88]); a=z[...,3:]/255.; cv2.imwrite('/tmp/b8.jpg',(z[...,:3]*a+np.array([50,48,40])*(1-a)).astype(np.uint8))
