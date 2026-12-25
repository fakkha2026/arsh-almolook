# حدود ساحة قلعة الظلام: لين صخور الحلقة الداخلية (والفتحات مقفولة بخط مستقيم) → PZP في dev/map.js
import cv2,numpy as np,re,os
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/'
N=4000;q=cv2.resize(cv2.imread('/tmp/map36_full.png'),(N,N),interpolation=cv2.INTER_AREA);h,s,v=cv2.split(cv2.cvtColor(q,cv2.COLOR_BGR2HSV))
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
grass=(h>25)&(h<96)&(s>60)
rk=((((s<72)&~grass)|((h>106)&(h<176)&(s>25)))&(v>55)).astype(np.uint8)
rk=cv2.morphologyEx(cv2.morphologyEx(rk,cv2.MORPH_OPEN,E(11)),cv2.MORPH_CLOSE,E(17))
n,l,st,_=cv2.connectedComponentsWithStats(rk);keep=st[:,4]>=12000;keep[0]=False;rk=keep[l].astype(np.uint8)
P=lambda x,y:(x*N//1600,y*N//1600)          # إحداثيات معاينة 1600
g=rk.copy()
for a,b in [((700,540),(860,540)),((1105,735),(1105,890)),((735,1080),(870,1080)),((500,735),(495,885))]:cv2.line(g,P(*a),P(*b),1,9)
n,l=cv2.connectedComponents((1-g).astype(np.uint8),connectivity=4);f=(l==l[P(800,950)[::-1]]).astype(np.uint8)
f=cv2.morphologyEx(cv2.morphologyEx(f,cv2.MORPH_CLOSE,E(31)),cv2.MORPH_OPEN,E(41))
f[rk>0]=0
c=max(cv2.findContours(f,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea)
c=cv2.approxPolyDP(c,7,True)[:,0];p=np.round(c*1000/N,1)
print('نقاط',len(p),p.min(0),p.max(0),'المساحة %',round(cv2.contourArea(p.astype(np.float32))/1e4,1))
js=open(R+'dev/map.js',encoding='utf8').read()
js,k=re.subn(r'PZP=\[[^\]]*\]','PZP=['+','.join(f'{a:g},{b:g}' for a,b in p)+']',js,count=1);assert k==1
open(R+'dev/map.js','w',encoding='utf8').write(js)
z=q.copy();cv2.polylines(z,[c],True,(0,0,255),12);cv2.imwrite('/tmp/pz.jpg',cv2.resize(z[P(0,300)[1]:P(0,1320)[1],P(290,0)[0]:P(1310,0)[0]],(1000,1000)))
