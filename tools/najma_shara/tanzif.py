# نجمة شارة القائد: قص من الوردي ← it_shard.webp
import cv2,numpy as np,os
d=os.path.dirname(os.path.abspath(__file__));im=cv2.imread(d+'/najma.jpg');print(im.shape)
s=1024/im.shape[0];im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
b,g,r=[im[...,i].astype(int) for i in range(3)]
m=((r-np.minimum(g,b))<2)&(r<205)
m=m.astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(7,7)))
k,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(st[1:,4])).astype(np.uint8)
c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m[:]=0;cv2.drawContours(m,c,-1,1,-1)
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)));m=cv2.erode(m,cv2.getStructuringElement(2,(3,3)))
# حافة نظيفة: لون الحافة من داخل النجمة
core=cv2.erode(m,cv2.getStructuringElement(2,(5,5)));out=cv2.inpaint(im,((1-core)*cv2.dilate(m,np.ones((9,9),np.uint8))).astype(np.uint8)*255,3,cv2.INPAINT_TELEA)
a=cv2.GaussianBlur(m*255,(0,0),1.1);x,y,w,h=cv2.boundingRect((a>8).astype(np.uint8));S=max(w,h)+16
o=np.zeros((S,S,4),np.uint8);yy,xx=(S-h)//2,(S-w)//2;o[yy:yy+h,xx:xx+w]=np.dstack([out,a])[y:y+h,x:x+w]
from PIL import Image
f=o.astype(np.float32);f[...,:3]*=f[...,3:]/255;f=cv2.resize(f,(224,224),interpolation=cv2.INTER_AREA);f[...,:3]=f[...,:3]*255/np.maximum(f[...,3:],1)
Image.fromarray(np.clip(f,0,255).astype(np.uint8)[...,[2,1,0,3]],'RGBA').save(d+'/../../it_shard.webp',quality=92)
