# المربع ٣٢: توحيد العشب، وحذف وصلة طريق زايدة مو موجودة بالمخطط
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
RIVER=[(1850,0),(1835,60),(1760,150),(1700,230),(1640,340),(1545,420),(1505,520),(1505,650),(1450,780),(1390,840),(1300,900),(1250,980),(1245,1075),(1245,1230),(1250,1340),(1215,1430),(1150,1520),(1040,1620),(960,1700),(920,1800),(860,1932),(1150,1932),(1160,1800),(1190,1700),(1260,1620),(1360,1500),(1385,1400),(1360,1280),(1365,1150),(1370,1000),(1400,940),(1500,850),(1580,790),(1615,700),(1610,560),(1640,480),(1660,420),(1720,340),(1800,250),(1830,200),(1932,130),(1932,0)]
# المربع ٢٩: توحيد لون العشب (النص التحتاني طالع مزرق)
import cv2, numpy as np
a=cv2.imread('/mnt/user-data/attachments/6af2e8a0-5104-51f7-80e4-93403d288a2f/819d6854-image.jpg'); h,w=a.shape[:2]
im=cv2.resize(a[:h-5,:w-5],(2048,2048),interpolation=cv2.INTER_LANCZOS4)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB).astype(np.float32)
g=((hsv[...,0]>32)&(hsv[...,0]<88)&(hsv[...,2]>110)&(lab[...,1]<118)).astype(np.float32)
river=np.zeros(g.shape,np.uint8); cv2.fillPoly(river,[S(RIVER)],255)
g[river>0]=0
low=cv2.GaussianBlur(lab*g[...,None],(0,0),60)/(cv2.GaussianBlur(g,(0,0),60)[...,None]+1e-6)
tgt=np.median(lab[300:1000,500:1100][g[300:1000,500:1100]>0],axis=0)
g[river>0]=0
soft=cv2.GaussianBlur(g,(0,0),1.2)[...,None]
lab+= (tgt-low)*soft

im=cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
m=np.zeros((2048,2048),np.uint8)
cv2.polylines(m,[S([(150,425),(215,452),(290,492),(380,540),(465,590),(530,655),(562,720),(575,800),(585,870),(615,915),(645,940)])],False,255,int(125*K))
keep=np.zeros_like(m)
cv2.polylines(keep,[S([(0,510),(60,465),(110,415),(140,360),(200,290),(300,220)])],False,255,int(95*K))
cv2.polylines(keep,[S([(0,700),(90,718),(200,775),(300,870),(420,915),(540,935),(650,975),(760,1030),(900,1040),(1100,1110)])],False,255,int(82*K))
m[keep>0]=0
for l in open('jadid/p32_trees.txt'):
    x,y,h,t=l.split(); x,y,h=float(x)*K,float(y)*K,float(h)*K
    z=np.zeros_like(m); cv2.ellipse(z,(int(x+h*.42),int(y-h*.06)),(int(h*.66),int(h*.37)),8,0,360,255,-1)
    hz=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV); z[(hz[...,0]<28)|(hz[...,0]>95)]=0
    m|=z
m[river>0]=0
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
g=((hsv[...,0]>35)&(hsv[...,0]<95)&(hsv[...,2]>100)&(cv2.dilate(m,np.ones((21,21),np.uint8))==0)).astype(np.float32)
base=cv2.GaussianBlur(im*g[...,None],(0,0),45)/(cv2.GaussianBlur(g,(0,0),45)[...,None]+1e-6)
p=im[int(1070*K):int(1210*K),int(300*K):int(700*K)]
det=np.clip(p-cv2.GaussianBlur(p,(0,0),7),-12,12)
det=np.hstack([det,det[:,::-1]]); det=np.vstack([det,det[::-1]]); det=np.tile(det,(2048//det.shape[0]+1,2048//det.shape[1]+1,1))[:2048,:2048]
a=cv2.GaussianBlur(m,(0,0),6).astype(np.float32)/255
a[cv2.GaussianBlur(keep,(0,0),4)>128]=0; a[river>0]=0
o=im*(1-a[...,None])+np.clip(base+det,0,255)*a[...,None]
cv2.imwrite('jadid/p32_raw.jpg',np.clip(o,0,255).astype(np.uint8),[1,97])
