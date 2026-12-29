# مركز التجارة ما له قاعدة حجر: ما يتذوّب. نرجع صورته كاملة ونصلح النقص بالبسطة (من نسخة الليل) وبقايا المربعات
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter as G,label,binary_dilation as D
R='/home/claude/arsh-almolook/'
rd=lambda n:np.asarray(Image.open(R+n).convert('RGBA')).astype(float)
def sv(a,n):Image.fromarray(a.clip(0,255).astype('uint8')).save(R+n,quality=92,method=6)
N3=rd('n_b_trade3.webp');B3=rd('b_trade3.webp');H,W=B3.shape[:2];yy,xx=np.mgrid[:H,:W]
ok=(B3[...,3]>250)&(N3[...,3]>250)&(xx<330)&(yy>400)
# تلوين النهار من الليل: معادلة خطية من البكسلات السليمة بنفس المنطقة
X=np.c_[N3[ok][:,:3],np.ones(ok.sum())];M=np.linalg.lstsq(X,B3[ok][:,:3],rcond=None)[0]
day=(np.dstack([N3[...,:3],np.ones((H,W))])@M)
for s,d in(('b_trade3.webp','gt_trade3.webp'),('trade3_nf.webp','gt_trade3_nf.webp')):
    a=rd(s);z=(xx<330)&(yy>400)&(N3[...,3]>a[...,3]+8);w=(a[...,3]/np.maximum(N3[...,3],1)).clip(0,1)[...,None]
    o=a.copy();mix=a[...,:3]*w+day*(1-w);o[...,:3]=np.where(z[...,None],mix,a[...,:3]);o[...,3]=np.where(z,N3[...,3],a[...,3]);sv(o,d)
sv(N3,'n_gt_trade3.webp')
for n in('b_trade1.webp','b_trade2.webp','n_b_trade1.webp','n_b_trade2.webp'):
    a=rd(n)
    if n=='b_trade2.webp':
        day2=rd('b_trade2.webp');sat=day2[...,:3].max(2)-day2[...,:3].min(2);h,w=sat.shape;y,x=np.mgrid[:h,:w]
        X0=np.where(y<304,49,np.where(y<312,38,33))
        k=(x<X0)&(y>270)&(y<372);a[...,3]=np.where(k,0,a[...,3])
    sv(a,n.replace('b_','gt_'))
