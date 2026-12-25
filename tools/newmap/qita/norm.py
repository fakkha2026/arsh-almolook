# توحيد لون العشب: يشتغل على all.jpg ويطلع all_u.jpg (الأصل ما يتغير)
from PIL import Image
import numpy as np, cv2
a=np.array(Image.open('all.jpg').convert('RGB'));H,W=a.shape[:2]
f=a.astype(np.int16);r,g,b=f[...,0],f[...,1],f[...,2]
m=(((g-r)>15)&((g-b)>8)&(g>105)&(g<200)).astype(np.float32)
s=16
sm=cv2.resize(m,(W//s,H//s),interpolation=cv2.INTER_AREA)
sc=cv2.resize(a.astype(np.float32)*m[...,None],(W//s,H//s),interpolation=cv2.INTER_AREA)
low=cv2.GaussianBlur(sc,(0,0),22)/(cv2.GaussianBlur(sm,(0,0),22)[...,None]+1e-6)
ref=a[1536:3584][m[1536:3584]>0]
target=np.median(ref[::50],0)
off=cv2.resize(((target-low)*0.8).astype(np.float32),(W,H))
w=cv2.GaussianBlur(m,(0,0),2)
for c in range(3):
    a[...,c]=np.clip(a[...,c]+off[...,c]*w,0,255)
Image.fromarray(a).save('all_u.jpg',quality=92)
print(target)
