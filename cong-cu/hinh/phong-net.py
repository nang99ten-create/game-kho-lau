import sys,time,numpy as np,cv2,onnxruntime as O
o=O.SessionOptions(); o.intra_op_num_threads=2
S={k:O.InferenceSession(k+'/noise0_scale2x.onnx',o,providers=['CPUExecutionProvider']) for k in ('s','c')}
OFF={'s':8,'c':18}
def phong(im,k='s',T=256): # im: uint8 HxWx3 -> 2x
    f=OFF[k]; h,w=im.shape[:2]; b=T-2*f; a=cv2.copyMakeBorder(im,f,f+T,f,f+T,cv2.BORDER_REFLECT_101)[...,::-1].astype(np.float32)/255; ra=np.zeros((h*2,w*2,3),np.uint8)
    for y in range(0,h,b):
        for x in range(0,w,b):
            t=a[y:y+T,x:x+T].transpose(2,0,1)[None]; r=S[k].run(None,{'x':t})[0][0]; assert r.shape[1]==b*2,(r.shape,b)
            r=(np.clip(r,0,1)*255+.5).astype(np.uint8).transpose(1,2,0)[...,::-1]; hh=min(b*2,h*2-y*2); ww=min(b*2,w*2-x*2); ra[y*2:y*2+hh,x*2:x*2+ww]=r[:hh,:ww]
    return ra
if __name__=='__main__':
    im=cv2.imread('/home/claude/work/goc1/04.png')[600:856,100:480]
    for k in 'sc':
        t=time.time(); r=phong(im,k); print(k,time.time()-t); cv2.imwrite(f'/tmp/p_{k}.png',r)
    cv2.imwrite('/tmp/p_0.png',cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC))
