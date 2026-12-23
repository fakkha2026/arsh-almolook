# قناع صخور الجبال للخريطة كلها (gm_rock.webp، شفافيته = صخر): أرض التحالفات تنقص منه عشان ما تغطي الجبال
import numpy as np,cv2,os
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/';M=np.load('/tmp/mosaic.npy',mmap_mode='r');N=6000
q=cv2.resize(np.ascontiguousarray(M),(N,N),interpolation=cv2.INTER_AREA);h=cv2.cvtColor(q,cv2.COLOR_RGB2HSV);E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
rk=((h[...,1]<78)&(h[...,2]>60)).astype(np.uint8);rk=cv2.morphologyEx(cv2.morphologyEx(rk,2,E(5)),3,E(21))
n,l,s,_=cv2.connectedComponentsWithStats(rk);k=(s[:,4]>=2500).astype(np.uint8);k[0]=0;rk=k[l]
# الشجر اللاصق بالجبل يدخل معه
v=cv2.cvtColor(q,cv2.COLOR_RGB2GRAY);tr=((h[...,0]>30)&(h[...,0]<95)&(cv2.blur(v,(5,5))<80)).astype(np.uint8);tr=cv2.morphologyEx(cv2.morphologyEx(tr,2,E(5)),3,E(9))
n,l,s,_=cv2.connectedComponentsWithStats(tr);t=np.zeros(n,np.uint8);t[np.unique(l[cv2.dilate(rk,E(9))>0])]=1;t[0]=0;t[s[:,4]>9000]=0
g=cv2.morphologyEx(rk|t[l],3,E(25));hole=1-g;n,l,s,_=cv2.connectedComponentsWithStats(hole,connectivity=4);f=(s[:,4]<3600).astype(np.uint8);f[0]=0;g|=f[l]
g=cv2.dilate(cv2.morphologyEx(g,2,E(15)),E(5));a=cv2.GaussianBlur(cv2.resize(g*255,(2000,2000),interpolation=cv2.INTER_AREA),(0,0),1.1)
Image.fromarray(np.dstack([np.zeros((2000,2000,3),np.uint8),a])).save(R+'gm_rock.webp',quality=60,alpha_quality=70,method=6);print('نسبة',(a>128).mean(),os.path.getsize(R+'gm_rock.webp'))
z=q.copy();c,_=cv2.findContours((cv2.resize(a,(N,N))>128).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_SIMPLE);cv2.drawContours(z,c,-1,(40,90,255),7)
C=lambda x,y,w=200:cv2.resize(z[y*6:(y+w)*6,x*6:(x+w)*6,::-1],(900,900),interpolation=cv2.INTER_AREA);cv2.imwrite('/tmp/w/rkv.jpg',np.hstack([C(30,0,140),C(200,20,140)]))
