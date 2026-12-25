# المربع ٢٧: حذف فرع طريق مائل ما هو موجود بالمخطط
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
im=cv2.imread('/mnt/user-data/attachments/6af2e8a0-5104-51f7-80e4-93403d288a2f/09be71e0-image.jpg').astype(np.float32)
m=np.zeros((2048,2048),np.uint8)
cv2.polylines(m,[S([(815,1112),(880,1070),(940,1030),(1010,970),(1100,912),(1190,880),(1300,858),(1400,828),(1500,790),(1575,752),(1630,715)])],False,255,int(128*K))
pm=np.zeros_like(m)
cv2.polylines(pm,[S([(300,1045),(440,1092),(560,1112),(700,1108),(790,1120),(870,1145),(1000,1150),(1200,1190),(1400,1172),(1600,1128),(1932,1148)])],False,255,int(70*K))
cv2.polylines(pm,[S([(1722,0),(1742,100),(1718,220),(1650,350),(1638,450),(1692,560),(1696,660),(1650,760),(1625,860),(1660,960),(1725,1060),(1748,1150)])],False,255,int(84*K))
m[pm>0]=0
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
g=((hsv[...,0]>40)&(hsv[...,0]<95)&(cv2.dilate(m,np.ones((15,15),np.uint8))==0)).astype(np.float32)
base=cv2.GaussianBlur(im*g[...,None],(0,0),40)/(cv2.GaussianBlur(g,(0,0),40)[...,None]+1e-6)
p=im[int(900*K):int(1060*K),int(1250*K):int(1500*K)]   # قطعة عشب نظيفة
det=np.clip(p-cv2.GaussianBlur(p,(0,0),7),-14,14)
det=np.hstack([det,det[:,::-1]]); det=np.vstack([det,det[::-1]]); det=np.tile(det,(2048//det.shape[0]+1,2048//det.shape[1]+1,1))[:2048,:2048]
a=cv2.GaussianBlur(m,(0,0),6).astype(np.float32)[...,None]/255
a[cv2.erode(pm,np.ones((11,11),np.uint8))>0]=0
cv2.imwrite('jadid/p27_raw.jpg',np.clip(im*(1-a)+np.clip(base+det,0,255)*a,0,255).astype(np.uint8),[1,97])
