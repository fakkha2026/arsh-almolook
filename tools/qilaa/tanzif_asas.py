# تنظيف القلعة الأساسية (خلفيتها وردي فاتح وحجرها رمادي، فالتمييز بنسبة الوردي مو بالإضاءة)
import cv2,numpy as np,sys,os
from scipy import ndimage as nd
# الاستخدام: tanzif_asas.py <الصورة> <الاسم>
im=cv2.imread(sys.argv[1]);n=sys.argv[2]
if max(im.shape)>2048:im=cv2.resize(im,(2048,2048),interpolation=cv2.INTER_AREA)
cv2.imwrite(f'tools/qilaa/{n}.png',im)
f=im.astype(np.float32);B,G,R=[f[...,i] for i in range(3)];S=im.shape[0]/1024
p=(R-G)/np.maximum(R,1);d=(B-G)/np.maximum(R,1);p0=np.median(p[:40]);print('نسبة',p0,np.median(d[:40]))
bg=((p>p0*.78)&(d>-.09)&(d<.14)&(R>70))|((R>222)&(p>.04)&(abs(d)<.05))  # الثاني: دخان المدخنة
lb,k=nd.label(bg);t=np.unique(np.r_[lb[0],lb[-1],lb[:,0],lb[:,-1]]);keep=np.isin(lb,t[t>0])
hand=np.zeros(keep.shape,np.uint8);q=im.shape[0]/1932
if n=='asas1':
  for P in ([(730,1684),(781,1686),(789,1662),(845,1638),(880,1614),(905,1616),(905,1480),(780,1500)],[(801,190),(816,190),(817,350),(802,350)]):cv2.fillPoly(hand,[(np.array(P)*q).astype(np.int32)],1)
hand=hand>0;keep=nd.binary_closing(np.pad(keep,9,mode='edge'),iterations=3)[9:-9,9:-9]|keep
fg=nd.binary_opening(~keep,iterations=1)|hand
# تنعيم الحواف المسننة بدون ما ينقص شي رفيع
fg|=nd.binary_closing(fg,iterations=int(4*S))&(p<p0*.93)
lb,k=nd.label(fg);z=np.bincount(lb.ravel());z[0]=0;fg=(z>300*S*S)[lb]
fg=nd.binary_erosion(fg,iterations=1)
a=cv2.GaussianBlur(fg.astype(np.float32),(0,0),.8*S/1.5)
# لون الحافة ياخذ من داخل القلعة عشان ما يبقى وردي
core=nd.binary_erosion(fg,iterations=int(2*S));ix=nd.distance_transform_edt(~core,return_distances=False,return_indices=True)
bad=(~core)&(p>p0*.35)&(d>-.09);ring=nd.binary_dilation(~fg,iterations=int(5*S));bad|=ring&(p>p0*.45)&(abs(d)<.12);bad&=~nd.binary_erosion(hand,iterations=3);c=f.copy();c[bad]=f[ix[0][bad],ix[1][bad]]
ys,xs=np.where(a>.3);sl=np.s_[ys.min():ys.max()+1,xs.min():xs.max()+1];a=a[sl];c=c[sl]
o=np.dstack([c*a[...,None],a*255]);h,w=a.shape;z=820/max(h,w);o=cv2.resize(o,None,fx=z,fy=z,interpolation=cv2.INTER_AREA)
o[...,:3]=np.where(o[...,3:]>0,o[...,:3]*255/np.maximum(o[...,3:],1),0)
os.makedirs('/tmp/q',exist_ok=True);cv2.imwrite(f'/tmp/q/{n}.png',o.clip(0,255).astype(np.uint8));print(o.shape)
