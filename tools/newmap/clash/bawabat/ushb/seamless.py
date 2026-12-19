# يحوّل صورة عشب لبلاطة تتكرر بدون فواصل: نخلط الصورة مع نسختها المزاحة نص، بوزن يصير صفر عند الأطراف
import numpy as np
from PIL import Image
a=np.asarray(Image.open('ushb_src.jpg').convert('RGB'),np.float32); h,w,_=a.shape
r=np.roll(a,(h//2,w//2),(0,1))
y=np.linspace(0,1,h)[:,None]; x=np.linspace(0,1,w)[None,:]
def bump(t): return np.clip(np.minimum(t,1-t)/0.18,0,1)
wt=(bump(y)*bump(x))[...,None]
o=a*wt+r*(1-wt)
# نطابق لون عشب خريطة البوابات
o=o*np.array([130.8/138.2,152.2/164.7,48.7/51.1])
Image.fromarray(o.clip(0,255).astype(np.uint8)).save('ushb_tile.jpg',quality=93)
t=Image.new('RGB',(w*2,h*2)); T=Image.open('ushb_tile.jpg')
for i in range(2):
  for j in range(2): t.paste(T,(i*w,j*h))
t.resize((1200,1200),Image.LANCZOS).save('/tmp/tile4.jpg'); t.crop((w-500,h-500,w+500,h+500)).save('/tmp/seam2.jpg')
b=np.asarray(T,float); print('LR',np.abs(b[:,0]-b[:,-1]).mean(),'TB',np.abs(b[0]-b[-1]).mean())
