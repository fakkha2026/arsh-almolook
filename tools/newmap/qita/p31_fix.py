# المربع ٣١: توحيد العشب، وقطع الطريق عند موقع الحصن (المخطط ما فيه طريق تحته)
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
exec(open('p29_fix.py').read().replace('9bc95da0','8157b10a').split("cv2.imwrite")[0])
im=cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
m=np.zeros((2048,2048),np.uint8)
cv2.polylines(m,[S([(838,1120),(805,1180),(775,1250),(752,1330),(712,1400),(645,1465),(560,1525),(470,1575),(420,1610)])],False,255,int(135*K))
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
g=((hsv[...,0]>35)&(hsv[...,0]<90)&(hsv[...,2]>110)&(cv2.dilate(m,np.ones((15,15),np.uint8))==0)).astype(np.float32)
base=cv2.GaussianBlur(im*g[...,None],(0,0),45)/(cv2.GaussianBlur(g,(0,0),45)[...,None]+1e-6)
p=im[int(1000*K):int(1100*K),int(1100*K):int(1500*K)]
det=np.clip(p-cv2.GaussianBlur(p,(0,0),7),-12,12)
det=np.hstack([det,det[:,::-1]]); det=np.vstack([det,det[::-1]]); det=np.tile(det,(2048//det.shape[0]+1,2048//det.shape[1]+1,1))[:2048,:2048]
a=cv2.GaussianBlur(m,(0,0),7).astype(np.float32)/255
yy=np.arange(2048)[:,None]; a*=np.clip((yy-1095*K)/(110*K),0,1)
a=a[...,None]
o=im*(1-a)+np.clip(base+det,0,255)*a
cv2.imwrite('jadid/p31_raw.jpg',np.clip(o,0,255).astype(np.uint8),[1,97])
