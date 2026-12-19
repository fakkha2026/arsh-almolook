# خريطة البوابات بالأحجام الجديدة (١٩ ديسمبر ٢ م): النص (الجبال والبوابات والنهر والقلعة) مصغّر لـ ٤٠٪ بنص العالم
# النص = ٤٠٠ وحدة (من ٣٠٠ لين ٧٠٠) بدقة ٨١٩٢ → ~٢٠ بكسل/وحدة. الشجر أكبر ×١٫٦ ومجموعات.
import numpy as np, cv2, json, random
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
R='/home/claude/arsh-almolook/'
SC=0.4; C0=500-500*SC; CW=1000*SC   # النص من C0 بعرض CW
X=Image.open('kharita_bawabat_x4.jpg').convert('RGB')
body=np.load('body1024.npy')
A=cv2.resize(body.astype(np.float32),(8192,8192),interpolation=cv2.INTER_LINEAR)
A=cv2.GaussianBlur(A,(0,0),5); A=np.clip((A-0.15)/0.7,0,1)
x=np.asarray(X); rgba=np.dstack([x,(A*255).astype(np.uint8)]); del A
T=1024
for i in range(8):
    for j in range(8):
        Image.fromarray(rgba[j*T:(j+1)*T,i*T:(i+1)*T],'RGBA').save(R+f'gmbt_{i}_{j}.webp',quality=88,method=4)
ov=Image.fromarray(rgba,'RGBA').resize((2048,2048),Image.LANCZOS); ov.save(R+'gmb_3.webp',quality=86)
# الشجر: مجموعات ٢–٤ برا الحلقة
ring=445*SC+18
random.seed(20); pts=[]; groups=[]
def far(px,py,md): return all((px-q[1])**2+(py-q[2])**2>md*md for q in pts)
tries=0
while len(groups)<230 and tries<40000:
    tries+=1
    gx,gy=random.uniform(20,980),random.uniform(20,980)
    if np.hypot(gx-500,gy-500)<ring+20: continue
    if any((gx-a)**2+(gy-b)**2<55**2 for a,b in groups): continue
    groups.append((gx,gy))
    if random.random()<.25:   # صخور
        n=random.randint(1,2); kind='s'
    else:
        n=random.randint(2,4); kind='t'
    sp=random.randint(1,6) if kind=='t' else random.randint(1,3)
    for _ in range(n):
        for _t in range(20):
            px,py=gx+random.uniform(-14,14),gy+random.uniform(-10,10)
            if far(px,py,9 if kind=='t' else 6) and np.hypot(px-500,py-500)>ring+10:
                pts.append([kind,round(px,1),round(py,1),sp if random.random()<.6 else (random.randint(1,6) if kind=='t' else random.randint(1,3)),round(random.uniform(.9,1.15)*(1.6 if kind=='t' else 1.3),2)]); break
pts.sort(key=lambda p:p[2])
# نسخة كاملة معتمة ٢٠٤٨ للخريطة الصغيرة
tile=Image.open('ushb/ushb_tile.jpg').convert('RGB'); tp=tile.resize((205,205),Image.LANCZOS)
full=Image.new('RGB',(2048,2048))
for a in range(0,2048,205):
    for b in range(0,2048,205): full.paste(tp,(a,b))
spr={}
for k in pts:
    f=('shajar/shajara%d.webp'%k[3]) if k[0]=='t' else ('shajar/sakhra%d.webp'%k[3])
    im=spr.get(f) or Image.open(f); spr[f]=im
    sc=2.048/20*k[4]; s2=im.resize((max(1,int(im.width*sc)),max(1,int(im.height*sc))),Image.LANCZOS)
    full.paste(s2,(int(k[1]*2.048-s2.width/2),int(k[2]*2.048-s2.height*0.6)),s2)
o2=ov.resize((int(2048*SC),int(2048*SC)),Image.LANCZOS); full.paste(o2,(int(C0*2.048),int(C0*2.048)),o2)
full.save(R+'gm_3c.webp',quality=88); full.resize((820,820),Image.LANCZOS).save(R+'gm_3cs.webp',quality=82)
full.save('/tmp/full_game2.jpg',quality=85)
# ماسكات ٥٠٠×٥٠٠ (كل خانة ٢ وحدة)
S=np.asarray(X.resize((1024,1024),Image.LANCZOS)); h=cv2.cvtColor(S,cv2.COLOR_RGB2HSV);H,Sa,V=[h[...,k].astype(int) for k in range(3)]
yy,xx=np.mgrid[:1024,:1024]; r=np.hypot(xx-512,yy-512)/1024
water=((H>=88)&(H<=112)&(Sa>70)&(V>110)&(r<0.42)).astype(np.uint8)
water=cv2.morphologyEx(water,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
w5=np.zeros((500,500),np.uint8); n=int(CW/2); w5[int(C0/2):int(C0/2)+n,int(C0/2):int(C0/2)+n]=cv2.resize(water,(n,n),interpolation=cv2.INTER_AREA)>0
blk=np.zeros((500,500),np.uint8); Y,Xg=np.mgrid[:500,:500]
blk[np.hypot(Xg*2-500,Y*2-500)<ring+12]=1
blk[(Xg<8)|(Y<8)|(Xg>491)|(Y>491)]=1
for k in pts: cv2.circle(blk,(int(k[1]/2),int(k[2]/2)),5 if k[0]=='t' else 3,1,-1)
def rle(m):
    f=m.reshape(-1).astype(np.uint8); out=[]; v=0; p=0; N=len(f)
    while p<N:
        q=p
        while q<N and f[q]==v: q+=1
        out.append(np.base_repr(q-p,36).lower()); p=q; v^=1
    return ','.join(out)
json.dump({'w':rle(w5),'b':rle(blk),'deco':pts},open('nm_bawabat2.json','w'))
print('items',len(pts),'groups',len(groups),'blk',blk.mean())
