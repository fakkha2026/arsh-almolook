# المربع ٢١: لون الجبال بنفسجي مثل باقي المربعات
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
def rockmask(x,polys):
    z=np.zeros((2048,2048),np.uint8)
    for p in polys: cv2.fillPoly(z,[S(p)],255)
    h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV)
    green=(h[:,:,0]>27)&(h[:,:,0]<85)&(h[:,:,1]>70)
    water=(h[:,:,0]>=88)&(h[:,:,0]<110)&(h[:,:,1]>90)
    z[green|water]=0
    return cv2.morphologyEx(z,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
P=[[(0,490),(300,690),(250,740),(0,790)],[(0,800),(75,740),(430,990),(230,1060),(100,1040),(0,1100)],
 [(0,1100),(100,1050),(420,1250),(200,1380),(100,1450),(0,1400)],
 [(0,1760),(150,1520),(370,1310),(600,1500),(740,1580),(820,1520),(960,1620),(1050,1680),(1130,1610),(1450,1800),(1500,1932),(1000,1932),(700,1932),(500,1800),(250,1790)],
 [(0,0),(90,0),(0,100)]]
ref=cv2.resize(cv2.imread('jadid/p09_t.jpg'),(2048,2048))
rm=rockmask(ref,[[(300,310),(520,165),(800,145),(1110,145),(1450,330),(1350,480),(800,585),(400,450)],[(480,1932),(730,1600),(1070,1455),(1500,1640),(1350,1932)]])
out=cv2.imread('jadid/p21.jpg'); tm=rockmask(out,P)
L=cv2.cvtColor(out,cv2.COLOR_BGR2LAB).astype(np.float32); R=cv2.cvtColor(ref,cv2.COLOR_BGR2LAB).astype(np.float32)
a,b=L[tm>0],R[rm>0]
new=(L-a.mean(0))*(b.std(0)/a.std(0))+b.mean(0)
new=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
w=cv2.GaussianBlur(tm,(0,0),3).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p21.jpg',(out*(1-w)+new*w).astype(np.uint8),[1,97])
