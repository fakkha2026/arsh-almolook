# ٣١ ديسمبر (طلبه): ساحة الفخ تذوب بالأرض — حافة التراب تتلاشى، وتحتها نفس عشب القلاع (qg_al_trap.webp)
import os,sys,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
im=Image.open(R+'al_trap.webp').convert('RGBA');a=np.array(im).astype(np.float32);h,w=a.shape[:2];A=a[...,3]>120
r=np.random.RandomState(7);nz=lambda s:(lambda n:(n-n.mean())/n.std())(cv2.GaussianBlur(r.rand(h,w).astype(np.float32),(0,0),s))
D=nd.distance_transform_edt(np.pad(A,1))[1:-1,1:-1]
sm=lambda x:(lambda x:x*x*(3-2*x))(np.clip(x,0,1))
f=sm((D-w*.008+nz(9)*w*.007+nz(3)*w*.003)/(w*.05))
yy=np.arange(h)[:,None]/h;k=sm((yy-.50)/.08)   # فوق: الصخور تبقى حادة
# الحجارة والعظام الفاتحة/الرمادية قدام الحافة تبقى أوضح شوي
a[...,3]*=1-k*(1-f);Image.fromarray(a.clip(0,255).astype(np.uint8)).save(R+'al_trap2.webp',quality=90,method=6)
src=open(H+'/../ard_dhayba/ard.py').read();sys.argv=['x','139,167,78'];src=src.replace("os.path.abspath(__file__)","'%s/../ard_dhayba/x'"%H).split('L=[os.path')[0]
src=src.replace('<=.62*abs(x-xb)+.07*W','<=9*abs(x-xb)+.07*W').replace('<.36*W','<.47*W');exec(src)
make('al_trap2.webp','qg_trap.webp',77)
