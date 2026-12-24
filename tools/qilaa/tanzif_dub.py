# قلعة الدب: لقطة شاشة بخلفية عشب. قص بـGrabCut والعشب يصير شفاف
import cv2,numpy as np,sys
from scipy import ndimage as nd
im=cv2.imread(sys.argv[1]);r=im.max(2).max(1)>60;y=np.where(r)[0];im=im[y.min()+3:y.max()-2];cv2.imwrite('tools/qilaa/qdub.png',im)
h,w=im.shape[:2];f=im.astype(np.float32);B,G,R=[f[...,i] for i in range(3)]
# العشب: أخضر مصفر فاتح
gr=(G-B>45)&(G>R)&(G>120)&(R-B>25)
lb,k=nd.label(gr);t=np.unique(np.r_[lb[0],lb[-1],lb[:,0],lb[:,-1]]);z=np.bincount(lb.ravel());ok=np.zeros(k+1,bool);ok[t]=True;ok|=z>250;ok[0]=False
bg=ok[lb];fg=~bg;fg=nd.binary_opening(fg,iterations=1);fg[946:,560:785]=False  # بلاطات الممر ما هي من القلعة
low=np.arange(h)[:,None]>780
fg&=~(low&(G-B>14)&(G>R-8)&nd.binary_dilation(~fg,iterations=16))  # حافة العشب تحت الثلج
fg=nd.binary_opening(fg,iterations=2)|(fg&~low);lb,k=nd.label(fg);z=np.bincount(lb.ravel());z[0]=0;fg=lb==z.argmax()
near=fg&nd.binary_dilation(~fg,iterations=14);d=G-B;gb=np.array([100,190,165],np.float32)
# وهج النجوم والحواف: نسبة العشب المخلوط
mix=np.clip((d+6)/92,0,1)*((G>125)&(G>R-4));a=np.where(near,np.clip(1-mix*1.25,0,1),fg.astype(np.float32)).astype(np.float32)
c=f.copy();t=np.maximum(1-mix,.2)[...,None];c=np.where((near&(mix>.02))[...,None],np.clip((f-gb*(1-t))/t,0,255),c)
g2=c[...,1]>np.maximum(c[...,0],c[...,2])+4;g2&=near&(c[...,1]>125);c[...,1]=np.where(g2,np.maximum(c[...,0],c[...,2]),c[...,1])
a*=cv2.GaussianBlur(nd.binary_erosion(fg).astype(np.float32),(0,0),.8)
ys,xs=np.where(a>.3);sl=np.s_[ys.min():ys.max()+1,xs.min():xs.max()+1];a=a[sl];c=c[sl].astype(np.float32);o=np.dstack([c*a[...,None],a*255])
def out(o,z,p,q=None):
  o=cv2.resize(o,None,fx=z,fy=z,interpolation=cv2.INTER_AREA);o[...,:3]=np.where(o[...,3:]>0,o[...,:3]*255/np.maximum(o[...,3:],1),0);cv2.imwrite(p,o.clip(0,255).astype(np.uint8),q or [])
m=max(a.shape);out(o,820/m,'/tmp/q/qdub.png');out(o,640/m,'qs_qdub.webp',[cv2.IMWRITE_WEBP_QUALITY,88]);print(a.shape)
