# تصليحات نقاط الالتقاء على الخريطة الكاملة (بعد الدمج)
# كل تصليح: نسخ قطعة من مكان (مصدر) إلى مكان (هدف) مع حواف ناعمة
# الإحداثيات بوحدة بكسل الخريطة المصغرة S=768 لكل مربع، نسبةً لنقطة الالتقاء (ix,jy)
import numpy as np,cv2
FIX=[
 # (ix,jy, هدف x0,y0,x1,y1, إزاحة المصدر dx,dy, نعومة)
 (4,2,  -45,-45,150,95,  -170,120, 10),   # ١٠/١١/١٦/١٧: سد الممر الزايد وشيل المربع الغامق
 (2,1,  -110,-15,25,85,   160,0,   10),   # ٢/٣/٨/٩: طرف الجبل المقصوص ← عشب
]
def apply(M,step):
  f=step/768.0;H,W=M.shape[:2]
  for ix,jy,x0,y0,x1,y1,dx,dy,fe in FIX:
    cx,cy=ix*step,jy*step
    X0,Y0,X1,Y1=[int(v) for v in (cx+x0*f,cy+y0*f,cx+x1*f,cy+y1*f)]
    sx,sy=int(dx*f),int(dy*f)
    pad=int(fe*f*3)
    a0,b0,a1,b1=max(0,X0-pad),max(0,Y0-pad),min(W,X1+pad),min(H,Y1+pad)
    dst=M[b0:b1,a0:a1].astype(np.float32);src=M[b0+sy:b1+sy,a0+sx:a1+sx].astype(np.float32)
    m=np.zeros(dst.shape[:2],np.float32);m[Y0-b0:Y1-b0,X0-a0:X1-a0]=1
    m=cv2.GaussianBlur(m,(0,0),fe*f)[...,None]
    M[b0:b1,a0:a1]=(dst*(1-m)+src*m).clip(0,255).astype(np.uint8)
