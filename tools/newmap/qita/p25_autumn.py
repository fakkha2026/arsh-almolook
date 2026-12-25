# المربع ٢٥: الشجرتان خريفيتان مثل المخطط
import cv2, numpy as np
K=2048/1932
o=cv2.imread('jadid/p25_t.jpg')
for box,rgb in (((955,100,1085,218),(128,106,40)),((1088,253,1226,376),(162,112,34))):
    x0,y0,x1,y1=[int(v*K) for v in box]; c=o[y0-20:y1+20,x0-20:x1+20].copy()
    m=np.zeros(c.shape[:2],np.uint8); b=np.zeros((1,65)); f=np.zeros((1,65))
    cv2.grabCut(c,m,(20,20,x1-x0,y1-y0),b,f,8,cv2.GC_INIT_WITH_RECT)
    a=((m==1)|(m==3)).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(a); a=(l==1+st[1:,4].argmax()).astype(np.float32)
    a=cv2.GaussianBlur(a,(0,0),1)[...,None]
    lab=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32)
    t=cv2.cvtColor(np.uint8([[rgb[::-1]]]),cv2.COLOR_BGR2LAB)[0,0].astype(np.float32)
    g=(lab[...,1]<126)&(a[...,0]>.5)   # أوراق خضراء فقط، الجذع يبقى
    ga=cv2.GaussianBlur(g.astype(np.float32),(0,0),1)[...,None]
    new=lab.copy(); new[...,0]+=t[0]-np.median(lab[...,0][g])
    for i in (1,2): new[...,i]+=t[i]-np.median(lab[...,i][g])
    n2=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
    o[y0-20:y1+20,x0-20:x1+20]=(c*(1-ga)+n2*ga).astype(np.uint8)
cv2.imwrite('jadid/p25_t.jpg',o,[1,97])
# رقعة الرمل الموجودة بالمخطط (من ملمس المربع ٢٤)
S=cv2.imread('jadid/p24_t.jpg')
def R(x0,y0,x1,y1): return [int(v*K) for v in (x0,y0,x1,y1)]
x0,y0,x1,y1=R(800,530,1260,850); P=S[y0:y1,x0:x1].astype(np.float32); h,w=P.shape[:2]
lab=cv2.cvtColor(P.astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
m=(lab[...,1]>127.5).astype(np.uint8)   # الرمل أدفأ من العشب
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(m); m=(l==1+st[1:,4].argmax()).astype(np.float32)
a=cv2.GaussianBlur(cv2.dilate(m,np.ones((15,15),np.uint8)),(0,0),7)[...,None]
cx,cy=int(1445*K),int(1312*K); X,Y=cx-w//2,cy-h//2
T=o[Y:Y+h,X:X+w].astype(np.float32)
ring=(a[...,0]<.02)
P+=np.median(T[ring],axis=0)-np.median(P[ring],axis=0)
o[Y:Y+h,X:X+w]=np.clip(T*(1-a)+P*a,0,255).astype(np.uint8)
cv2.imwrite('jadid/p25_t.jpg',o,[1,97])
