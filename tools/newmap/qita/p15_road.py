# يشيل الطريق اللي زاده Gemini داخل جزيرة العرش (المخطط ما فيه طريق هنا)
import cv2, numpy as np
K=2048/1932
im=cv2.imread('jadid/p15.jpg').astype(np.float32)
u=im.astype(np.uint8); h=cv2.cvtColor(u,cv2.COLOR_BGR2HSV)
P=(np.array([(1405,1548),(1462,1612),(1565,1690),(1640,1765),(1692,1860),(1722,1960)])*K).astype(np.int32)
z=np.zeros((2048,2048),np.uint8); cv2.polylines(z,[P],False,255,int(185*K))
br=np.zeros_like(z); cv2.fillPoly(br,[(np.array([(1225,1390),(1345,1390),(1435,1520),(1340,1565),(1225,1440)])*K).astype(np.int32)],255); z[br>0]=0
g=(h[:,:,0]>27)&(h[:,:,0]<88)&(h[:,:,2]>135)&(z==0)
s=cv2.GaussianBlur(im*g[...,None],(0,0),35)/(cv2.GaussianBlur(g.astype(np.float32),(0,0),35)[...,None]+1e-6)
p=u[int(880*K):int(880*K)+256,int(880*K):int(880*K)+256].astype(np.float32); d=np.clip(p-cv2.GaussianBlur(p,(0,0),6),-12,12)
d=np.hstack([d,d[:,::-1]]); d=np.vstack([d,d[::-1]]); d=np.tile(d,(4,4,1))
a=cv2.GaussianBlur(z,(0,0),7).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p15.jpg',np.clip(im*(1-a)+(s+d)*a,0,255).astype(np.uint8),[1,97])
