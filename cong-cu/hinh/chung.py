import numpy as np,cv2,sys,os
sys.path.insert(0,'/home/claude/work/sr')
R='/home/claude/work/sr/ra/'; O='/home/claude/nang99ten-create/game-kho-lau/public/hinh/m1/'; Q=[cv2.IMWRITE_WEBP_QUALITY,86]; os.makedirs(O,exist_ok=True)
def ghi(t,im,k=1.,q=86):
    if k!=1: im=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    cv2.imwrite(O+t+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q]); print(t,im.shape[1],im.shape[0],os.path.getsize(O+t+'.webp')//1000)
def doc(n):
    im=cv2.imread(R+n+'.png',-1)
    if im.shape[2]==4: a=im[...,3].astype(np.float32); im[...,3]=np.clip((a-70)*255/(200-70),0,255).astype(np.uint8)
    return im
def cat(im,cot,hang):
    h,w=im.shape[:2]; al=(im[...,3]>40).astype(np.uint8); c,nh,st,ct=cv2.connectedComponentsWithStats(al); ch,cw=h//hang,w//cot; o={}
    for i in range(1,c):
        if st[i,4]>=30: o.setdefault(min(hang-1,int(ct[i][1]//ch))*cot+min(cot-1,int(ct[i][0]//cw)),[]).append(i)
    ra=[]
    for q in range(cot*hang):
        ma=cv2.dilate(np.isin(nh,o[q]).astype(np.uint8),np.ones((5,5),np.uint8)); s=im.copy(); s[...,3]*=ma; ys,xs=np.nonzero(s[...,3]); ra.append(s[ys.min():ys.max()+1,xs.min():xs.max()+1])
    return ra
if __name__=='__main__':
    for n,c,dung in (('02','a',(1,3,4,5)),('03','b',(0,4)),('04','d',range(6))):
        for i,s in enumerate(cat(doc(n),3,2)):
            if i in dung: ghi(f'{c}{i}',s)
    for i,s in enumerate(cat(doc('05'),3,3)): ghi(f'c{i}',s,.6)
