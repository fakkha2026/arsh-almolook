# يشيل اللافتة والكتابة من قصاصة المخطط عشان جيمني ما يخترع أنهار مكانها
from PIL import Image
import numpy as np, cv2
O='/mnt/user-data/outputs/'
for n in (3,4):
    a=np.array(Image.open(O+f'مخطط المربع {n}.jpg').convert('RGB')).astype(np.float32)
    f=a.astype(int);r,g,b=f[...,0],f[...,1],f[...,2]
    green=(g>r+8)&(g>b+30)&(g>120)
    col=np.median(a[1300:1700][green[1300:1700]],0)
    rng=np.random.default_rng(n)
    noise=cv2.resize(rng.normal(0,7,(64,64)).astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
    fill=col+noise[...,None]
    m=np.zeros((2048,2048),np.float32)
    m[135:830]=1                                   # اللافتة
    x0,x1=(1050,2048) if n==3 else (0,1150)        # كتابة «ممرات مستوى 1»
    m[1830:2010,x0:x1]=1
    m=cv2.GaussianBlur(m,(0,0),12)[...,None]
    Image.fromarray(np.clip(a*(1-m)+fill*m,0,255).astype(np.uint8)).save(O+f'مخطط المربع {n} نظيف.jpg',quality=94)
Image.open('all.jpg').crop((1536,1536,3584,3584)).save(O+'مرجع الأسلوب بدون نهر.jpg',quality=94)
