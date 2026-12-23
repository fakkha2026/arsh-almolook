# حدود المنطقة الحمراء: أرض الساحة كلها لين صخور الجبال (من /tmp/mosaic.npy)، والبوابات مقفولة بخط مستقيم. يكتبها في PZP داخل dev/map.js
import re,sys,numpy as np,cv2,os
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/';M=np.load('/tmp/mosaic.npy');s=M.shape[0]/1000;k=6;x0=y0=330;w=340
q=cv2.resize(M[int(y0*s):int((y0+w)*s),int(x0*s):int((x0+w)*s)],(w*k,w*k),interpolation=cv2.INTER_AREA);h=cv2.cvtColor(q,cv2.COLOR_RGB2HSV)
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
rk=((h[...,1]<78)&(h[...,2]>60)).astype(np.uint8);rk=cv2.morphologyEx(rk,cv2.MORPH_OPEN,E(5));rk=cv2.morphologyEx(rk,cv2.MORPH_CLOSE,E(19))
n,l,st,_=cv2.connectedComponentsWithStats(rk)
for i in range(1,n):
  if st[i,4]<2500:rk[l==i]=0
P=lambda v:int((v-x0)*k)
for a,b in [((470,356),(530,356)),((470,644),(530,644)),((354,470),(354,530)),((646,470),(646,530))]:cv2.line(rk,(P(a[0]),P(a[1])),(P(b[0]),P(b[1])),1,5)
n,l,st,_=cv2.connectedComponentsWithStats((1-rk).astype(np.uint8),connectivity=4);g=(l==l[P(560),P(500)]).astype(np.uint8)
g=cv2.morphologyEx(cv2.morphologyEx(g,cv2.MORPH_CLOSE,E(15)),cv2.MORPH_OPEN,E(21))
c=max(cv2.findContours(g,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea);c=cv2.approxPolyDP(c,2.6,True)[:,0]
v=np.round(c/k+x0,1);print('نقاط',len(v),'المدى',v.min(0),v.max(0),'المساحة',cv2.contourArea(v.astype(np.float32)))
t='['+','.join(f'{a:g},{b:g}' for a,b in v)+']';p=R+'dev/map.js';j=open(p,encoding='utf8').read()
if 'PZP=[' in j:j=re.sub(r'PZP=\[[^\]]*\]',lambda m:'PZP='+t,j);open(p,'w',encoding='utf8').write(j)
open('/tmp/w/pzp.txt','w').write(t)
