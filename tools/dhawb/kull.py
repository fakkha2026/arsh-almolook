# يطبق التذويب على كل مباني المدينة: g_<اسم>.webp ونسخة الليل n_g_<اسم>.webp
import sys;sys.path.insert(0,'/home/claude/arsh-almolook/tools/dhawb')
from dhawb import soft,R
from PIL import Image
import numpy as np,glob,os
T='bar arc sta sie hos farm saw qua gold sto tav aca trade'.split()
S=[f'{t}{l}' for t in T for l in(1,2,3)];F=[f'fount{l}' for l in(1,2,3)]+[f'st_{c}{l}' for c in('ar','es','fr','mn','vk') for l in(1,2,3)]
for n in S+F:
    W=Image.open(R+f'b_{n}.webp').width/800;d=(20,52) if n in F else (26,74)
    s,im=soft(f'b_{n}.webp',d[0]*W,d[1]*W);s.save(R+f'g_{n}.webp',quality=90,method=6)
    a0=np.asarray(im)[...,3].astype(float);a1=np.asarray(s)[...,3].astype(float);k=np.where(a0>0,a1/np.maximum(a0,1),0)
    g=np.asarray(Image.open(R+f'n_b_{n}.webp').convert('RGBA')).astype(float)
    if g.shape[:2]!=k.shape:k=np.asarray(Image.fromarray((k*255).astype('uint8')).resize((g.shape[1],g.shape[0]),Image.LANCZOS))/255.
    g[...,3]*=k;Image.fromarray(g.astype('uint8')).save(R+f'n_g_{n}.webp',quality=90,method=6)
p=Image.open(R+'ct_pad.webp').convert('RGBA');a=np.asarray(p).astype(float);H,W=a.shape[:2]
from dhawb import noise
yy,xx=np.mgrid[:H,:W].astype(float);d=(1-np.abs(xx-W/2)/(W/2)-np.abs(yy-H*.48)/(H*.5))*W*.28+noise(H,W,12,5)*5
a[...,3]*=np.clip((d-6)/34,0,1);Image.fromarray(a.astype('uint8')).save(R+'ct_pad2.webp',quality=88)
# نسخة مركز التجارة اللي أعلامها تتحرك
b=np.asarray(Image.open(R+'b_trade3.webp').convert('RGBA'))[...,3].astype(float);c=np.asarray(Image.open(R+'g_trade3.webp').convert('RGBA'))[...,3].astype(float)
k=np.where(b>0,c/np.maximum(b,1),1);im=Image.open(R+'trade3_nf.webp').convert('RGBA');g=np.asarray(im).astype(float)
if g.shape[:2]!=k.shape:k=np.asarray(Image.fromarray((k*255).astype('uint8')).resize(im.size,Image.LANCZOS))/255.
g[...,3]*=k;Image.fromarray(g.astype('uint8')).save(R+'g_trade3_nf.webp',quality=90,method=6)
