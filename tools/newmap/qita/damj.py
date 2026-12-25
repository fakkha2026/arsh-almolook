# دمج مربعات الصف: توحيد العشب + قص على أقل خط اختلاف + دمج متعدد الطبقات
from PIL import Image
import numpy as np, cv2, sys
def grass(x):
    f=x.astype(int);r,g,b=f[...,0],f[...,1],f[...,2]
    return ((g-r)>8)&((g-b)>8)&(g>105)&(g<215)
def load(n):
    x=np.array(Image.open(f'jadid/p{n:02d}.jpg').convert('RGB').resize((2048,2048),Image.LANCZOS)).astype(np.float32)
    m=grass(x).astype(np.float32)
    low=cv2.GaussianBlur(x*m[...,None],(0,0),120)/(cv2.GaussianBlur(m,(0,0),120)[...,None]+1e-6)
    w=cv2.GaussianBlur(m,(0,0),2)[...,None]
    return np.clip(x+(np.array([87,151,113])-low)*w*0.85,0,255)
def seam(a,b):
    c=cv2.GaussianBlur(((a-b)**2).sum(2),(0,0),6)
    H,W=c.shape;D=c.copy()
    D[:,:24]=D[:,-24:]=1e12
    for y in range(1,H):
        p=D[y-1];D[y]+=np.minimum(p,np.minimum(np.r_[p[1:],1e12],np.r_[1e12,p[:-1]]))
    path=np.zeros(H,int);path[-1]=D[-1].argmin()
    for y in range(H-2,-1,-1):
        j=path[y+1];lo=max(j-1,0);path[y]=lo+D[y,lo:j+2].argmin()
    return path
def blend(a,b,m,L=5):
    ga=[a];gb=[b];gm=[m]
    for i in range(L):
        ga.append(cv2.pyrDown(ga[-1]));gb.append(cv2.pyrDown(gb[-1]));gm.append(cv2.pyrDown(gm[-1]))
    out=ga[L]*(1-gm[L][...,None])+gb[L]*gm[L][...,None]
    for i in range(L-1,-1,-1):
        s=(ga[i].shape[1],ga[i].shape[0])
        la=ga[i]-cv2.pyrUp(ga[i+1],dstsize=s);lb=gb[i]-cv2.pyrUp(gb[i+1],dstsize=s)
        out=cv2.pyrUp(out,dstsize=s)+la*(1-gm[i][...,None])+lb*gm[i][...,None]
    return np.clip(out,0,255)
def row(ns):
    out=load(ns[0])
    for n in ns[1:]:
        b=load(n);ov=out[:,-512:]
        p=seam(ov,b[:,:512])
        m=(np.arange(512)[None,:]>p[:,None]).astype(np.float32)
        out=np.concatenate([out[:,:-512],blend(ov,b[:,:512],m),b[:,512:]],1)
    return out.astype(np.uint8)
r=row([1,2,3,4,5,6])
Image.fromarray(r).save('jadid/saf1.jpg',quality=93)
Image.fromarray(r).resize((2736,576),Image.LANCZOS).save('/mnt/user-data/outputs/الصف الأول الجديد.jpg',quality=92)
