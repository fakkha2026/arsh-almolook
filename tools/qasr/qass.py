# يقص قلعة المدينة من خلفيتها الوردية: python3 qass.py <الصورة> <الرقم ١-٣> -> ../../th_c<الرقم>.webp + الليل
import sys,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as EDT,label,binary_erosion as ER,gaussian_filter as G
src,n=sys.argv[1:3];a=np.asarray(Image.open(src).convert('RGB')).astype(float);H,W=a.shape[:2]
B=np.median(np.concatenate([a[:20].reshape(-1,3),a[-20:].reshape(-1,3)]),0);d=np.sqrt(((a-B)**2).sum(2));print(a.shape,B)
bg=(d<48)|((a[...,0]>180)&(a[...,2]>165)&(a[...,1]<125));lb,k=label(bg);c=np.bincount(lb.ravel());bg=(c>12)[lb]&bg
near=EDT(~bg)<=6;sol=~bg&~near
ix=EDT(~sol,return_distances=False,return_indices=True);F=a[ix[0],ix[1]]
v=F-B;al=((a-B)*v).sum(2)/np.maximum((v*v).sum(2),1);al=np.where(sol,1,np.where(bg,0,np.clip((al-.06)/.88,0,1)))
C=np.where((al<.985)[...,None],F,a)
# انعكاس وردي على الحواف
bad=(al>0)&(EDT(al>.5)<12)&(np.minimum(C[...,0],C[...,2])-C[...,1]>14)&(C[...,0]>C[...,2]*.92);ix=EDT(bad|(al<.98),return_distances=False,return_indices=True);C=np.where(bad[...,None],C[ix[0],ix[1]],C)
ed=(EDT(al>.5)<9)&(al>0);pk=np.minimum(C[...,0],C[...,2])-C[...,1];stone=C[...,0]>C[...,2]+4
C[...,2]=np.where(ed&stone&(C[...,2]>C[...,1]),C[...,1],C[...,2])
lb,k=label(al>.3);c=np.bincount(lb.ravel());c[0]=0;al=np.where(lb==c.argmax(),al,np.where(al>.3,0,al*(EDT(lb!=c.argmax())<4)))
im=np.dstack([C,al*255]).clip(0,255).astype('uint8');ys,xs=np.where(al>.05);im=im[ys.min():ys.max()+1,xs.min():xs.max()+1];print(im.shape)
Image.fromarray(im).save(f'qasr{n}.png')
# نسخة اللعبة: عرض ١٢٠٠، وفراغ تحت PAD عشان يتوسط المصطبة
PAD=float(sys.argv[3]) if len(sys.argv)>3 else .077
g=Image.fromarray(im);h=round(g.height*1200/g.width);g=g.resize((1200,h),Image.LANCZOS);o=Image.new('RGBA',(1200,h+round(1200*PAD)));o.paste(g,(0,0));o.save(f'../../th_c{n}.webp',quality=90,method=6);print('ar',o.height,'/1200')
q=np.asarray(o).astype(float);r_,g_,b_=q[...,0],q[...,1],q[...,2]
win=((r_>215)&(g_>140)&(b_<120)&(r_-b_>130)&(q[...,3]>200)).astype(float)
# الشبابيك والفوانيس المضيئة بس (الذهب أغمق)
PT={'3':[(440,578),(533,660),(734,582),(818,747),(318,806),(431,868),(990,922),(772,1018)]}.get(n,[]);yy,xx=np.mgrid[:win.shape[0],:win.shape[1]];box=np.zeros_like(win,bool)
for x,y in PT:box|=(abs(xx-x)<24)&(abs(yy-y)<30)
win=win*box;win=G(win,1.2);win=np.where(win>.55,win,0);gl=np.clip(G(win,16)*7,0,1);nq=q.copy()
nq[...,:3]=q[...,:3]*np.array([.47,.52,.67]);core=np.clip(win,0,1)[...,None];nq[...,:3]=nq[...,:3]*(1-core)+np.minimum(255,q[...,:3]*1.05)*core;nq[...,:3]+=gl[...,None]*np.array([105,68,18]);Image.fromarray(nq.clip(0,255).astype('uint8')).save(f'../../n_th_c{n}.webp',quality=90,method=6)
