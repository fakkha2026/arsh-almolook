# المربع ٢٤: لون عشب الجزيرة مثل باقي الأرض، وإزالة اللون الزيتوني تحت الجبال
import cv2, numpy as np
K=2048/1932
im=cv2.imread('jadid/p24.jpg')
def S(p): return (np.array(p)*K).astype(np.int32)
h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
olive=(h[...,0]>=15)&(h[...,0]<31)&(h[...,1]>110)&(h[...,2]>50)&(h[...,2]<170)
z=np.zeros(im.shape[:2],np.uint8)
z[:,:S([(1100,0)])[0][0]]=255; z[:S([(0,420)])[0][1]]=0
o=cv2.GaussianBlur((olive&(z>0)).astype(np.float32),(0,0),3)
h2=h.astype(np.float32); h2[...,0]=h2[...,0]*(1-o)+38*o
cv2.imwrite('jadid/p24.jpg',cv2.cvtColor(np.clip(h2,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR),[1,97])
