# المربع ٣٠: توحيد لون العشب (النص التحتاني طالع مزرق)
import cv2, numpy as np
a=cv2.imread('/mnt/user-data/attachments/6af2e8a0-5104-51f7-80e4-93403d288a2f/29ca7dd4-image.jpg'); h,w=a.shape[:2]
im=cv2.resize(a[:h-5,:w-5],(2048,2048),interpolation=cv2.INTER_LANCZOS4)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32)
g=((hsv[...,0]>32)&(hsv[...,0]<88)&(hsv[...,2]>110)&(lab[...,1]<118)).astype(np.float32)
low=cv2.GaussianBlur(lab*g[...,None],(0,0),60)/(cv2.GaussianBlur(g,(0,0),60)[...,None]+1e-6)
tgt=np.median(lab[300:1000,500:1100][g[300:1000,500:1100]>0],axis=0)
soft=cv2.GaussianBlur(g,(0,0),4)[...,None]
lab+= (tgt-low)*soft
cv2.imwrite('jadid/p30_raw.jpg',cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR),[1,97])
