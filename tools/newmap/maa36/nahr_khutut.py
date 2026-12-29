# يخلي خطوط الماء بنص النهر باتجاه الجريان (يسار -> يمين)
import numpy as np,cv2
from PIL import Image
f='/home/claude/ماء 1 النهر.png';a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32);H,W=a.shape[:2]
b=cv2.GaussianBlur(a,(0,0),sigmaX=170,sigmaY=5,borderType=cv2.BORDER_REFLECT)
yy=np.arange(H)[:,None];m=np.clip((yy-215)/70,0,1)*np.clip((775-yy)/60,0,1);m=np.repeat(m,W,1)[...,None]
o=a*(1-m)+b*m
r=np.random.default_rng(7);lay=np.zeros((H,W),np.float32)
for k in range(18):
    y=250+(k%6)*82+r.uniform(-28,28);L=r.uniform(130,330);x=(k//6)*640+r.uniform(0,420);amp=r.uniform(-12,12);t=r.uniform(2.5,5.5);al=r.uniform(.28,.62)
    pts=np.linspace(0,1,500);P=[(x+L*p,y+amp*np.sin(p*3.1)) for p in pts];l=np.zeros((H,W),np.float32)
    for p,(X,Y) in zip(pts,P):cv2.circle(l,(int(X*8),int(Y*8)),int(max(.6,t*np.sin(np.pi*p)**.8)*8),1,-1,cv2.LINE_AA,3)
    lay=np.maximum(lay,cv2.GaussianBlur(l,(0,0),2.2)*al)
o=o*(1-lay[...,None])+np.array([140,190,214])*lay[...,None]
Image.fromarray(o.clip(0,255).astype('uint8')).save(f)
