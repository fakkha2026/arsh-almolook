# المربع ٢٢: لون عشب الجزيرة مثل باقي الأرض، وإزالة اللون الزيتوني تحت الجبال
import cv2, numpy as np
K=2048/1932
im=cv2.imread('jadid/p22.jpg')
def S(p): return (np.array(p)*K).astype(np.int32)
h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); L=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32)
grass=(h[...,0]>22)&(h[...,0]<60)&(h[...,1]>90)&(h[...,2]>110)
ref=np.zeros(grass.shape,bool); r=S([(700,1000),(1400,1500)]); ref[r[0,1]:r[1,1],r[0,0]:r[1,0]]=True
isl=np.zeros(grass.shape,np.uint8)
cv2.fillPoly(isl,[S([(0,0),(360,0),(460,80),(640,130),(750,290),(700,380),(560,480),(440,560),(250,610),(100,590),(0,550)])],255)
m=(isl>0)&grass
new=L+(np.median(L[grass&ref],0)+np.array([8,0,0])-np.median(L[m],0))
new=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
w=cv2.GaussianBlur(m.astype(np.float32),(0,0),2)[...,None]
im=(im*(1-w)+new*w).astype(np.uint8)
h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
olive=(h[...,0]>=15)&(h[...,0]<31)&(h[...,1]>110)&(h[...,2]>50)&(h[...,2]<170)
z=np.zeros_like(isl)
for p in ([(400,1700),(1500,1250),(1500,700),(1932,400),(1932,1932),(400,1932)],):
    cv2.fillPoly(z,[S(p)],255)
o=cv2.GaussianBlur((olive&(z>0)).astype(np.float32),(0,0),3)
h2=h.astype(np.float32); h2[...,0]=h2[...,0]*(1-o)+38*o
cv2.imwrite('jadid/p22.jpg',cv2.cvtColor(np.clip(h2,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR),[1,97])
