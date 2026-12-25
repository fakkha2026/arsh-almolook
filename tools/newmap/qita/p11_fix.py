# المربع ١١: توحيد لون الجبال مع المربع ٩
import cv2, numpy as np
exec(open('p10_fix.py').read().split('def rockmask')[0].split('K=2048/1932')[0])
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
src=open('p10_fix.py').read(); exec(src[src.index('def rockmask'):src.index('P=[[')])
out=cv2.imread('jadid/p11.jpg')
P=[[(0,200),(30,190),(140,290),(100,430),(0,480)],
 [(205,460),(400,295),(500,345),(580,300),(780,440),(850,400),(990,510),(1230,680),(1100,820),(980,890),(870,820),(650,720),(500,620),(330,520)],
 [(1260,1180),(1560,960),(1800,1110),(1850,1190),(1700,1200),(1932,1340),(1932,1580),(1750,1620),(1600,1560),(1430,1420)],
 [(0,1740),(70,1670),(200,1800),(250,1932),(0,1932)],[(300,1932),(345,1860),(390,1932)],[(1660,1932),(1640,1850),(1845,1705),(1932,1780),(1932,1932)]]
ref=cv2.resize(cv2.imread('jadid/p09_t.jpg'),(2048,2048))
rm=rockmask(ref,[[(300,310),(520,165),(800,145),(1110,145),(1450,330),(1350,480),(800,585),(400,450)],[(480,1932),(730,1600),(1070,1455),(1500,1640),(1350,1932)]])
tm=rockmask(out,P)
L=cv2.cvtColor(out,cv2.COLOR_BGR2LAB).astype(np.float32); R=cv2.cvtColor(ref,cv2.COLOR_BGR2LAB).astype(np.float32)
a,b=L[tm>0],R[rm>0]
new=(L-a.mean(0))*(b.std(0)/a.std(0))+b.mean(0)
new=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
w=cv2.GaussianBlur(tm,(0,0),3).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p11.jpg',(out*(1-w)+new*w).astype(np.uint8),[1,97])
