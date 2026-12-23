# وصل المربعات بدون خطوط: كل جارين يشتركون بهامش (٢a بكسل). نوحّد لونهم، ثم قصّة تمشي بأقل فرق (تتجنب قطع الجبال)، ثم دمج متعدد الطبقات
# الناتج الخريطة مع الهامش الخارجي: (6*step+2a) مربع
import os,glob,re,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__))+'/'
SZ=2048;a=int(SZ*.12/1.24);b=int(SZ*1.12/1.24);step=b-a;OV=SZ-step;RG=70      # OV عرض التداخل، والقصّة ما تقرب من طرفه أقل من RG
def gb(I,s):return cv2.GaussianBlur(I,(0,0),s)
def seam(P,Q):                                                  # P يسار، Q يمين، نفس المقاس (h,OV,3) → قناع اليمين
  d=np.abs(gb(P,1.2)-gb(Q,1.2)).sum(2)
  g=lambda I:cv2.magnitude(cv2.Sobel(I.mean(2),cv2.CV_32F,1,0),cv2.Sobel(I.mean(2),cv2.CV_32F,0,1))
  c=cv2.boxFilter(d+.12*(g(gb(P,1.2))+g(gb(Q,1.2)))+.25*np.abs(np.arange(OV)-OV/2)[None]/OV,-1,(5,5)).astype(np.float64)+.5
  c[:,:RG]=1e7;c[:,-RG:]=1e7;h=len(c);C=c.copy();B=np.zeros(c.shape,np.int8)
  for y in range(1,h):
    u=C[y-1];s=np.stack([np.r_[1e12,u[:-1]]+.6*c[y],u,np.r_[u[1:],1e12]+.6*c[y]]);k=s.argmin(0);B[y]=k-1;C[y]+=s[k,np.arange(OV)]
  x=int(C[-1].argmin());X=np.zeros(h,int)
  for y in range(h-1,-1,-1):X[y]=x;x+=int(B[y,x])
  return (np.arange(OV)[None]>=X[:,None]).astype(np.float32),X
def pyr(P,Q,m,L=5):                                             # دمج لابلاس
  h,w=m.shape;H=(h+31)//32*32;W=(w+31)//32*32;pad=lambda I:cv2.copyMakeBorder(I,0,H-h,0,W-w,cv2.BORDER_REFLECT)
  P,Q,m=pad(P),pad(Q),pad(m);out=[]
  for i in range(L):
    p,q,n=cv2.pyrDown(P),cv2.pyrDown(Q),cv2.pyrDown(m);s=P.shape[1::-1]
    out.append((P-cv2.pyrUp(p,dstsize=s))*(1-m[...,None])+(Q-cv2.pyrUp(q,dstsize=s))*m[...,None]);P,Q,m=p,q,n
  R=P*(1-m[...,None])+Q*m[...,None]
  for o in out[::-1]:R=cv2.pyrUp(R,dstsize=o.shape[1::-1])+o
  return R[:h,:w]
def tone(A,B,far=560):                                          # فرق اللون العام على طول الوصلة يتوزع على الجهتين
  P,Q=A[:,-OV:],B[:,:OV];d=Q-P;ok=(np.abs(gb(d,3)).max(2)<26).astype(np.float32)+1e-3
  s=np.stack([(d[...,c]*ok).sum(1) for c in range(3)],1).astype(np.float32);w=ok.sum(1,keepdims=True).astype(np.float32)
  k=lambda v:cv2.sepFilter2D(v,-1,np.ones(1),cv2.getGaussianKernel(781,130),borderType=cv2.BORDER_REFLECT)
  o=(k(s)/k(w).reshape(-1,1)).clip(-14,14)[:,None]*.5
  r=np.clip((np.arange(far)+1)/(far-OV),0,1).astype(np.float32);r=r*r*(3-2*r)
  A[:,-far:]+=o*r[None,:,None];B[:,:far]-=o*r[::-1][None,:,None]
def level(F,L,far=330):                                         # خط سطوع مدفون في الصورة عند طرف الهامش: نقيس القفزة ونوزعها على الجهتين
  p,q=F[:,L-34:L-6].mean(1),F[:,L+6:L+34].mean(1);d=q-p;ok=(np.abs(d).max(1)<30).astype(np.float32)[:,None]+1e-3
  K=cv2.getGaussianKernel(421,70);k=lambda v:cv2.sepFilter2D(v.astype(np.float32),-1,np.ones(1),K,borderType=cv2.BORDER_REFLECT)
  o=(k(d*ok)/k(ok).reshape(-1,1)).clip(-16,16)[:,None]*.5
  r=np.clip(1-np.arange(far)/far,0,1).astype(np.float32);r=r*r*(3-2*r);s=2.5
  x=np.arange(-far,far)+.5;u=1/(1+np.exp(-x/s));z=r[np.minimum(np.abs(x).astype(int),far-1)]*(1-2*u)
  F[:,L-far:L+far]+=o*z[None,:,None].astype(np.float32)
def join(A,B):
  tone(A,B);P,Q=A[:,-OV:],B[:,:OV];m,X=seam(P,Q);R=pyr(P,Q,m)
  e=np.clip(np.arange(OV)/28,0,1).astype(np.float32)[None,:,None];R=P*(1-e)+R*e;e=e[:,::-1];R=Q*(1-e)+R*e
  F=np.hstack([A[:,:-OV],R,B[:,OV:]]);level(F,A.shape[1]);level(F,A.shape[1]-OV);return F
def shade(X,q=8):                                               # بقع الظل الغامقة على العشب ترجع لسطوع اللي حولها
  J=cv2.resize(X,None,fx=1/q,fy=1/q,interpolation=cv2.INTER_AREA);h=cv2.cvtColor(J,cv2.COLOR_RGB2HSV);v=cv2.cvtColor(J,cv2.COLOR_RGB2GRAY).astype(np.float32)
  k=((h[...,0]>27)&(h[...,0]<50)&(h[...,1]>95)&(v>62)).astype(np.uint8);k=cv2.erode(k,np.ones((3,3),np.uint8)).astype(np.float32)+1e-4
  lo=lambda s:cv2.GaussianBlur(v*k,(0,0),s)/cv2.GaussianBlur(k,(0,0),s)
  n=lo(3.5);w=lo(75);g=1+.8*np.clip((w-3-n)/n,0,.5);g=cv2.GaussianBlur(g*k,(0,0),1.6)/cv2.GaussianBlur(k,(0,0),1.6);g=1+(g-1)*cv2.GaussianBlur(k,(0,0),1.6).clip(0,1)
  g=cv2.resize(g,X.shape[1::-1],interpolation=cv2.INTER_LINEAR)
  for y in range(0,len(X),512):X[y:y+512]=(X[y:y+512]*g[y:y+512,:,None]).clip(0,255).astype(np.uint8)
  return X
def build():
  im=lambda n:cv2.cvtColor(cv2.resize(cv2.imread(D+f'r{n:02d}.jpg'),(SZ,SZ),interpolation=cv2.INTER_LANCZOS4),cv2.COLOR_BGR2RGB).astype(np.float32)
  F=None
  for j in range(6):
    S=im(1+6*j)
    for i in range(1,6):S=join(S,im(1+i+6*j))
    S=S.transpose(1,0,2).copy();F=S if F is None else join(F,S);print('صف',j+1,F.shape,flush=True)
  return shade(F.transpose(1,0,2).clip(0,255).astype(np.uint8))
if __name__=='__main__':np.save('/tmp/mosaic_ext.npy',build())
