# يصدّر القلاع المنظفة (/tmp/q من tanzif.py) إلى qs_<اسم>.webp في جذر المستودع
from PIL import Image
import numpy as np,glob,os
R0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
for f in sorted(glob.glob('/tmp/q/*.png')):
  n=os.path.basename(f)[:-4];a=np.array(Image.open(f).convert('RGBA')).astype(int);h=a.shape[0];y=np.arange(h)[:,None]
  m=(a[...,0]-a[...,1]>25)&(a[...,2]-a[...,1]>15)&(y>h*.85)
  if n=='qamar':
    from scipy import ndimage as nd
    a[...,3][nd.binary_dilation(m&(y>h*.93),iterations=2)]=0
  if n=='fitr':
    for c,k in((0,1.12),(1,.92),(2,.7)):a[...,c]=np.where(m,(a[...,1]*.8+45)*k,a[...,c])
  i=Image.fromarray(a.clip(0,255).astype('uint8'));i=i.crop(i.getchannel('A').point(lambda v:255*(v>20)).getbbox());w,h=i.size;z=640/max(w,h)
  i.resize((round(w*z),round(h*z)),3).save(f'{R0}/qs_{n}.webp',quality=88,method=6)
