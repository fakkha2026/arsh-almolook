# يحول فيديو فتح الصندوق إلى شيت شفاف fx_start.webp (٦٤ إطار، ٨×٨). الإطارات بـ/tmp/vf (12fps من ث ٤٫٤)
import cv2,numpy as np,glob,os
from PIL import Image
F=sorted(glob.glob('/tmp/vf/*.png'));X0,X1,Y0,Y1=290,1010,0,640;W,H=360,320
S=Image.new('RGBA',(W*8,H*8));fx=np.minimum(np.arange(720),719-np.arange(720))/70.;fy=np.arange(640)/60.
E=np.clip(np.minimum(fx[None],fy[:,None]),0,1)
bot=np.clip((640-np.arange(640))/40.,0,1)[:,None]
for i,f in enumerate(F):
    a=cv2.imread(f).astype(np.float32);bg=np.median(np.concatenate([a[600:,:200].reshape(-1,3),a[600:,1080:].reshape(-1,3)]),0)
    a=a[Y0:Y1,X0:X1];b,g,r=cv2.split(a);K=bg[1]-max(bg[0],bg[2]);k=g-np.maximum(r,b)
    al=np.clip(1-(k+4)/(K*.93),0,1);al=np.clip((al-.07)/.90,0,1);A=np.maximum(al,.04)[...,None]
    c=np.clip((a-(1-A)*bg)/A,0,255);m=np.maximum(c[...,2],c[...,0]);c[...,1]=np.minimum(c[...,1],m)
    al=al*E*bot;p=np.dstack([c[...,::-1]*al[...,None],al*255])            # تصغير بألوان مضروبة عشان ما تطلع حواف
    p=cv2.resize(p.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA);q=np.maximum(p[...,3:]/255,1e-3);p[...,:3]=np.where(p[...,3:]>0,p[...,:3]/q,0)
    S.paste(Image.fromarray(p.clip(0,255).astype(np.uint8),'RGBA'),(i%8*W,i//8*H))
    if i==0:
        ys,xs=np.nonzero(p[...,3]>150);print('bbox',xs.min()/W,xs.max()/W,ys.min()/H,ys.max()/H)
S.save(os.path.dirname(os.path.abspath(__file__))+'/../../fx_start.webp',quality=80,method=4,alpha_quality=85)
