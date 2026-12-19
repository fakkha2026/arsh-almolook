# يجهز صور الخريطة الجديدة للعبة (نسخة التطوير) + ماسكات الماء والبناء ٥٠٠×٥٠٠
import numpy as np, cv2, json
from PIL import Image
R='/home/claude/arsh-almolook/'
big=Image.open('sq36/kharita_kamla_6k.jpg').convert('RGB')
big.resize((2048,2048),Image.LANCZOS).save(R+'gm_3c.webp',quality=88)
big.resize((820,820),Image.LANCZOS).save(R+'gm_3cs.webp',quality=82)
big.resize((150,150),Image.LANCZOS).save(R+'gm_3cm.webp',quality=85)
T=6144//8
for i in range(8):
  for j in range(8):
    big.crop((i*T,j*T,(i+1)*T,(j+1)*T)).save(R+f'gmct_{i}_{j}.webp',quality=86)
for c in ['fr','ar','es','mn','vk']:
  for l in '123':
    im=Image.open(f'v2/{c}{l}.webp'); w=512; im=im.resize((w,round(w*im.height/im.width)),Image.LANCZOS); im.save(R+f'mc_{c}{l}.webp',quality=88)
A=np.asarray(big.resize((1000,1000),Image.LANCZOS)); hsv=cv2.cvtColor(A,cv2.COLOR_RGB2HSV)
H,S,V=hsv[...,0].astype(int),hsv[...,1].astype(int),hsv[...,2].astype(int)
water=((H>=88)&(H<=112)&(S>70)&(V>110)).astype(np.uint8)
water=cv2.morphologyEx(water,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); water=cv2.morphologyEx(water,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
grass=((H>=30)&(H<=50)&(S>110)&(V>120)).astype(np.uint8)
grass=cv2.morphologyEx(grass,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); grass=cv2.morphologyEx(grass,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(grass,8)
keep=np.zeros(n,bool); keep[1:]=st[1:,4]>2500; grass=keep[lab].astype(np.uint8)
yy,xx=np.mgrid[:1000,:1000]; grass[(xx<72)|(yy<72)|(xx>928)|(yy>928)]=0; grass[(xx-500)**2+(yy-500)**2<150**2]=0  # القلعة المظلمة والنهر بالنص
blk=(1-grass)|water
def rle(m):
  f=m.reshape(-1); out=[]; v=0; p=0; n=len(f)
  while p<n:
    q=p
    while q<n and f[q]==v: q+=1
    out.append(np.base_repr(q-p,36).lower()); p=q; v^=1
  return ','.join(out)
w5=cv2.resize(water,(500,500),interpolation=cv2.INTER_AREA)>0 ; b5=cv2.resize(blk.astype(np.uint8)*255,(500,500),interpolation=cv2.INTER_AREA)>127
json.dump({'w':rle(w5.astype(np.uint8)),'b':rle(b5.astype(np.uint8))},open('nm_masks.json','w'))
dbg=A.copy(); dbg[b5.repeat(2,0).repeat(2,1)]=(dbg[b5.repeat(2,0).repeat(2,1)]*.4+np.array([200,0,0])*.6).astype(np.uint8); dbg[w5.repeat(2,0).repeat(2,1)]=(0,0,255)
Image.fromarray(dbg).save('/tmp/mask.jpg'); print(w5.mean(),b5.mean())
