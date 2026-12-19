import numpy as np,cv2
from PIL import Image
a=np.asarray(Image.open('ushb3d_src.jpg').convert('RGB'),np.float32);h,w,_=a.shape
# نسوّي الإضاءة الكبيرة (البقع الفاتحة والغامقة) مع الحفاظ على التفاصيل — بلور ملفوف عشان يتكرر
pad=np.pad(a,((h//2,h//2),(w//2,w//2),(0,0)),mode='wrap')
lo=cv2.GaussianBlur(pad,(0,0),120)[h//2:h//2+h,w//2:w//2+w]
mean=a.reshape(-1,3).mean(0)
o=a/np.maximum(lo,1)*mean
o=np.clip(o,0,255)
# دمج الأطراف
r=np.roll(o,(h//2,w//2),(0,1));y=np.linspace(0,1,h)[:,None];x=np.linspace(0,1,w)[None,:]
bump=lambda t:np.clip(np.minimum(t,1-t)/0.12,0,1);wt=(bump(y)*bump(x))[...,None]
o=o*wt+r*(1-wt)
Image.fromarray(o.clip(0,255).astype(np.uint8)).save('ushb3d_tile.jpg',quality=93)
T=Image.open('ushb3d_tile.jpg');t=Image.new('RGB',(w*3,h*3))
for i in range(3):
  for j in range(3):t.paste(T,(i*w,j*h))
t.resize((1500,1500),Image.LANCZOS).save('ushb3d_takrar.jpg',quality=85)
S=Image.open('ushb3d_src.jpg');t2=Image.new('RGB',(w*3,h*3))
for i in range(3):
  for j in range(3):t2.paste(S,(i*w,j*h))
t2.resize((1500,1500),Image.LANCZOS).save('/tmp/src_takrar.jpg',quality=85)
b=np.asarray(T,float);print('LR',np.abs(b[:,0]-b[:,-1]).mean().round(1),'TB',np.abs(b[0]-b[-1]).mean().round(1))
for q in range(4):print('band',q,b[q*h//4:(q+1)*h//4].reshape(-1,3).mean(0).round())
