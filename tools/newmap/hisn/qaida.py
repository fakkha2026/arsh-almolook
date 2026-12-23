# قاعدة عشب وظل للحصن والراية من عشب قلعة اللاعب (mc_fr1): al_fort_b (تحت) و al_fort_f (عشب قدام الجدار) و al_flag_b
import cv2,numpy as np,os
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';rng=np.random.default_rng(5)
rd=lambda p:cv2.imread(R+p,-1).astype(np.float32);g=lambda I,s:cv2.GaussianBlur(I,(0,0),s)
F=rd('al_fort.webp');P=rd('mc_fr1.webp');fh,fw=F.shape[:2];PX,PB=190,210;W,H=fw+2*PX,fh+PB        # إزاحة الحصن داخل القاعدة (PX,0)
h=cv2.cvtColor(P[...,:3].astype(np.uint8),cv2.COLOR_BGR2HSV);gr=((h[...,0]>28)&(h[...,0]<50)&(h[...,1]>110)&(P[...,3]>250)).astype(np.uint8);gr[:255]=0
gr=cv2.erode(cv2.morphologyEx(gr,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),np.ones((3,3),np.uint8))
# بلاطة عشب: نعبي كل مكان من أقرب عشب بعينات عشوائية متراكبة
ys,xs=np.nonzero(cv2.erode(gr,np.ones((15,15),np.uint8)));print('عينات عشب',len(ys))
T=np.zeros((H//2+60,W//2+60,3),np.float32);wt=np.zeros(T.shape[:2],np.float32);yy,xx=np.mgrid[-14:15,-14:15];w=np.exp(-(xx**2+yy**2)/60.).astype(np.float32)
for _ in range(16000):
  i=rng.integers(len(ys));y,x=ys[i],xs[i]
  if y<14 or x<14 or y+15>P.shape[0] or x+15>P.shape[1]:continue
  m=w*gr[y-14:y+15,x-14:x+15];v=rng.integers(14,T.shape[0]-15);u=rng.integers(14,T.shape[1]-15);S=slice(v-14,v+15),slice(u-14,u+15)
  k=(m**2)[...,None]*1.;a=k/(k+.25);T[S]=T[S]*(1-a)+P[y-14:y+15,x-14:x+15,:3]*a;wt[S]=np.maximum(wt[S],m)
T=np.where(wt[...,None]>.05,T,P[gr>0][:,:3].mean(0));T=cv2.resize(T,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)[20:20+H,20:20+W]
mu=T.mean((0,1));T=mu+(T-mu)*1.0
fa=np.zeros((H,W),np.float32);fa[:fh,PX:PX+fw]=F[...,3]/255
# بصمة الحصن على الأرض: معيّن من الأبراج الثلاث ونظيرها الخلفي
L,B,Rr=(62+PX,650),(426+PX,850),(828+PX,646);K=(L[0]+Rr[0]-B[0],L[1]+Rr[1]-B[1]);fp=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(fp,np.int32([L,B,Rr,K]),1)
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,int(n*.62)|1))
fp=cv2.dilate(fp,E(150));d=cv2.distanceTransform(1-fp,cv2.DIST_L2,5)
n=g(rng.standard_normal((H,W)).astype(np.float32),26);n/=n.std();n2=g(rng.standard_normal((H,W)).astype(np.float32),5);n2/=n2.std()
pad=np.clip(1-(d+n*9+n2*3-34)/84,0,1);pad=pad*pad*(3-2*pad)
sh=g(cv2.warpAffine(fp.astype(np.float32),np.float32([[1,0,26],[0,1,12]]),(W,H)),20);ao=g(fp.astype(np.float32),9)     # ظل عام + ظل عند الجدار
C=T*(1-.42*sh[...,None])*(1-.28*ao[...,None]);out=np.dstack([C,pad*255]).clip(0,255)
cv2.imwrite('/tmp/w/fb.png',out.astype(np.uint8))
# عشب قدام أسفل الجدار: ريش أطوال مختلفة، لونه من نفس البلاطة
bot=np.full(W,-1);
for x in range(W):
  q=np.nonzero(fa[:,x]>.5)[0]
  if len(q):bot[x]=q[-1]
big=np.zeros((H*2,W*2,4),np.float32)
for _ in range(620):
  x=int(rng.integers(PX,PX+fw));b=bot[x]
  if b<600:continue
  gate=PX+560<x<PX+720 and False
  cl=n[min(H-1,b),x]
  if rng.random()>.35+.3*np.clip(cl,-1,1.3):continue
  l=rng.uniform(9,24)*(1+.35*max(0,cl));t=rng.uniform(-7,7);c=T[min(H-1,b+4),x]*rng.uniform(.72,1.12);y0=b+rng.uniform(2,7);p=np.array([[x-2.2,y0],[x+t*.4-.9,y0-l*.6],[x+t,y0-l],[x+t*.4+1.1,y0-l*.6],[x+2.2,y0]])*2
  cv2.fillPoly(big,[np.int32(p*16)],(float(c[0]),float(c[1]),float(c[2]),255.),cv2.LINE_AA,4)
f=cv2.resize(big,(W,H),interpolation=cv2.INTER_AREA);al=f[...,3:]/255;f[...,:3]=np.where(al>0,f[...,:3]/np.maximum(al,.02),0)
f=f.clip(0,255).astype(np.uint8);cv2.imwrite('/tmp/w/ff.png',f)
from PIL import Image
sv=lambda A,p,q,s:Image.fromarray(cv2.cvtColor(A.astype(np.uint8),cv2.COLOR_BGRA2RGBA)).resize((int(A.shape[1]*s),int(A.shape[0]*s)),Image.LANCZOS).save(R+p,quality=q,method=6)
Y0=440;sv(out[Y0:],'al_fort_b.webp',84,.75);sv(f[Y0:],'al_fort_f.webp',84,1);print('القاعدة',out[Y0:].shape,'W,H',W,H)
# الراية: بقعة عشب بيضاوية صغيرة مع ظل
w2,h2=360,200;y,x=np.mgrid[:h2,:w2].astype(np.float32);r=np.hypot((x-180)/150,(y-100)/78);e=np.clip((1-r-n[:h2,:w2]*.06-n2[:h2,:w2]*.03)/.5,0,1);e=e*e*(3-2*e);s2=np.clip(1.5-np.hypot((x-196)/62,(y-104)/30),0,1);s2=g(s2,5)
q=np.dstack([T[700:700+h2,300:300+w2]*(1-.5*s2[...,None]),e*235]).clip(0,255);sv(q,'al_flag_b.webp',84,.7)
# معاينة على أرض الخريطة
M=np.load('/tmp/mosaic.npy',mmap_mode='r');u=9.906;bg=cv2.resize(np.ascontiguousarray(M[int(60*u):int(110*u),int(290*u):int(345*u),::-1]),(1650,1500)).astype(np.float32)
def pt(A,x,y):
  hh,ww=A.shape[:2];a=A[...,3:].astype(np.float32)/255;bg[y:y+hh,x:x+ww]=bg[y:y+hh,x:x+ww]*(1-a)+A[...,:3]*a
pt(out.astype(np.uint8),180,150);pt(F.astype(np.uint8),180+PX,150);pt(f,180,150);cv2.imwrite('/tmp/w/pv.png',cv2.resize(bg[100:1420,150:1500].astype(np.uint8),None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA))
