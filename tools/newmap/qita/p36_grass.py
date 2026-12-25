# المربع ٣٦: عشب فقط (مخططه كله لوحة الدليل) — من عشب المربع ٣٥
import cv2, numpy as np
K=2048/1932
src=cv2.imread('jadid/p35_t.jpg').astype(np.float32)
def reg(x0,y0,x1,y1): return src[int(y0*K):int(y1*K),int(x0*K):int(x1*K)]
S=[reg(1100,1150,1900,1900),reg(900,150,1900,650)]
tgt=np.median(np.vstack([s.reshape(-1,3) for s in S]),axis=0)
# الرقع تؤخذ من أماكن ما فيها ورود
def blue(x):
    h=cv2.cvtColor(np.clip(x,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV); return ((h[...,0]>75)&(h[...,0]<135)).sum()
# إزالة التفاوت الكبير حتى لا تظهر حدود الرقع
S=[s-cv2.GaussianBlur(s,(0,0),40)+tgt for s in S]
rng=np.random.default_rng(36)
P=360; step=240
yy=np.minimum(np.arange(P),np.arange(P)[::-1]).astype(np.float32)
w=np.clip((yy+1)/120,0,1); W=np.outer(w,w)[...,None]
acc=np.zeros((2048+2*P,2048+2*P,3),np.float32); n=np.zeros(acc.shape[:2]+(1,),np.float32)
for y in range(0,2048+P,step):
    for x in range(0,2048+P,step):
        for k in range(200):
            s=S[rng.integers(len(S))]; a=rng.integers(s.shape[0]-P); b=rng.integers(s.shape[1]-P); t=s[a:a+P,b:b+P]
            if blue(t)<15: break
        if rng.random()<.5: t=t[:,::-1]
        acc[y:y+P,x:x+P]+=(t-tgt)*W; n[y:y+P,x:x+P]+=W*W
o=tgt+(acc/np.sqrt(np.maximum(n,1e-6)))[P//2:P//2+2048,P//2:P//2+2048]
# تموج خفيف مثل باقي المربعات
lo=cv2.resize(rng.standard_normal((9,9)).astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
o+=lo[...,None]*np.array([2.0,3.5,3.0],np.float32)
# أعشاب وورود قليلة مثل باقي الأرض
for (x0,y0,x1,y1),pos in (((1340,280,1480,360),[(1350,520),(520,1500)]),((1640,1350,1820,1470),[(820,760)]),
    ((900,510,1010,575),[(430,330),(1600,900),(900,1700),(250,1050)]),((1170,645,1280,705),[(1100,200),(620,1150),(1700,1600),(1250,1250)]),
    ((1640,420,1850,475),[(1700,300),(700,420),(1400,1780),(300,1750)])):
    p=reg(x0,y0,x1,y1); h,w=p.shape[:2]; d=p-cv2.GaussianBlur(p,(0,0),18)
    f=np.zeros((h,w),np.float32); cv2.ellipse(f,(w//2,h//2),(int(w*.42),int(h*.42)),0,0,360,1,-1); f=cv2.GaussianBlur(f,(0,0),8)[...,None]
    for cx,cy in pos:
        X,Y=int(cx*K)-w//2,int(cy*K)-h//2; o[Y:Y+h,X:X+w]+=d*f
o=np.clip(o,0,255).astype(np.uint8)
cv2.imwrite('jadid/p36.jpg',o,[1,97]); cv2.imwrite('jadid/p36_t.jpg',o,[1,97])
cv2.imwrite('/mnt/user-data/outputs/المربع 36.jpg',o,[1,95])
