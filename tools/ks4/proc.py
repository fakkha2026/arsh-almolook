from PIL import Image;import numpy as np
from scipy import ndimage
R='/home/claude/arsh-almolook/'
# الأيقونات
a=np.asarray(Image.open('ic.png').convert('RGB')).astype(float);pk=np.minimum(a[...,0],a[...,2])-a[...,1]
lb,n=ndimage.label(pk<90);ob=ndimage.find_objects(lb)
bs=sorted([(o[0].start,o[0].stop,o[1].start,o[1].stop) for o in ob if (o[0].stop-o[0].start)>200],key=lambda b:b[2]);print('icons',len(bs))
for h,(y0,y1,x0,x1) in zip(['khawla','lagertha','khutulun','isabella'],bs):
  y0-=3;y1+=3;x0-=3;x1+=3;c=a[y0:y1,x0:x1].copy();p=pk[y0:y1,x0:x1]
  al=np.clip((110-p)/80,0,1);sp=np.clip(p-20,0,None)*(1-al);c[...,0]-=sp;c[...,2]-=sp
  Image.fromarray(np.dstack([np.clip(c,0,255),al*255]).astype('uint8'),'RGBA').resize((160,160),Image.LANCZOS).save(R+f'ui4_sk_{h}.webp',quality=90)
# شيتات الحركة
out={}
for h in ['khawla','lagertha','khutulun','isabella']:
  a=np.asarray(Image.open(h+'.png').convert('RGB')).astype(float)
  pk=np.minimum(a[...,0],a[...,2])-a[...,1]
  pkf={'khawla':80}.get(h,0)
  al=np.clip(1-(pk-pkf)/(255-pkf),0,1);al[pk>238]=0
  # شيل البقع الصغيرة المتفرقة
  lb0,n0=ndimage.label(al>.05);sz=ndimage.sum(np.ones_like(al),lb0,range(1,n0+1))
  small=np.isin(lb0,1+np.nonzero(sz<600)[0]);al[small]=0
  # فك الخلط مع الوردي
  bg=np.array([255,0,255.]);A=np.maximum(al,1e-3)[...,None]
  fg=np.clip((a-(1-al)[...,None]*bg)/A,0,255)
  al[al<.04]=0
  N=6;Wd=al.shape[1];cx=[(2*i+1)*Wd/(2*N) for i in range(N)]
  lb,n=ndimage.label(al>.35);cm=ndimage.center_of_mass(al,lb,range(1,n+1));sl=ndimage.find_objects(lb)
  vor=np.argmin(np.abs(np.arange(Wd)[None,:]-np.array(cx)[:,None]),0)
  L=np.full(al.shape,-1)
  for j,(cy_,cx_) in enumerate(cm):
    o=sl[j];m=lb[o]==j+1;x0,x1=o[1].start,o[1].stop
    span=sum(1 for c in cx if x0<c<x1)
    if span>=2: L[o][m]=vor[x0:x1][None,:].repeat(m.shape[0],0)[m]
    else: L[o][m]=int(np.argmin([abs(cx_-c) for c in cx]))
  _,(iy,ix)=ndimage.distance_transform_edt(L<0,return_indices=True)
  F=L[iy,ix];F[al<.02]=-1
  segs=[]
  for i in range(N):
    xs=np.nonzero((F==i).any(0))[0];segs.append([xs[0],xs[-1]+1])
  rows=np.nonzero((al>.08).sum(1)>3)[0];r0,r1=rows[0]-6,rows[-1]+6
  cw=max(b-a_ for a_,b in segs)+24;H=r1-r0
  sheet=np.zeros((H,cw*len(segs),4))
  for i,(s0,s1) in enumerate(segs):
    w=s1-s0;ox=i*cw+(cw-w)//2
    m=(F[r0:r1,s0:s1]==i);sheet[:,ox:ox+w,:3]=fg[r0:r1,s0:s1]*m[...,None];sheet[:,ox:ox+w,3]=al[r0:r1,s0:s1]*255*m
  im=Image.fromarray(sheet.astype('uint8'),'RGBA');k=200/H;im=im.resize((round(cw*k)*len(segs),200),Image.LANCZOS)
  im.save(R+f'ks_{h}.webp',quality=88);out[h]=(len(segs),round(cw*k),[(b-a_) for a_,b in segs],H)
  # المعاينة على خلفية غامقة
  pv=Image.new('RGBA',im.size,(50,55,70,255));pv.alpha_composite(im);pv.save(f'pv_{h}.png')
print(out)
