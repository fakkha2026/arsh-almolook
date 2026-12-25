# المربع ١٣: توحيد لون العشب، شيل الشي البرتقالي (مورد) على الحافة، وجسر مكان تقاطع الطريق مع النهر
import cv2, numpy as np
K=2048/1932
im=cv2.resize(cv2.imread('jadid/p13_raw.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
def green(x):
    h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV)
    return ((h[:,:,0]>27)&(h[:,:,0]<88)&(h[:,:,1]>40)&(h[:,:,2]>70)).astype(np.float32)
def light(x):
    h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV); return (green(x)>0)&(h[:,:,2]>135)
ref=cv2.resize(cv2.imread('jadid/p12_t.jpg'),(2048,2048))
A=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32); B=cv2.cvtColor(ref,cv2.COLOR_BGR2LAB).astype(np.float32)
new=A+(np.median(B[light(ref)],0)-np.median(A[light(im)],0))
new=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
w=cv2.GaussianBlur(green(im),(0,0),2)[...,None]
im=(im*(1-w)+new*w).astype(np.float32)
# البرتقالي
m=np.zeros((2048,2048),np.uint8); cv2.rectangle(m,(int(1893*K),int(1085*K)),(2047,int(1180*K)),255,-1)
a=cv2.GaussianBlur(m,(0,0),5).astype(np.float32)[...,None]/255
im=im*(1-a)+np.roll(im,-115,axis=0)*a
# ظلال Gemini الطويلة يمين الشجر
u=np.clip(im,0,255).astype(np.uint8); hsv=cv2.cvtColor(u,cv2.COLOR_BGR2HSV)
z=np.zeros((2048,2048),np.uint8)
for l in open('p13_old.txt'):
    x,y,h,t=l.split(); x,y,h=float(x)*K,float(y)*K,float(h)*K
    cv2.ellipse(z,(int(x+h*.48),int(y-h*.04)),(int(h*.48),int(h*.25)),10,0,360,255,-1)
z[((hsv[:,:,0]<28)|(hsv[:,:,0]>88))]=0
g=(green(u)>0)&(hsv[:,:,2]>135)&(z==0)
s_=cv2.GaussianBlur(im*g[...,None],(0,0),25)/(cv2.GaussianBlur(g.astype(np.float32),(0,0),25)[...,None]+1e-6)
det=np.clip(u-cv2.GaussianBlur(u.astype(np.float32),(0,0),5),-6,6)
a=cv2.GaussianBlur(z,(0,0),5).astype(np.float32)[...,None]/255
im=im*(1-a)+(s_+det)*a
# الجسر من المربع ١٠
src=cv2.resize(cv2.imread('jadid/p10_t.jpg'),(2048,2048)); c=src[1105:1265,1580:1780].copy()
g=np.zeros(c.shape[:2],np.uint8); b=np.zeros((1,65)); f=b.copy()
cv2.grabCut(c,g,(6,6,188,148),b,f,8,cv2.GC_INIT_WITH_RECT)
al=np.where((g==1)|(g==3),255,0).astype(np.uint8)
h=cv2.cvtColor(c,cv2.COLOR_BGR2HSV); al[((h[:,:,0]>27)&(h[:,:,0]<115))]=0
al=cv2.morphologyEx(al,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(al); al=np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8)
cnt,_=cv2.findContours(al,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); al=np.zeros_like(al); cv2.drawContours(al,cnt,-1,255,-1)
ys,xs=np.nonzero(al); c=c[ys.min():ys.max()+1,xs.min():xs.max()+1]; al=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
s=190/c.shape[1]; size=(190,int(c.shape[0]*s))
c=cv2.resize(c,size,interpolation=cv2.INTER_CUBIC); al=cv2.GaussianBlur(cv2.resize(al,size),(3,3),0)
H,W=al.shape; cx,cy=int(1635*K),int(1762*K); x0,y0=cx-W//2,cy-H//2
a=al[...,None]/255.
im[y0:y0+H,x0:x0+W]=im[y0:y0+H,x0:x0+W]*(1-a)+c*a
cv2.imwrite('jadid/p13.jpg',im.astype(np.uint8),[1,97])
