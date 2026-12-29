# عشب الخريطة (gmpr_36) ← بلاطة تتكرر للمدينة: ct_grass.webp + نسخة الليل ct_grass_n.webp
from PIL import Image
import numpy as np
from scipy.ndimage import gaussian_filter as G
im=np.asarray(Image.open('gmpr_36.webp').convert('RGB')).astype(float)
x0,y0,S,O=560,440,840,120                 # منطقة عشب صافي، وتداخل الحواف
a=im[y0:y0+S+O,x0:x0+S+O]
low=np.dstack([G(a[...,c],110,mode='reflect') for c in range(3)])
a=a-(low-low.mean((0,1)))*.85              # نشيل تدرج الإضاءة الكبير عشان ما يبين التكرار
w=np.linspace(0,1,O);w=(w*w*(3-2*w))
t=a.copy();t[:,:O]=a[:,:O]*w[None,:,None]+a[:,S:S+O]*(1-w)[None,:,None];t=t[:,:S]
u=t.copy();u[:O]=t[:O]*w[:,None,None]+t[S:S+O]*(1-w)[:,None,None];u=u[:S]
Image.fromarray(u.clip(0,255).astype('uint8')).save('ct_grass.webp',quality=90)
d=np.asarray(Image.open('cg_map.webp').convert('RGB')).astype(float);n=np.asarray(Image.open('cg_map_n.webp').convert('RGB')).astype(float)
k=n.mean((0,1))/d.mean((0,1));Image.fromarray((u*k).clip(0,255).astype('uint8')).save('ct_grass_n.webp',quality=90);print(k,u.mean((0,1)))
