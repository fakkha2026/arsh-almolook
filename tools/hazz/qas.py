# فعالية الحظ: يشيل الوردي ويقص القطع -> lk_*.webp
import numpy as np
from PIL import Image
from scipy import ndimage as N
import os
R=os.path.dirname(os.path.abspath(__file__));O=os.path.join(R,'..','..')
def key(p):
    C=np.asarray(Image.open(os.path.join(R,p)).convert('RGB')).astype(float);m=np.minimum(C[...,0],C[...,2])-C[...,1]
    core=m>175;lb,n=N.label(core);sz=N.sum(core,lb,range(1,n+1));bg=np.isin(lb,[i+1 for i,s in enumerate(sz) if s>400])
    near=N.binary_dilation(bg,iterations=9);a=np.ones(m.shape)
    # لون القطعة قريب الحافة: من أقرب بكسل داخلي بعيد عن الوردي
    ins=~N.binary_dilation(bg,iterations=10);idx=N.distance_transform_edt(~ins,return_distances=False,return_indices=True)
    F=C[idx[0],idx[1]];M=np.array([255,0,255.]);mf=np.minimum(F[...,0],F[...,2])-F[...,1]
    t=1-(m-mf)/np.maximum(255-mf,60);a[near]=np.clip((t[near]-.08)/.84,0,1);a[bg]=0
    aa=np.maximum(a,.02)[...,None];G=np.clip((C-(1-a[...,None])*M)/aa,0,255)
    e=near&(a<.97);k=np.minimum(G[...,0],G[...,2])-G[...,1];ex=np.maximum(k-np.maximum(mf,0)-8,0)*near
    G[...,0]-=ex;G[...,2]-=ex;G=np.where((a<.35)[...,None]&near[...,None],F,np.clip(G,0,255))
    return np.dstack([G,a*255]).astype('uint8')
def crop(A,pad=6):
    ys,xs=np.where(A[...,3]>20);return Image.fromarray(A[max(0,ys.min()-pad):ys.max()+pad,max(0,xs.min()-pad):xs.max()+pad])
W=key('ajala.jpg');ys,xs=np.where(W[...,3]>20);print('عجلة',xs.min(),xs.max(),ys.min(),ys.max())
cx,cy=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2;r=int(max(xs.max()-xs.min(),ys.max()-ys.min())/2+8)
Image.fromarray(W).crop((int(cx-r),int(cy-r),int(cx+r),int(cy+r))).resize((1000,1000),Image.LANCZOS).save(O+'/lk_wheel.webp',quality=90)
S=key('qitaa.jpg');h,w=S.shape[:2]
lb,n=N.label(N.binary_dilation(S[...,3]>40,iterations=14));print('قطع',n)
names=['icon','coin','box','c1','c2','c3','ptr','swap','q'];B=[]
for i,sl in enumerate(N.find_objects(lb)):
    m=lb[sl]==i+1
    if m.sum()<20000:continue
    A=S[sl].copy();A[...,3]=np.where(m,A[...,3],0);B.append((round((sl[0].start+sl[0].stop)/2/h*3-.5),sl[1].start,A))
B.sort(key=lambda b:(b[0],b[1]));assert len(B)==9,[(b[0],b[1]) for b in B]
for nm,(_,_,A) in zip(names,B):
    im=crop(A);im.thumbnail((420,420) if nm=='ptr' else (256,256),Image.LANCZOS);print(nm,im.size);im.save(O+f'/lk_{nm}.webp',quality=90)
Image.open(R+'/khalfiya.jpg').convert('RGB').resize((900,1600),Image.LANCZOS).save(O+'/lk_bg.webp',quality=82)
