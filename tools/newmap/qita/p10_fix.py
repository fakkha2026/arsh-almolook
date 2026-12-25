# المربع ١٠: شيل مورد الحجر، وصل الطريق المقطوع، ولون الجبال بنفسجي مثل باقي المربعات
import cv2, numpy as np
K=2048/1932
im=cv2.resize(cv2.imread('jadid/p10_raw.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
def S(p): return (np.array(p)*K).astype(np.int32)
# الحجر
m=np.zeros((2048,2048),np.uint8); cv2.fillPoly(m,[S([(350,705),(440,668),(505,690),(535,745),(510,765),(430,765),(355,745)])],255)
a=cv2.GaussianBlur(cv2.dilate(m,np.ones((9,9),np.uint8)),(0,0),5).astype(np.float32)[...,None]/255
im=(im*(1-a)+np.roll(im,150,axis=0)*a).astype(np.uint8)
# الطريق: نسخ قطعة سليمة من نفس الطريق وتمديدها
def bez(pts,n=300):
    p=S(pts).astype(float); t=np.linspace(0,1,n)[:,None]
    return ((1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]).astype(np.int32)
path=bez([(940,1044),(1100,1032),(1350,1070),(1540,1110)])
r=np.zeros((2048,2048),np.uint8); cv2.polylines(r,[path],False,255,int(50*K),cv2.LINE_AA)
rng=np.random.default_rng(10)
nz=cv2.GaussianBlur(rng.standard_normal((2048,2048)).astype(np.float32),(0,0),4)*55
ra=np.clip(cv2.GaussianBlur(r.astype(np.float32)+nz*5*(r>0),(0,0),4)/255,0,1)
ra[m>0]=0
# لا نغطي الجسر
br=np.zeros_like(r); cv2.fillPoly(br,[S([(1500,1055),(1668,1085),(1668,1175),(1500,1145)])],1); ra[br>0]=0
y,x=int(1045*K),int(890*K); col=np.median(im[y-12:y+13,x-20:x+20].reshape(-1,3),0)
ln=np.zeros((2048,2048),np.float32)
for off,v in ((-12,-12),(3,9),(13,-9)): cv2.polylines(ln,[path+np.array([0,off])],False,v,4,cv2.LINE_AA)
tex=cv2.GaussianBlur(ln,(0,0),1.5)+nz*.4
edge=np.clip(1-np.abs(ra-.45)*3,0,1)[...,None]*.2; ra=ra[...,None]
out=im*(1-ra)+np.clip(col+tex[...,None],0,255)*ra
out=(out*(1-edge)+np.array([70,120,150])*edge).astype(np.uint8)
# لون الجبال من المربع ٩
def rockmask(x,polys):
    z=np.zeros((2048,2048),np.uint8)
    for p in polys: cv2.fillPoly(z,[S(p)],255)
    h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV)
    green=(h[:,:,0]>27)&(h[:,:,0]<85)&(h[:,:,1]>70)
    water=(h[:,:,0]>=88)&(h[:,:,0]<110)&(h[:,:,1]>90)
    z[green|water]=0
    return cv2.morphologyEx(z,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
P=[[(430,420),(600,300),(800,160),(920,240),(1030,165),(1150,240),(1250,160),(1370,240),(1475,180),(1650,290),(1590,360),(1530,480),(1500,560),(1430,540),(1180,580),(1000,520),(880,560),(640,480)],
   [(1610,560),(1660,420),(1740,350),(1855,285),(1932,340),(1932,690),(1880,640),(1850,560),(1760,580),(1680,610)],
   [(400,1670),(640,1545),(850,1455),(1000,1600),(1085,1660),(1160,1580),(1300,1700),(1420,1760),(1520,1665),(1700,1860),(1800,1850),(1860,1932),(520,1932),(560,1800)]]
ref=cv2.resize(cv2.imread('jadid/p09_t.jpg'),(2048,2048))
rm=rockmask(ref,[[(300,310),(520,165),(800,145),(1110,145),(1450,330),(1350,480),(800,585),(400,450)],[(480,1932),(730,1600),(1070,1455),(1500,1640),(1350,1932)]])
tm=rockmask(out,P)
L=cv2.cvtColor(out,cv2.COLOR_BGR2LAB).astype(np.float32); R=cv2.cvtColor(ref,cv2.COLOR_BGR2LAB).astype(np.float32)
a_,b_=L[tm>0],R[rm>0]
new=(L-a_.mean(0))*(b_.std(0)/a_.std(0))+b_.mean(0)
new=cv2.cvtColor(np.clip(new,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
w=cv2.GaussianBlur(tm,(0,0),3).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p10.jpg',(out*(1-w)+new*w).astype(np.uint8),[1,97])
