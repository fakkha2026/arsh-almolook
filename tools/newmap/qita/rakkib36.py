# يركب خريطة المربعات الـ36 بنسخة التطوير: gmpr_1..36 + gm_3c + gm_rock + أقنعة المشي والبناء (NMB/NMX)
# قبله: python3 damj36.py (يكتب /tmp/map36_full.png)
import cv2,numpy as np,os,re
from PIL import Image
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
F=cv2.imread('/tmp/map36_full.png')
rgb=lambda a:Image.fromarray(a[...,::-1].copy())
M=cv2.resize(F,(9216,9216),interpolation=cv2.INTER_AREA)
for n in range(1,37):
    i,j=(n-1)%6,(n-1)//6
    rgb(M[j*1536:(j+1)*1536,i*1536:(i+1)*1536]).save(R+f'gmpr_{n}.webp',quality=84,method=6)
for nm,sz,q in (('gm_3c',2048,88),('gm_3cs',820,82)):
    rgb(cv2.resize(F,(sz,sz),interpolation=cv2.INTER_AREA)).save(R+nm+'.webp',quality=q)
q=cv2.resize(F,(5000,5000),interpolation=cv2.INTER_AREA);h,s,v=cv2.split(cv2.cvtColor(q,cv2.COLOR_BGR2HSV))
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
def big(m,a):
    k,l,st,_=cv2.connectedComponentsWithStats(m);keep=st[:,4]>=a;keep[0]=False;return keep[l].astype(np.uint8)
grass=(h>25)&(h<96)&(s>60)
rk=((((s<72)&~grass)|((h>106)&(h<176)&(s>25)))&(v>55)).astype(np.uint8)
rk=big(cv2.morphologyEx(cv2.morphologyEx(rk,cv2.MORPH_OPEN,E(13)),cv2.MORPH_CLOSE,E(21)),2200)
wt=((h>=88)&(h<=112)&(s>85)).astype(np.uint8)
wt=big(cv2.morphologyEx(cv2.morphologyEx(wt,cv2.MORPH_OPEN,E(5)),cv2.MORPH_CLOSE,E(13)),1500)
tr=((v<105)&(s>80)&(h>31)&(h<100)).astype(np.uint8)
tr=big(cv2.morphologyEx(cv2.morphologyEx(tr,cv2.MORPH_CLOSE,E(7)),cv2.MORPH_OPEN,E(9)),150)
g=lambda m,t:(cv2.resize(m.astype(np.float32),(500,500),interpolation=cv2.INTER_AREA)>t).astype(np.uint8)
ROCK=g(rk,.4);WATER=g(wt,.3)
B=ROCK|WATER
# الجسور (بإحداثيات معاينة 1600): تنفتح للمشي
BR=[(488,206),(600,195),(1015,174),(1112,208),(781,414),(560,452),(1033,447),(155,486),(1445,495),(408,585),(1182,572),(287,812),(1313,806),(737,762),(735,853),(860,855),(413,1058),(1192,1048),(148,1138),(1448,1150),(567,1197),(1040,1193),(808,1242),(480,1463),(1112,1461)]
for x,y in BR: cv2.circle(B,(round(x*500/1600),round(y*500/1600)),7,0,-1)
# الشجر الأصفر (خريفي) + الجسور: ممنوع البناء عليها
yl=((h>=14)&(h<=30)&(s>175)&(v>80)).astype(np.uint8)
yl=big(cv2.morphologyEx(cv2.morphologyEx(yl,cv2.MORPH_CLOSE,E(7)),cv2.MORPH_OPEN,E(7)),120)
X=ROCK|WATER|g(cv2.dilate(tr|yl,E(5)),.15)
for x,y in BR: cv2.circle(X,(round(x*500/1600),round(y*500/1600)),9,1,-1)
def enc(a):
    D='0123456789abcdefghijklmnopqrstuvwxyz'
    def b(n):
        t=''
        while True:
            t=D[n%36]+t;n//=36
            if not n:return t
    f=a.ravel();c=[0]+list(np.flatnonzero(np.diff(f))+1)+[250000];r=[c[i+1]-c[i] for i in range(len(c)-1)]
    return ','.join(b(int(x)) for x in (([0] if f[0] else [])+r))
p=R+'dev/map.js';js=open(p,encoding='utf8').read()
for nm,a in (('NMB',B),('NMX',X)):
    js,k=re.subn(nm+r"='[^']*'",nm+"='"+enc(a)+"'",js,count=1);assert k==1
open(p,'w',encoding='utf8').write(js)
rr=cv2.GaussianBlur(cv2.resize(cv2.dilate(rk,E(9))*255,(2000,2000),interpolation=cv2.INTER_AREA),(0,0),1.1)
Image.fromarray(np.dstack([np.zeros((2000,2000,3),np.uint8),rr])).save(R+'gm_rock.webp',quality=60,alpha_quality=70,method=6)
n,l,st,_=cv2.connectedComponentsWithStats((1-B).astype(np.uint8),connectivity=4)
print('صخر',ROCK.mean().round(3),'ماء',WATER.mean().round(3),'ممنوع البناء',X.mean().round(3),'مناطق المشي',sorted(st[1:,4].tolist(),reverse=True)[:8])
z=cv2.resize(F,(1500,1500),interpolation=cv2.INTER_AREA).astype(float);m=cv2.resize(B,(1500,1500),interpolation=cv2.INTER_NEAREST)[...,None]
col=(l*53%255).astype(np.uint8);col=cv2.resize(cv2.applyColorMap(col,cv2.COLORMAP_HSV),(1500,1500),interpolation=cv2.INTER_NEAREST)
cv2.imwrite('/tmp/mask.jpg',np.where(m>0,z*.4+np.array([0,0,255])*.6,z).astype(np.uint8))
cv2.imwrite('/tmp/regions.jpg',np.where(m>0,0,z*.6+col*.4).astype(np.uint8))
