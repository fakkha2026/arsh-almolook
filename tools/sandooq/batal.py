# شيت البطل الطالع من الصندوق: python3 batal.py اسم ث_بداية_القفزة ث_نهاية  → fx_hero_<اسم>.webp (12fps)
import cv2,numpy as np,sys,os,json
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/';n,t0,t1=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
def key(a):
    a=a.astype(np.float32);bg=np.median(np.concatenate([a[:,:60].reshape(-1,3),a[:,-60:].reshape(-1,3)]),0)
    b,g,r=cv2.split(a);K=min(bg[0],bg[2])-bg[1];k=np.minimum(r,b)-g
    al=np.clip((1-k/(K*.95)-.10)/.72,0,1);al=np.where(k<K*.16,1,al);A=np.maximum(al,.05)[...,None]
    c=np.clip((a-(1-A)*bg)/A,0,255);s=np.clip(np.minimum(c[...,2],c[...,0])-c[...,1],0,None)
    e=cv2.dilate((al<.97).astype(np.uint8),np.ones((9,9),np.uint8))>0;s=np.where(e,s,0);c[...,2]-=s;c[...,0]-=s
    al=cv2.erode(al,np.ones((2,2)));al[al<.05]=0;return c,al
cap=cv2.VideoCapture(D+n+'.mp4');F=[]
while 1:
    ok,f=cap.read()
    if not ok:break
    F.append(f)
idx=[round(t*24) for t in np.arange(t0,t1,1/12)];R=[key(F[min(i,len(F)-1)]) for i in idx]
M=np.max([al for _,al in R],0)>.3;ys,xs=np.nonzero(M);x0,x1,y0,y1=max(0,xs.min()-6),min(1280,xs.max()+6),max(0,ys.min()-6),min(720,ys.max()+6)
feet=[int(np.nonzero((al>.5).sum(1)>5)[0].max()) for _,al in R];last=R[-1][1];lx=np.nonzero((last[-int(720-feet[-1])-60:]>.5).any(0))[0] if feet[-1]<719 else np.array([640])
k=340/(y1-y0) if (y1-y0)>340 else 1;W,H=round((x1-x0)*k),round((y1-y0)*k);C=10;S=Image.new('RGBA',(W*C,H*-(-len(R)//C)))
for i,(c,al) in enumerate(R):
    p=np.dstack([c[...,::-1]*al[...,None],al*255])[y0:y1,x0:x1].astype(np.float32);p=cv2.resize(p,(W,H),interpolation=cv2.INTER_AREA);q=np.maximum(p[...,3:]/255,1e-3);p[...,:3]=np.where(p[...,3:]>0,p[...,:3]/q,0)
    S.paste(Image.fromarray(p.clip(0,255).astype(np.uint8),'RGBA'),(i%C*W,i//C*H))
S.save(D+f'../../fx_hero_{n}.webp',quality=82,method=4,alpha_quality=88)
print(json.dumps(dict(n=n,w=W,h=H,c=C,f=len(R),foot=round((max(feet)-y0)*k),cx=round((640-x0)*k)),ensure_ascii=False),'feet',feet[:30],y0,y1)
