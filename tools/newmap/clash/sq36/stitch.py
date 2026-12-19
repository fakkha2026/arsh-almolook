import json,sys,os,numpy as np
from PIL import Image
B=json.load(open('boxes.json')); sc=float(sys.argv[2]) if len(sys.argv)>2 else 1.5  # px per overview px
ns=[k for k in range(1,37) if os.path.exists(f'gemini/m{k:02d}.jpg')]
x1=max(B[k-1][2] for k in ns); y1=max(B[k-1][3] for k in ns)
W,H=round(x1*sc),round(y1*sc); acc=np.zeros((H,W,3),np.float32); wt=np.zeros((H,W),np.float32)
f=16*sc
for k in ns:
    a0,b0,a1,b1=B[k-1]; w,h=round((a1-a0)*sc),round((b1-b0)*sc)
    im=np.asarray(Image.open(f'gemini/m{k:02d}.jpg').convert('RGB').resize((w,h),Image.LANCZOS)).astype(np.float32)
    rx=np.minimum(1,np.minimum(np.arange(w)+1,(w-np.arange(w)))/ (2*f)); ry=np.minimum(1,np.minimum(np.arange(h)+1,(h-np.arange(h)))/(2*f))
    if a0==0: rx[:w//2]=1
    if b0==0: ry[:h//2]=1
    if a1==2048: rx[w//2:]=1
    if b1==2048: ry[h//2:]=1
    m=ry[:,None]*rx[None,:]; X,Y=round(a0*sc),round(b0*sc)
    hh,ww=min(h,H-Y),min(w,W-X)
    acc[Y:Y+hh,X:X+ww]+=im[:hh,:ww]*m[:hh,:ww,None]; wt[Y:Y+hh,X:X+ww]+=m[:hh,:ww]
out=(acc/np.maximum(wt,1e-6)[...,None]).clip(0,255).astype(np.uint8)
Image.fromarray(out).save(sys.argv[1],quality=88); print(out.shape)
