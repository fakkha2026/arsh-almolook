# يحدّث الحاجز NMB في dev/map.js داخل منطقة ساحة القلعة من الصخور المرسومة، ويفحص البوابات
import re,numpy as np,cv2,os
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/';M=np.load('/tmp/mosaic.npy');js=open(R+'dev/map.js',encoding='utf8').read()
D='0123456789abcdefghijklmnopqrstuvwxyz'
def b36(n):
  s=''
  while True:
    s=D[n%36]+s;n//=36
    if not n:return s
old=re.search(r"NMB='([^']*)'",js).group(1);a=np.zeros(250000,np.uint8);p=v=0
for x in old.split(','):
  n=int(x,36);a[p:p+n]=v;p+=n;v^=1
a=a.reshape(500,500);was=a.copy()
q=cv2.resize(M,(5000,5000),interpolation=cv2.INTER_AREA);h=cv2.cvtColor(q,cv2.COLOR_RGB2HSV)
rk=((h[...,1]<72)&(h[...,2]>60)).astype(np.uint8);rk=cv2.morphologyEx(rk,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));rk=cv2.morphologyEx(rk,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
f=cv2.resize(rk.astype(np.float32),(500,500),interpolation=cv2.INTER_AREA)>.45
n,l,st,_=cv2.connectedComponentsWithStats(f.astype(np.uint8),connectivity=8)
for k in range(1,n):
  if st[k,4]<12:f[l==k]=0
x0,y0,x1,y1=161,154,352,336;new=a.copy();new[y0:y1,x0:x1]=f[y0:y1,x0:x1]
a=new
n,l,st,_=cv2.connectedComponentsWithStats((1-a).astype(np.uint8),connectivity=4);print('مناطق المشي',[(int(s[4])) for s in st[1:] if s[4]>200])
b=a.copy()
for gx,gy in [(250,177),(250,323),(177,250),(323,250)]:cv2.rectangle(b,(gx-(9 if gy in(177,323) else 3),gy-(3 if gy in(177,323) else 9)),(gx+(9 if gy in(177,323) else 3),gy+(3 if gy in(177,323) else 9)),1,-1)
n,l,st,_=cv2.connectedComponentsWithStats((1-b).astype(np.uint8),connectivity=4);print('داخل الساحة والبوابات مسدودة:',st[l[250,250]],'منفصل عن برا:',l[250,250]!=l[250,50])
for nm,ln in [('فوق',a[174:182,235:266].max(0)),('تحت',a[319:328,235:266].max(0)),('يسار',a[235:266,170:185].max(1)),('يمين',a[235:266,315:331].max(1))]:print(nm,'عرض البوابة',int((ln==0).sum())*2)
fl=a.ravel();runs=[];v=0;p=0;ch=np.flatnonzero(np.diff(fl))+1
if fl[0]:runs.append(0)
for e in list(ch)+[250000]:runs.append(int(e-p));p=e
new=','.join(b36(int(r)) for r in runs)
open('/tmp/w/nmb.txt','w').write(new);cv2.imwrite('/tmp/w/mask.png',np.dstack([a*255,was*255,a*0])[140:350,140:360].repeat(4,0).repeat(4,1))
import sys
if '--write' in sys.argv:open(R+'dev/map.js','w',encoding='utf8').write(js.replace("NMB='"+old+"'","NMB='"+new+"'"))
