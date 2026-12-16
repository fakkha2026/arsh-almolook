import numpy as np, cv2
from PIL import Image
R='arsh-almolook/'; OX=2928
C=cv2.imread('composite.png'); A=cv2.imread('cover.png',0)
pad=1000
Cp=cv2.copyMakeBorder(C,0,0,pad,0,cv2.BORDER_REPLICATE); Ap=cv2.copyMakeBorder(A,0,0,pad,0,cv2.BORDER_CONSTANT,value=255)
def sw(f,a): Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB)).save(R+f,'WEBP',quality=90,method=4)
n=0
for i in range(-4,1):
  for j in range(8):
    x0=pad+OX+832*i; sw(f'gmt_{i}_{j}.webp',Cp[j*832:(j+1)*832,x0:x0+832]); n+=1
for i in range(-8,2):
  for j in range(16):
    x0=pad+OX+416*i; src=Cp[j*416:(j+1)*416,x0:x0+416]
    up=cv2.resize(src,(832,832),interpolation=cv2.INTER_LANCZOS4)
    if i>=0:
      a=cv2.resize(Ap[j*416:(j+1)*416,x0:x0+416],(832,832),interpolation=cv2.INTER_LINEAR).astype(np.float32)[...,None]/255
      org=cv2.cvtColor(np.asarray(Image.open(R+f'gmu_{i}_{j}.webp').convert('RGB')),cv2.COLOR_RGB2BGR).astype(np.float32)
      up=(org*(1-a)+up.astype(np.float32)*a).clip(0,255).astype(np.uint8)
    sw(f'gmu_{i}_{j}.webp',up); n+=1
ov=cv2.resize(C,(2949,2048),interpolation=cv2.INTER_AREA); sw('gm_3.webp',ov)
print(n)
