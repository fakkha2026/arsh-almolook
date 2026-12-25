# المربع ١٨: حذف فرع الطريق اللي مو بالمخطط (يمين)
import cv2, numpy as np
im=cv2.resize(cv2.imread('jadid/p18_orig.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
p=np.array([(1400,1560),(1450,1610),(1550,1650),(1650,1665),(1750,1645),(1850,1628),(1960,1640),(2070,1660)],float)
p=(p*2048/1932).astype(np.int32)
m=np.zeros((2048,2048),np.uint8); cv2.polylines(m,[p],False,255,135,cv2.LINE_AA)
m[:,:1475]=0
a=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),9)[...,None]; a[:,:1465]=0
src=np.roll(im,-150,axis=0)  # عشب من تحت الفرع
# توحيد درجة العشب المنقول مع المحيط
def low(x,w): 
    return cv2.GaussianBlur(x*w[...,None],(0,0),45)/(cv2.GaussianBlur(w,(0,0),45)[...,None]+1e-6)
w=(m==0).astype(np.float32); w[cv2.cvtColor(im,cv2.COLOR_BGR2HSV)[...,0]<30]=0
sw=np.roll(w,-150,axis=0)
src=np.clip(src-low(src.astype(np.float32),sw)+low(im.astype(np.float32),w),0,255)
cv2.imwrite('jadid/p18_raw.jpg',(im*(1-a)+src*a).astype(np.uint8),[1,97])
