# المربع ١٦: توحيد درجتين العشب، ومسح الأثر الشفاف للطريق فوق الخندق
import cv2, numpy as np
K=2048/1932
im=cv2.imread('jadid/p16.jpg')
m=np.zeros((2048,2048),np.uint8)
for cx,cy,a,b in [(572,1497,48,28),(622,1468,42,26)]: cv2.ellipse(m,(int(cx*K),int(cy*K)),(int(a*K),int(b*K)),15,0,360,255,-1)
im=cv2.inpaint(im,m,7,cv2.INPAINT_TELEA)
h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
g=(h[:,:,0]>27)&(h[:,:,0]<80)&(h[:,:,2]>135)&(h[:,:,1]>60)
ref=cv2.resize(cv2.imread('jadid/p12_t.jpg'),(2048,2048)); r=cv2.cvtColor(ref,cv2.COLOR_BGR2HSV)
t=np.median(ref[(r[:,:,0]>27)&(r[:,:,0]<80)&(r[:,:,2]>135)&(r[:,:,1]>60)],0)
x=im.astype(np.float32); gf=g.astype(np.float32)
low=cv2.GaussianBlur(x*gf[...,None],(0,0),90)/(cv2.GaussianBlur(gf,(0,0),90)[...,None]+1e-6)
w=cv2.GaussianBlur(gf,(0,0),3)[...,None]
cv2.imwrite('jadid/p16.jpg',np.clip(x+(t-low)*w*.7,0,255).astype(np.uint8),[1,97])
