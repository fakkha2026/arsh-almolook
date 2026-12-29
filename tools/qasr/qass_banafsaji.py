# ٢٩ ديسمبر ١١:١٨ م: القلعة الأصلية بأسقف بنفسجية (مستوى ٢٠+) -> ../../th_p3.webp وn_th_p3.webp
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as EDT,label,gaussian_filter as G
a=np.asarray(Image.open('jimini3_banafsaji.jpg').convert('RGB')).astype(float);B=np.median(a[:20].reshape(-1,3),0);print(a.shape,B)
d=np.sqrt(((a-B)**2).sum(2));pk=np.minimum(a[...,0],a[...,2])-a[...,1]
bg=(d<90)|((pk>105)&(a[...,0]>165)&(a[...,2]>165));lb,k=label(bg);c=np.bincount(lb.ravel());bg=(c>40)[lb]&bg
sol=EDT(~bg)>5;ix=EDT(~sol,return_distances=False,return_indices=True);F=a[ix[0],ix[1]];v=F-B
al=((a-B)*v).sum(2)/np.maximum((v*v).sum(2),1);al=np.where(sol,1,np.where(bg,0,np.clip((al-.12)/.8,0,1)));C=np.where((al<.985)[...,None],F,a)
# بقايا وردي على الحواف
pc=np.minimum(C[...,0],C[...,2])-C[...,1];pur=C[...,2]>C[...,0]*1.05
bad=(al>0)&(EDT(al>.5)<14)&(pc>16)&~pur;ix=EDT(bad|(al<.98),return_distances=False,return_indices=True);C=np.where(bad[...,None],C[ix[0],ix[1]],C)
hot=(np.minimum(C[...,0],C[...,2])-C[...,1]>45)&(C[...,0]>120)&(C[...,2]>110)&(C[...,0]>C[...,2]*.93);yy=np.arange(a.shape[0])[:,None];hot&=(yy>1040)&(yy<1330)
from scipy.ndimage import binary_dilation as DL
hot=DL(hot,iterations=2);ix=EDT(hot|(al<.98),return_distances=False,return_indices=True);C=np.where(hot[...,None],C[ix[0],ix[1]],C)
lb,k=label(al>.3);c=np.bincount(lb.ravel());c[0]=0;al=al*(EDT(lb!=c.argmax())<4) if False else np.where((lb==c.argmax())|(al<=.3),al,0)
ys,xs=np.where(al>.3);im=np.dstack([C,al*255]).clip(0,255).astype('uint8')[ys.min():ys.max()+1,xs.min():xs.max()+1];print(im.shape,772/900)
p=Image.fromarray(im);p=p.resize((1200,round(p.height*1200/p.width)),Image.LANCZOS);p.save('../../th_p3.webp',quality=90,method=6);print(p.size)
o=lambda n:np.asarray(Image.open('../../'+n).convert('RGBA').resize(p.size,Image.LANCZOS)).astype(float)
D,N=o('th_u3.webp'),o('n_th_u3.webp');w=np.minimum(D[...,3],N[...,3])/255;S=2.5
P=np.asarray(p).astype(float);pur=(P[...,2]>P[...,1]+25)&(P[...,0]>P[...,1]+15)
fl=(D[...,0]-D[...,1]>52)&(D[...,0]-D[...,2]>45)&~DL(pur,iterations=5)&(np.abs(D[...,:3]-P[...,:3]).sum(2)>70)&(P[...,3]>200)
lb,_=label(DL(fl,iterations=2));cc=np.bincount(lb.ravel());cc[0]=0;fl=DL((cc>500)[lb],iterations=9)
from PIL import ImageDraw
mm=Image.new('L',p.size,0);ImageDraw.Draw(mm).polygon([(416,600),(470,602),(474,650),(568,735),(560,764),(500,738),(468,752),(416,740)],fill=255);fl|=np.asarray(mm)>0  # راية اليسار
Image.fromarray((fl*255).astype('uint8')).save('/tmp/fl.png');w=w*~fl
f=lambda z:np.stack([G(z[...,i]*w,S) for i in range(3)],-1)
r=(f(N)+1)/(f(D)+1);W=G(w,S);ok=W>.6;r=np.where(ok[...,None],r,0);wb=ok.astype(float)
fill=np.stack([G(r[...,i],22) for i in range(3)],-1)/np.maximum(G(wb,22),1e-3)[...,None];m=G(wb,3)[...,None];r=np.where(ok[...,None],r*m+fill*(1-m),fill).clip(.15,1.7)
q=np.asarray(p).astype(float);q[...,:3]*=r;Image.fromarray(q.clip(0,255).astype('uint8')).save('../../n_th_p3.webp',quality=90,method=6)
