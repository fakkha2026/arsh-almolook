# المربع ١٧: تكملة طريق الشرق حتى الحافة (نفس المخطط، يكمل في المربع ١٨)
import cv2, numpy as np
K=2048/1932
im=cv2.resize(cv2.imread('jadid/p17_orig.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
def S(p): return (np.array(p)*K).astype(np.int32)
def bez(pts,n=300):
    p=S(pts).astype(float); t=np.linspace(0,1,n)[:,None]
    return ((1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]).astype(np.int32)
path=bez([(1550,1718),(1680,1690),(1800,1745),(1960,1728)])
r=np.zeros((2048,2048),np.uint8); cv2.polylines(r,[path],False,255,int(56*K),cv2.LINE_AA)
nz=cv2.GaussianBlur(np.random.default_rng(17).standard_normal((2048,2048)).astype(np.float32),(0,0),4)*55
ra=np.clip(cv2.GaussianBlur(r.astype(np.float32)+nz*5*(r>0),(0,0),4)/255,0,1)
y,x=int(1712*K),int(1520*K); col=np.median(im[y-10:y+11,x-20:x+20].reshape(-1,3),0)
ln=np.zeros((2048,2048),np.float32)
for off,v in ((-14,-12),(3,9),(15,-9)): cv2.polylines(ln,[path+np.array([0,off])],False,v,4,cv2.LINE_AA)
tex=cv2.GaussianBlur(ln,(0,0),1.5)+nz*.4; ra=ra[...,None]
cv2.imwrite('jadid/p17_raw.jpg',(im*(1-ra)+np.clip(col+tex[...,None],0,255)*ra).astype(np.uint8),[1,97])
