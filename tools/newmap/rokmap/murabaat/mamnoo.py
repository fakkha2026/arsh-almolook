# قناع البناء NMX: الصخر (الحاجز NMB) + كل الشجر والشجيرات، ٥٠٠×٥٠٠. يكتبه في dev/map.js
import re,sys,os,numpy as np,cv2
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/';M=np.load('/tmp/mosaic.npy');p=R+'dev/map.js';js=open(p,encoding='utf8').read()
def dec(s):
  a=np.zeros(250000,np.uint8);i=v=0
  for x in s.split(','):
    n=int(x,36);a[i:i+n]=v;i+=n;v^=1
  return a.reshape(500,500)
def enc(a):
  D='0123456789abcdefghijklmnopqrstuvwxyz'
  def b(n):
    s=''
    while True:
      s=D[n%36]+s;n//=36
      if not n:return s
  f=a.ravel();c=[0]+list(np.flatnonzero(np.diff(f))+1)+[250000];r=[c[i+1]-c[i] for i in range(len(c)-1)];return ','.join(b(int(x)) for x in (([0] if f[0] else [])+r))
nb=dec(re.search(r"NMB='([^']*)'",js).group(1));q=cv2.resize(M,(5000,5000),interpolation=cv2.INTER_AREA);h=cv2.cvtColor(q,cv2.COLOR_RGB2HSV)
rk=((h[...,1]<76)&(h[...,2]>55)).astype(np.uint8);rk=cv2.morphologyEx(cv2.morphologyEx(rk,2,np.ones((5,5),np.uint8)),3,np.ones((15,15),np.uint8))
tr=((h[...,2]<98)&(h[...,1]>70)&(h[...,0]>31)).astype(np.uint8);tr=cv2.morphologyEx(cv2.morphologyEx(tr,3,np.ones((7,7),np.uint8)),2,np.ones((9,9),np.uint8))
def big(m,n):
  k,l,st,_=cv2.connectedComponentsWithStats(m);o=np.zeros_like(m)
  for i in range(1,k):
    if st[i,4]>=n:o[l==i]=1
  return o
f=lambda m,t:(cv2.resize(m.astype(np.float32),(500,500),interpolation=cv2.INTER_AREA)>t).astype(np.uint8)
T=f(cv2.dilate(big(tr,130),np.ones((5,5),np.uint8)),.12);K=f(big(rk,260),.25);X=((nb|T|K)>0).astype(np.uint8);X=cv2.morphologyEx(cv2.copyMakeBorder(X,4,4,4,4,cv2.BORDER_CONSTANT,value=1),cv2.MORPH_CLOSE,np.ones((4,4),np.uint8))[4:-4,4:-4]
print('صخر',round(nb.mean()*100,1),'مع الشجر والصخور الصغيرة',round(X.mean()*100,1));s=enc(X);print('حجم',len(s))
js=re.sub(r"NMX='[^']*'","NMX='"+s+"'",js) if "NMX='" in js else js.replace(",nmDec=r=>",",NMX='"+s+"',nmDec=r=>",1);assert "NMX='" in js;open(p,'w',encoding='utf8').write(js)
z=cv2.resize(M[:int(330*9.906),:int(330*9.906),::-1],(1320,1320),interpolation=cv2.INTER_AREA);m=cv2.resize(X[:165,:165],(1320,1320),interpolation=cv2.INTER_NEAREST)[...,None];cv2.imwrite('/tmp/w/z.jpg',(z*(1-.45*m)+np.array([40,40,255])*.45*m).astype(np.uint8))
