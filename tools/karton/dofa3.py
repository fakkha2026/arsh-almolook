# ٢٤ ديسمبر: فيديوهات الأبطال الـ١٢ ← n2_L_<اسم>.webp (٨ صور × ٣ صفوف: مشي تحت، مشي فوق، ضربة)
import cv2,numpy as np,sys,glob,os,json
from PIL import Image
from scipy import ndimage as nd
from multiprocessing import Pool
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import video as V
H={ # اسم: (الملف، صور الضربة، مضاعف الحجم، بداية المفتاح)
'frida':('9ebe9387',[182,186,189,192,195,198,202,208],1,.1),
'reem':('f10dfe19',[164,168,172,176,180,184,188,193],1,.38),
'faris':('3fd3edc4',[174,180,186,190,194,198,203,214],1,.1),
'sarna':('11cb1807',[156,160,164,168,171,174,178,184],1.05,.1),
'bulat':('46cfdba2',[162,166,170,174,177,180,183,188],1,.1),
'ganzo':('5cadcb54',[158,163,168,172,175,178,182,187],1.05,.1),
'pedro':('ee3775df',[162,167,170,173,176,179,183,190],1,.1),
'valentina':('297f6684',[164,168,171,174,177,180,184,190],1.12,.1),
'gonzalo':('0c9ff5f0',[162,167,171,175,178,181,185,190],1,.1),
'bastian':('a1c03881',[160,166,171,175,178,181,185,190],1,.1),
'elodie':('705bd1ef',[166,171,177,188,199,203,208,216],1.3,.1),
'thorgan':('f27815b9',[183,188,192,196,199,202,206,212],1.05,.1)}
def key(im,lo=.1,fx=False):
  im=im.astype(np.float32);h,w=im.shape[:2]
  # الخلفية تتدرج شوي: خط بين يسار ويمين لكل صف
  l=cv2.GaussianBlur(np.median(im[:,4:60],1)[:,None],(1,61),0).reshape(h,1,3);r=cv2.GaussianBlur(np.median(im[:,-60:-4],1)[:,None],(1,61),0).reshape(h,1,3)
  if fx:l=r=np.median(np.concatenate([im[:40].reshape(-1,3),im[-40:].reshape(-1,3)]),0).reshape(1,1,3)*np.ones((h,1,1))
  t=np.linspace(0,1,w)[None,:,None];bg=l*(1-t)+r*t;B,G,R=[im[...,i] for i in range(3)]
  m=np.minimum((R-G)/(bg[...,2]-bg[...,1]),(B-G)/(bg[...,0]-bg[...,1]));a=np.clip(1-(m-lo)/(.86-lo),0,1);a[np.linalg.norm(im-bg,axis=2)<34]=0
  solid=nd.binary_fill_holes(a>.5);inn=nd.binary_erosion(solid,iterations=4)&(m<.5);a[inn]=1
  if fx:  # أثر الضربة شفاف فوق الوردي: ينفك الوردي كله منه عشان يطلع لونه الأصلي
    e=(m>.03)&(im.max(2)>172);e=nd.binary_dilation(nd.binary_opening(e,iterations=1),iterations=2)&(m>.03)&(im.max(2)>150);a[e]=np.clip(1-m[e]*1.04,0,1)
  A=a[...,None];c=np.where(A>.03,np.clip((im-bg*(1-A))/np.maximum(A,.03),0,255),0)
  ed=(nd.binary_dilation(a<.5,iterations=4)|(e if fx else False))&(a>0);ex=np.clip(np.minimum(c[...,2],c[...,0])-c[...,1],0,None)*ed*(.55 if lo>.2 else 1);c[...,0]-=ex*.85;c[...,2]-=ex*.45*(c[...,2]<c[...,0]+70)
  al=(a*255).astype(np.uint8);lb,k=nd.label(al>40)
  if k:
    sz=nd.sum(al>40,lb,range(1,k+1));al[~nd.binary_dilation(np.isin(lb,[i+1 for i,s in enumerate(sz) if s>(60 if fx else 400)]),iterations=2)]=0
  return np.dstack([np.clip(c,0,255).astype(np.uint8),al])
def do(n):
  f,atk,sc,lo=H[n];F=V.read(glob.glob(f'/mnt/user-data/uploads/{f}*')[0])
  L1=V.loop(F,2,70);L2=V.loop(F,88,144)
  pick=lambda L:[int(round(L[1]+L[2]*i/8)) for i in range(8)]
  rows=[[key(F[i],lo) for i in pick(L1)],[key(F[i],lo) for i in pick(L2)],[key(F[i],lo,True) for i in atk]];idle=key(F[158],lo)
  bx=lambda o:np.where(o[...,3]>120);Hh=np.median([np.ptp(bx(o)[0]) for o in rows[0]]);k=200/Hh*sc
  Z=[]
  for j,R in enumerate(rows):
    if j<2:y=np.percentile([bx(o)[0].max() for o in R],60);cx=np.median([np.median(bx(o)[1]) for o in R])
    else:y=bx(idle)[0].max();cx=np.median(bx(idle)[1])
    Z.append((R,cx,y))
  g=[(np.where(o[...,3]>60),cx,y) for R,cx,y in Z for o in R]
  Lx=min(178/k,max(max(cx-x.min(),x.max()-cx) for (yy,x),cx,y in g));T=min(275/k,max(y-yy.min() for (yy,x),cx,y in g));D=min(22/k,max(yy.max()-y for (yy,x),cx,y in g))
  cw=int(2*Lx*k)+8;cw+=cw%2;ch=int((T+D)*k)+8;S=np.zeros((ch*3,cw*8,4),np.uint8)
  for j,(R,cx,y) in enumerate(Z):
    M=np.float32([[k,0,cw/2-cx*k],[0,k,ch-6-D*k-y*k]])
    for i,o in enumerate(R):
      p=o.astype(np.float32);p[...,:3]*=p[...,3:]/255
      if k<1:p=cv2.GaussianBlur(p,(0,0),.38/k)
      q=cv2.warpAffine(p,M,(cw,ch),flags=cv2.INTER_LINEAR)
      if j==2:q*=np.clip(np.minimum(np.arange(cw),cw-1-np.arange(cw))/16,0,1)[None,:,None]*np.clip((ch-1-np.arange(ch))/5,0,1)[:,None,None]
      q[...,:3]=np.where(q[...,3:]>0,q[...,:3]*255/np.maximum(q[...,3:],1),0);S[ch*j:ch*j+ch,cw*i:cw*i+cw]=q.clip(0,255)
  Image.fromarray(cv2.cvtColor(S,cv2.COLOR_BGRA2RGBA)).save(f'n2_L_{n}.webp',quality=82,method=6)
  return n,cw,ch,int(D*k),L1[1:],L2[1:],round(float(k),2),os.path.getsize(f'n2_L_{n}.webp')//1024
if __name__=='__main__':
  with Pool(2) as p:
    for r in p.imap(do,sys.argv[1:] or list(H)):print(*r,flush=True)
