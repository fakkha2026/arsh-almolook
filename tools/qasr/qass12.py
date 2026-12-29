# ٣٠ ديسمبر: المرحلتين ١ و٢ البنفسجية -> ../../th_p1|2.webp والليل. الصور بنفس إطار lil_jimini.py (١٥٣٦) فالقديمة تنطبق عليها
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import distance_transform_edt as EDT,label,gaussian_filter as G,binary_dilation as DL
def frame(n,ar_h,s):
    p=Image.open('../../'+n).convert('RGBA').resize((1240,ar_h),Image.LANCZOS);o=Image.new('RGBA',(1536,1536));o.paste(p,(148,1536-ar_h-160));return o.resize((s,s),Image.LANCZOS)
AR={}
for st in (1,2):
    a=np.asarray(Image.open(f'jimini{st}.jpg').convert('RGB')).astype(float);S0=a.shape[0];B=np.median(a[:20].reshape(-1,3),0)
    d=np.sqrt(((a-B)**2).sum(2));pk=np.minimum(a[...,0],a[...,2])-a[...,1]
    bg=(d<90)|((pk>105)&(a[...,0]>165)&(a[...,2]>165));lb,_=label(bg);c=np.bincount(lb.ravel());bg=(c>40)[lb]&bg
    sol=EDT(~bg)>5;ix=EDT(~sol,return_distances=False,return_indices=True);F=a[ix[0],ix[1]];v=F-B
    al=((a-B)*v).sum(2)/np.maximum((v*v).sum(2),1);al=np.where(sol,1,np.where(bg,0,np.clip((al-.12)/.8,0,1)));C=np.where((al<.985)[...,None],F,a)
    q=lambda z:z*2048/S0
    if st==1: # حواف القاعدة مستقيمة بدل المشرشرة
        m=Image.new('L',(S0*2,S0*2),0);P=[(193,1236),(193,1262),(958,1719),(1735,1262),(1735,1236),(1735,300),(193,300)];ImageDraw.Draw(m).polygon([(x*S0/966,y*S0/966) for x,y in P],fill=255)
        al=al*np.asarray(m.resize((S0,S0),Image.LANCZOS)).astype(float)/255
        ed=(EDT(al>.5)<16)&(C[...,1]>C[...,0]-4)&(C[...,2]<C[...,1]);C[...,1]=np.where(ed,C[...,0]*.96,C[...,1]);C[...,2]=np.where(ed,np.maximum(C[...,2],C[...,0]*.82),C[...,2])
    pc=np.minimum(C[...,0],C[...,2])-C[...,1];bad=(al>0)&(EDT(al>.5)<14)&(pc>16)&~(C[...,2]>C[...,0]*1.05)
    ix=EDT(bad|(al<.98),return_distances=False,return_indices=True);C=np.where(bad[...,None],C[ix[0],ix[1]],C)
    pc=np.minimum(C[...,0],C[...,2])-C[...,1];hot=(pc>45)&(C[...,0]>120)&(C[...,2]>110)&(C[...,0]>C[...,2]*.93);yy=np.arange(S0)[:,None];hot&=(yy>S0*.49)&(yy<S0*.63);hot=DL(hot,iterations=2)
    ix=EDT(hot|(al<.98),return_distances=False,return_indices=True);C=np.where(hot[...,None],C[ix[0],ix[1]],C)
    lb,_=label(al>.3);c=np.bincount(lb.ravel());c[0]=0;al=np.where((lb==c.argmax())|(al<=.3),al,0);al=al*(EDT(lb!=c.argmax())>=0)
    h={1:1146,2:1060}[st];D=np.asarray(frame({1:'th_u1c.webp',2:'th_u2.webp'}[st],h,S0)).astype(float);N=np.asarray(frame(f'n_th_u{st}.webp',h,S0)).astype(float)
    # الليل
    pur=(C[...,2]>C[...,1]+25)&(C[...,0]>C[...,1]+15);k=S0/1430
    fl=(D[...,0]-D[...,1]>52)&(D[...,0]-D[...,2]>45)&~DL(pur,iterations=3)&(np.abs(D[...,:3]-C).sum(2)>70)&(al>.8)
    lb,_=label(DL(fl,iterations=2));cc=np.bincount(lb.ravel());cc[0]=0;fl=DL((cc>400)[lb],iterations=11)
    w=np.minimum(D[...,3],N[...,3])/255*~fl;S={1:7,2:3.5}[st];f=lambda z:np.stack([G(z[...,i]*w,S) for i in range(3)],-1)
    r=(f(N)+1)/(f(D)+1);W=G(w,S);ok=W>.7;r=np.where(ok[...,None],r,0);wb=ok.astype(float)
    fill=np.stack([G(r[...,i],30) for i in range(3)],-1)/np.maximum(G(wb,30),1e-3)[...,None];m=G(wb,4)[...,None];r=np.where(ok[...,None],r*m+fill*(1-m),fill).clip(.15,1.7)
    far=G(wb,30)<.01;r[far]=[.42,.45,.6]
    ys,xs=np.where(al>.3);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    for pre,col in (('',C),('n_',C*r)):
        im=Image.fromarray(np.dstack([col,al*255]).clip(0,255).astype('uint8')[y0:y1,x0:x1]);im=im.resize((1200,round(im.height*1200/im.width)),Image.LANCZOS);im.save(f'../../{pre}th_p{st}.webp',quality=90,method=6)
    print(st,S0,B,im.size,(x0,x1,y0,y1))
