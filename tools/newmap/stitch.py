# يركّب المربعات الجاهزة بتداخل ناعم: python3 stitch.py <أول> <آخر> <الملف> [مقياس]
import sys, json
from PIL import Image
import numpy as np
B=json.load(open('pieces64/boxes.json'))
a,b,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; S=float(sys.argv[4]) if len(sys.argv)>4 else 2
ks=[int(x) for x in a.split(",")] if "," in a else range(int(a),b+1); X0=min(B[str(k)][0] for k in ks);Y0=min(B[str(k)][1] for k in ks)
X1=max(B[str(k)][2] for k in ks);Y1=max(B[str(k)][3] for k in ks)
Wc,Hc=round((X1-X0)*S),round((Y1-Y0)*S)
can=np.zeros((Hc,Wc,3),np.float32); ws=np.zeros((Hc,Wc,1),np.float32)
def ramp(n,lo,hi,f):
    r=np.ones(n,np.float32)
    if lo: r[:f]=np.linspace(0,1,f)
    if hi: r[-f:]=np.linspace(1,0,f)
    return r
for k in ks:
    x0,y0,x1,y1=B[str(k)]; px,py=round((x0-X0)*S),round((y0-Y0)*S); w,h=round((x1-X0)*S)-px,round((y1-Y0)*S)-py
    im=np.asarray(Image.open(f'gemini64/m{k:02d}.jpg').convert('RGB').resize((w,h),Image.LANCZOS),np.float32)
    f=round(64*S)
    wt=np.outer(ramp(h,y0>Y0,y1<Y1,f),ramp(w,x0>X0,x1<X1,f))[...,None]+1e-6
    can[py:py+h,px:px+w]+=im*wt; ws[py:py+h,px:px+w]+=wt
Image.fromarray((can/ws).clip(0,255).astype('uint8')).save(out,quality=90)
