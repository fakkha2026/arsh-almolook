# ٥ أنواع عشب بأطراف موحدة (أي وحدة جنب أي وحدة بدون فاصل)
import numpy as np,cv2,random
from PIL import Image
base=np.asarray(Image.open('ushb3d_tile.jpg').convert('RGB'),np.float32);h,w,_=base.shape
mean=base.reshape(-1,3).mean(0)
y=np.linspace(0,1,h)[:,None];x=np.linspace(0,1,w)[None,:]
inner=lambda t,e:np.clip((np.minimum(t,1-t)-0.02)/e,0,1)
win=(inner(y,.14)*inner(x,.14))[...,None]
tiles=[base]
for i,(sig,keep) in zip(range(2,6),[(120,0),(120,0),(120,0),(70,.13)]):
  a=np.asarray(Image.open(f'ushb3d_v{i}.jpg').convert('RGB'),np.float32)
  pad=np.pad(a,((h//2,h//2),(w//2,w//2),(0,0)),mode='wrap');lo=cv2.GaussianBlur(pad,(0,0),sig)[h//2:h//2+h,w//2:w//2+w]
  lm=lo.reshape(-1,3).mean(0)
  a=a/np.maximum(lo,1)*(lm+(lo-lm)*keep)          # نخفف البقع الكبيرة (الرابعة نخلي ١٣٪ منها)
  a=a*(mean/a.reshape(-1,3).mean(0))                # نفس لون الأصل
  o=a*win+base*(1-win)                              # الأطراف = أطراف الأصل
  tiles.append(np.clip(o,0,255))
# ٩:٤٠م: لون رايز (مقاس من لقطته): متوسط 153،180،85
TM=np.array([153,180,85.]);m0=base.reshape(-1,3).mean(0);s0=base.reshape(-1,3).std(0)
tiles=[np.clip((t-m0)*0.8+TM,0,255) for t in tiles]
for k,t in enumerate(tiles):
  Image.fromarray(t.astype(np.uint8)).resize((1536,1536),Image.LANCZOS).save(f'/home/claude/arsh-almolook/gmush3_{k}.webp',quality=80,method=6)
# تجربة: ٦×٦ عشوائي
random.seed(4);N=6;S=512;img=Image.new('RGB',(N*S,N*S))
sm=[Image.fromarray(t.astype(np.uint8)).resize((S,S),Image.LANCZOS) for t in tiles]
for i in range(N):
  for j in range(N):img.paste(sm[random.choices(range(5),[3,2,2,2,1])[0]],(i*S,j*S))
img.resize((1500,1500),Image.LANCZOS).save('tawzee_ushb.jpg',quality=85)
img.crop((S-300,S-300,S+300,S+300)).save('/tmp/seam5.jpg')
for k,t in enumerate(tiles):print(k,t.reshape(-1,3).mean(0).round(), round(np.asarray(Image.fromarray(t.astype(np.uint8)).convert('L').resize((64,64))).std(),1))
