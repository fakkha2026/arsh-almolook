# المربع ٢٢: لون الجبال بنفسجي مثل باقي المربعات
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
P=[[(1670,690),(1860,560),(1932,510),(1932,700),(1750,765)],[(1510,985),(1800,780),(1860,745),(1932,800),(1932,1050),(1830,1020),(1700,1150),(1600,1050)],
 [(1500,1330),(1760,1140),(1800,1125),(1932,1250),(1932,1500),(1750,1500),(1600,1360)],
 [(400,1850),(620,1710),(800,1645),(880,1700),(1090,1520),(1200,1620),(1360,1470),(1545,1350),(1650,1460),(1932,1680),(1932,1800),(1700,1900),(1300,1932),(700,1932)],
 [(1770,0),(1932,0),(1932,130)]]
ref=cv2.resize(cv2.imread('jadid/p09_t.jpg'),(2048,2048))
rm=rockmask(ref,[[(300,310),(520,165),(800,145),(1110,145),(1450,330),(1350,480),(800,585),(400,450)],[(480,1932),(730,1600),(1070,1455),(1500,1640),(1350,1932)]])
out=cv2.imread('jadid/p22.jpg'); tm=rockmask(out,P)
L=cv2.cvtColor(out,cv2.COLOR_BGR2LAB).astype(np.float32); R=cv2.cvtColor(ref,cv2.COLOR_BGR2LAB).astype(np.float32)
a,b=L[tm>0],R[rm>0]
new=(L-a.mean(0))*(b.std(0)/a.std(0))+b.mean(0)
new=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
w=cv2.GaussianBlur(tm,(0,0),3).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p22.jpg',(out*(1-w)+new*w).astype(np.uint8),[1,97])
