# تنظيف أشكال القلعة الأساسية على وردي فاقع. الاستخدام: tanzif_asas2.py <الصورة> <الاسم>
import cv2,numpy as np,sys,os
from scipy import ndimage as nd
im=cv2.imread(sys.argv[1]);n=sys.argv[2]
if max(im.shape)>2048:im=cv2.resize(im,(2048,2048),interpolation=cv2.INTER_AREA)
cv2.imwrite(f'tools/qilaa/{n}.png',im);f=im.astype(np.float32);S=im.shape[0]/1024
bg=np.median(f[:40].reshape(-1,3),0);B,G,R=[f[...,i] for i in range(3)]
# كمية الوردي: 1 = خلفية، 0 = قلعة
m=np.clip(np.minimum((R-G)/(bg[2]-bg[1]),(R-G-(R-B)*.0)/(bg[2]-bg[1])),0,1);hue=(B-G)/np.maximum(R-G,1);h0=(bg[0]-bg[1])/(bg[2]-bg[1])
keep=(m>.62)&(abs(hue-h0)<.22)
lb,k=nd.label(keep);z=np.bincount(lb.ravel());ok=z>12*S*S;ok[0]=False;keep=ok[lb]
near=nd.binary_dilation(keep,iterations=int(3*S))&~keep
a=np.ones(m.shape,np.float32);a[keep]=0;a[near]=np.clip(1-(m[near]-.10)/.6,0,1)
core=~nd.binary_dilation(keep,iterations=int(3*S)+1);ix=nd.distance_transform_edt(~core,return_distances=False,return_indices=True)
c=f.copy();c[near]=f[ix[0][near],ix[1][near]]*.75+np.clip((f[near]-bg*(1-a[near][:,None]))/np.maximum(a[near][:,None],.25),0,255)*.25
lb,k=nd.label(a>.3);z=np.bincount(lb.ravel());ok=z>300*S*S;ok[0]=False;a[~nd.binary_dilation(ok[lb],iterations=2)]=0
ys,xs=np.where(a>.3);sl=np.s_[ys.min():ys.max()+1,xs.min():xs.max()+1];a=a[sl];c=c[sl]
o=np.dstack([c*a[...,None],a*255]);h,w=a.shape;t=820/max(h,w);o=cv2.resize(o,None,fx=t,fy=t,interpolation=cv2.INTER_AREA)
o[...,:3]=np.where(o[...,3:]>0,o[...,:3]*255/np.maximum(o[...,3:],1),0);o=o.clip(0,255).astype(np.uint8)
x=o.astype(int);w3=(x[...,2]-x[...,1]>35)&(x[...,0]-x[...,1]>12)&(x[...,2]>x[...,0]+10);w3=nd.binary_dilation(w3)&(x[...,2]>x[...,1])&(x[...,0]>x[...,1]-6)&(x[...,2]>x[...,0]+4)
if not n.startswith('asas'):w3&=nd.binary_dilation(x[...,3]<40,iterations=14 if n=='qmalik' else 5)  # الوردي اللي من التصميم نفسه يبقى
for i,q in((0,.95),(2,1.12)):o[...,i]=np.where(w3,np.minimum(x[...,i],x[...,1]*q+4),o[...,i])
if n=='qmalik':  # فتحة ورا الشنب كانت وردي
  v=np.zeros(w3.shape,bool);v[150:232,444:482]=True;v&=(x[...,2]-x[...,1]>45)&(x[...,0]-x[...,1]>10);o[...,3][nd.binary_dilation(v)]=0
os.makedirs('/tmp/q',exist_ok=True);cv2.imwrite(f'/tmp/q/{n}.png',o)
r=cv2.resize(cv2.merge([cv2.multiply(o[...,i],o[...,3],scale=1/255) for i in range(3)]+[o[...,3]]),None,fx=640/820,fy=640/820,interpolation=cv2.INTER_AREA).astype(np.float32)
r[...,:3]=np.where(r[...,3:]>0,r[...,:3]*255/np.maximum(r[...,3:],1),0);cv2.imwrite(f'qs_{n}.webp',r.clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
x=o.astype(int);print(n,o.shape,'وردي باقي',int(((x[...,2]-x[...,1]>70)&(x[...,0]-x[...,1]>30)&(x[...,2]>x[...,0]+15)&(x[...,3]>60)).sum()))
