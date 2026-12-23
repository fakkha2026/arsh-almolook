# فيديو القائد (١٠ ثواني، مشي تحت/فوق/هجوم) ← شيت n2_L_ ٨ صور × ٣ صفوف
import cv2,numpy as np,sys,json
from PIL import Image
from scipy import ndimage as nd
def read(p):
  c=cv2.VideoCapture(p);F=[]
  while 1:
    k,f=c.read()
    if not k:break
    F.append(f)
  return F
def key(im):
  im=im.astype(np.float32);b=np.concatenate([im[:,:60].reshape(-1,3),im[:,-60:].reshape(-1,3)]);bg=np.median(b,0);B,G,R=im[...,0],im[...,1],im[...,2]
  m=np.minimum((R-G)/(bg[2]-bg[1]),(B-G)/(bg[0]-bg[1]));a=np.clip(1-(m-.10)/.72,0,1)
  a[np.linalg.norm(im-bg,axis=2)<30]=0
  # أثر الضربة = أبيض شفاف فوق الوردي: يصير أبيض شفاف
  q=np.clip(1-m,0,1);tr=(m>.07)&(m<.93)&(np.linalg.norm(im-(bg*(1-q[...,None])+255*q[...,None]),axis=2)<42);tr=nd.binary_opening(tr,iterations=2);tr=nd.binary_dilation(tr,iterations=3)&(m>.05)&(G>bg[1]+4)&(R>200)
  # داخل الجسم: أي لون قريب من الوردي وهو مو لاصق بالخلفية يبقى
  hard=a>.5;inn=nd.binary_erosion(nd.binary_fill_holes(hard),iterations=5)&(m<.45)&~tr;a[inn]=1;a[tr]=q[tr]*.8
  A=a[...,None];c=np.where(A>.03,np.clip((im-bg*(1-A))/np.maximum(A,.03),0,255),0)
  ed=nd.binary_dilation(a<.5,iterations=4)&(a>0);ex=np.clip(np.minimum(c[...,2],c[...,0])-c[...,1],0,None)*ed;c[...,0]-=ex*.85;c[...,2]-=ex*.4*(c[...,2]<c[...,0]+70)
  c[tr]=255
  al=(a*255).astype(np.uint8);lb,k=nd.label(al>40)
  if k:
    sz=nd.sum(al>40,lb,range(1,k+1));big=np.argmax(sz)+1;ys,xs=np.where(lb==big);
    keep=[i+1 for i,s in enumerate(sz) if s>150 and (i+1==big or abs(np.where(lb==i+1)[1].mean()-xs.mean())<230)];al[~nd.binary_dilation(np.isin(lb,keep),iterations=2)]=0
  return np.dstack([np.clip(c,0,255).astype(np.uint8),al])
def loop(F,a,b,lo=18,hi=40):
  S=[cv2.resize(f[80:700,350:930],(116,124),interpolation=cv2.INTER_AREA).astype(np.float32) for f in F[a:b+1]];best=None
  for p in range(lo,hi):
    for i in range(0,len(S)-p):
      d=float(np.mean(np.abs(S[i][62:]-S[i+p][62:])))+.4*float(np.mean(np.abs(S[i]-S[i+p])))
      mv=np.mean([np.mean(np.abs(S[i][80:]-S[i+q][80:])) for q in (p//4,p//2,3*p//4)])
      s=d/(mv+.5)
      if best is None or s<best[0]:best=(s,a+i,p)
  return best
def sheet(rows,out,scale=1):
  # rows: ٣ قوائم صور مفرّغة؛ الحجم موحد على طول الجسم في أول صف
  bh=lambda o:np.where(o[...,3]>120)[0]
  H=np.median([np.ptp(bh(o)) for o in rows[0]]);k=200/H*scale;Z=[]
  for r in rows:
    y=np.percentile([bh(o).max() for o in r],60);R=[]
    for o in r:
      ys,xs=np.where(o[...,3]>120);lo=ys>ys.max()-np.ptp(ys)*.8;cx=np.median(xs);R.append((o,cx,y))
    if r is rows[2]:cx=np.median([q[1] for q in R]);R=[(o,cx,y) for o,_,y in R]
    else:cx=np.median([q[1] for q in R]);R=[(o,cx,y) for o,_,y in R]
    Z.append(R)
  L=max(max(cx-np.where(o[...,3]>60)[1].min(),np.where(o[...,3]>60)[1].max()-cx) for R in Z for o,cx,_ in R);T=max(y-np.where(o[...,3]>60)[0].min() for R in Z for o,_,y in R);D=max(np.where(o[...,3]>60)[0].max()-y for R in Z for o,_,y in R)
  cw=int(2*L*k)+8;cw+=cw%2;ch=int((T+D)*k)+8;S=Image.new('RGBA',(cw*8,ch*3))
  for r,R in enumerate(Z):
    for i,(o,cx,y) in enumerate(R):
      q=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA));w=int(cw/k)+1;h=int(ch/k)+1;x0=int(cx-w/2);y0=int(y-(ch-6-D*k)/k);c=q.crop((x0,y0,x0+w,y0+h)).resize((cw,ch),Image.LANCZOS);S.paste(c,(cw*i,ch*r))
  S.save(out,quality=88,method=6);return cw,ch
