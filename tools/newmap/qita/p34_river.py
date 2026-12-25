import cv2, numpy as np
o=cv2.imread('jadid/p34.jpg'); im=cv2.imread('/tmp/p34_orig.png')
al=cv2.GaussianBlur(cv2.imread('/tmp/p34_river.png',0),(0,0),2).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p34.jpg',(o*(1-al)+im*al).astype(np.uint8),[1,97])
# ضفاف النهر: لون رمل الطرق بدل الأصفر الفاقع
o=cv2.imread('jadid/p34.jpg')
near=cv2.dilate(cv2.imread('/tmp/p34_river.png',0),np.ones((121,121),np.uint8))
h=cv2.cvtColor(o,cv2.COLOR_BGR2HSV).astype(np.float32)
y=cv2.GaussianBlur(((h[...,0]>=15)&(h[...,0]<34)&(h[...,1]>110)&(h[...,2]>130)&(near>0)).astype(np.float32),(0,0),2)
h[...,0]=h[...,0]*(1-y)+18*y; h[...,1]*=1-.42*y
cv2.imwrite('jadid/p34.jpg',cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR),[1,97])
