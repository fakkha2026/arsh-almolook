# تنظيف القلاع: يشيل الوردي وظله وتوهجه، ويطلع PNG شفاف في /tmp/q
import cv2,numpy as np,sys,os
from scipy import ndimage as nd
U='/mnt/user-data/uploads/'
F=dict(ajooz='0c65fe17',sakhr='be761659',fazaa='4b400b6b',montad='10cb3e54',ananas='939a8807',malfoof='9c69469c',serk='fec3ac9e',thalj='4df5c89d',qarasna='d14006a1',qamar='4d2d89c7',donat='8274cc96',okhtoboot='a224d00e',ghaima='a15601c4',qaraa='33a3dab5',shajara='0b70fc2c',halazon='f5af39bf',asal='e9a2bfc7',fitr='c01334a5',tenneen='cf17e5db',sahir='663cd60d')
def clean(n):
  p=f'tools/qilaa/{n}.png';up=U+F[n]+'-image.jpg'
  im=cv2.imread(up if os.path.exists(up) else p)
  if im.shape[0]>2048:im=cv2.resize(im,(2048,2048),interpolation=cv2.INTER_AREA)
  cv2.imwrite(p,im);im=im.astype(np.float32);S=im.shape[0]/1024
  bd=np.concatenate([im[:int(30*S)].reshape(-1,3),im[:,:int(30*S)].reshape(-1,3),im[:,-int(30*S):].reshape(-1,3)]);bg=np.median(bd,0)
  # الخلفية = لون الخلفية مضروب بأي درجة إضاءة (يشمل الظل)
  s=(im@bg)/(bg@bg);res=np.linalg.norm(im-s[...,None]*bg,axis=2)
  bgm=(res<26)&(s>.5)
  lb,k=nd.label(bgm);sz=np.bincount(lb.ravel());ok=sz>60*S*S;ok[0]=False;keep=ok[lb]
  keep=nd.binary_closing(keep,iterations=1)|keep
  B,G,R=im[...,0],im[...,1],im[...,2]
  m=np.clip(np.minimum((R-G)/(bg[2]-bg[1]),(B-G)/(bg[0]-bg[1])),0,1)
  # بقايا وردي صغيرة أو غامقة (فتحات الدرابزين والظل)
  rt=B/np.maximum(R,1);r0=bg[0]/bg[2];pk=(R-G>42)&(B-G>42)&(abs(rt-r0)<.17)
  if n=='fitr':q=im.shape[0]/1932;bx=np.zeros_like(keep);bx[int(235*q):int(521*q),int(485*q):int(640*q)]=1;keep|=bx
  if n=='donat':pk&=G<70
  keep|=pk&(m>.30)
  near=nd.binary_dilation(keep,iterations=int(round(5*S)))
  # التوهج الوردي حول الفوانيس: مناطق وردية قوية ملاصقة للخلفية
  glow=(m>.42)&(G<R-40)&(G<B-25)&~keep
  lb,k=nd.label(glow|keep);tch=np.zeros(k+1,bool);tch[np.unique(lb[keep])]=True;tch[0]=False
  gl=tch[lb]&~keep&nd.binary_dilation(keep,iterations=int(60*S))
  near|=gl
  a=np.ones(im.shape[:2],np.float32);a[near]=np.clip(1-(m[near]-.05)/.80,0,1);a[keep]=0;a[gl]=np.where(m[gl]>.55,0,a[gl])
  col=im.copy();e=near&(a>.03)&(a<1);col[e]=np.clip((im[e]-bg*(1-a[e][:,None]))/a[e][:,None],0,255)
  sp=nd.binary_dilation(keep,iterations=int(9*S))&(a>0)
  ex=np.clip(np.minimum(col[...,2],col[...,0])-col[...,1],0,None)*sp*.85
  col[...,0]-=ex;col[...,2]-=ex
  w2=pk&(a>0);t=np.minimum(np.maximum(col[...,1]*1.05,0),255);col[...,0]=np.where(w2,np.minimum(col[...,0],t),col[...,0]);col[...,2]=np.where(w2,np.minimum(col[...,2],t+14),col[...,2])
  al=(a*255)
  lb,k=nd.label(al>40);sz=np.bincount(lb.ravel());al[~((sz>500*S*S)&(np.arange(len(sz))>0))[lb]]=0
  o=np.dstack([np.clip(col,0,255),al]).astype(np.uint8);ys,xs=np.where(al>60);o=o[ys.min():ys.max()+1,xs.min():xs.max()+1]
  o[...,:3][o[...,3]==0]=0
  f=o.astype(np.float32);f[...,:3]*=f[...,3:]/255;h,w=f.shape[:2];z=min(1,820/max(h,w));f=cv2.resize(f,None,fx=z,fy=z,interpolation=cv2.INTER_AREA)
  f[...,:3]=np.where(f[...,3:]>0,f[...,:3]*255/np.maximum(f[...,3:],1),0);o=np.clip(f,0,255).astype(np.uint8)
  # تحت القلعة: ظل وردي غامق ينشال، وطين الفطر يرجع لونه
  B,G,R=[o[...,i].astype(int) for i in range(3)];h=o.shape[0];yy=np.arange(h)[:,None]
  q=(R-G>28)&(B-G>12)
  if n=='qamar':q=np.zeros_like(q)  # تحت: قص على دائرة الهلال نفسها
  elif n in('donat','qaraa','ananas'):q&=(yy>h*.80)&(R<190)&(B>G+30)
  elif n=='fitr':
    q=(R-G>8)&(B-G>-4)&(R-G<95)
    q&=(yy>h*.86)|((yy>h*.4)&(yy<h*.6)&((np.arange(o.shape[1])<60)|(np.arange(o.shape[1])>o.shape[1]-60)));o[...,2]=np.where(q,np.minimum(R,G*1.3+8),R);o[...,0]=np.where(q,np.minimum(B,G*.85),B);q&=False
  else:q&=False
  o[...,3][nd.binary_dilation(q)]=0
  if n=='qamar':
    Y=np.arange(int(h*.3),int(h*.86));X=(o[Y,:,3]>128).argmax(1);w_=np.linalg.lstsq(np.c_[X,Y,np.ones(len(X))],-(X**2.+Y**2),rcond=None)[0];cx,cy=-w_[0]/2,-w_[1]/2;r=(cx*cx+cy*cy-w_[2])**.5;print('#هلال',cx,cy,r)
    xx=np.arange(o.shape[1])[None];d=r-np.hypot(xx-cx,(yy-cy)*1.037);o[...,3]=np.where(yy>h*.8,np.minimum(o[...,3],np.clip(d*255,0,255)),o[...,3]).astype(np.uint8)
    lb,k=nd.label(o[...,3]>90);z=np.bincount(lb.ravel());z[0]=0;o[...,3][lb!=z.argmax()]=0
  return o
if __name__=='__main__':
  os.makedirs('/tmp/q',exist_ok=True)
  for n in (sys.argv[1:] or F):
    o=clean(n);cv2.imwrite(f'/tmp/q/{n}.png',o);print(n,o.shape[1],o.shape[0],flush=True)
