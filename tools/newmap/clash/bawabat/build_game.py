# يجهز خريطة البوابات للعبة (نسخة التطوير):
#  - gmb_3.webp (٢٠٤٨ شفافة) + gmbt_i_j.webp (٨×٨ كل وحدة ١٠٢٤ شفافة): الجبال والبوابات والنهر والقلعة بس، والعشب شفاف (يطلع تحته بلاطة العشب المكررة)
#  - gm_3c.webp: نسخة كاملة معتمة (للخريطة الصغيرة والمنظر البعيد)
#  - nm_bawabat.json: ماسكات الماء والبناء + أماكن الشجر والصخور
import numpy as np, cv2, json, random
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
R='/home/claude/arsh-almolook/'
X=Image.open('kharita_bawabat_x4.jpg').convert('RGB')           # ٨١٩٢
S=np.asarray(X.resize((1024,1024),Image.LANCZOS))
h=cv2.cvtColor(S,cv2.COLOR_RGB2HSV);H,Sa,V=[h[...,k].astype(int) for k in range(3)]
grass=((H>=28)&(H<=55)&(Sa>80)&(V>100))
ng=(~grass).astype(np.uint8); ng=cv2.morphologyEx(ng,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
n,lab,st,cen=cv2.connectedComponentsWithStats(ng,8)
yy,xx=np.mgrid[:1024,:1024]; r=np.hypot(xx-512,yy-512)/1024
keep=np.zeros(n,bool)
for k in range(1,n):
    cx,cy=cen[k]
    if st[k,4]>2500 and np.hypot(cx-512,cy-512)/1024<0.45: keep[k]=True
body=keep[lab].astype(np.uint8)
body=cv2.morphologyEx(body,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
# القلعة بالنص كلها جسم (الساحة الترابية حولها)
np.save('body1024.npy',body)
# ألفا بدقة ٨١٩٢
A=cv2.resize(body.astype(np.float32),(8192,8192),interpolation=cv2.INTER_LINEAR)
A=cv2.GaussianBlur(A,(0,0),5); A=np.clip((A-0.15)/0.7,0,1)
x=np.asarray(X)
rgba=np.dstack([x,(A*255).astype(np.uint8)])
del A
T=1024
for i in range(8):
    for j in range(8):
        Image.fromarray(rgba[j*T:(j+1)*T,i*T:(i+1)*T],'RGBA').save(R+f'gmbt_{i}_{j}.webp',quality=86,method=4)
ov=Image.fromarray(rgba,'RGBA').resize((2048,2048),Image.LANCZOS); ov.save(R+'gmb_3.webp',quality=86)
# بلاطة العشب = ١٠٠ وحدة. نركب نسخة كاملة معتمة ٢٠٤٨ (٢٫٠٤٨ بكسل/وحدة) للخريطة الصغيرة
tile=Image.open('ushb/ushb_tile.jpg').convert('RGB'); tp=tile.resize((205,205),Image.LANCZOS)
full=Image.new('RGB',(2048,2048))
for a in range(0,2048,205):
    for b in range(0,2048,205): full.paste(tp,(a,b))
# الشجر والصخور: عشوائي ثابت برا الحلقة
random.seed(19)
ring_r=0.445*1000
pts=[]
def ok(px,py,md):
    return all((px-q[1])**2+(py-q[2])**2>md*md for q in pts)
tries=0
while len(pts)<170 and tries<20000:
    tries+=1
    px,py=random.uniform(25,975),random.uniform(25,975)
    if np.hypot(px-500,py-500)<ring_r+25: continue
    kind='s' if random.random()<.3 else 't'
    if ok(px,py,42): pts.append([kind,round(px,1),round(py,1),random.randint(1,6 if kind=='t' else 3),round(random.uniform(.85,1.15),2)])
spr={}
for k in pts:
    f=('shajar/shajara%d.webp'%k[3]) if k[0]=='t' else ('shajar/sakhra%d.webp'%k[3])
    im=spr.get(f) or Image.open(f); spr[f]=im
    sc=2.048/20*k[4]  # السبرايت مرسوم ٢٠ بكسل/وحدة
    s2=im.resize((max(1,int(im.width*sc)),max(1,int(im.height*sc))),Image.LANCZOS)
    full.paste(s2,(int(k[1]*2.048-s2.width/2),int(k[2]*2.048-s2.height*0.6)),s2)
full.paste(ov,(0,0),ov); full.save(R+'gm_3c.webp',quality=88); full.resize((820,820),Image.LANCZOS).save(R+'gm_3cs.webp',quality=82)
full.save('/tmp/full_game.jpg',quality=85)
# ماسكات ٥٠٠×٥٠٠
water=((H>=88)&(H<=112)&(Sa>70)&(V>110)).astype(np.uint8)
water=cv2.morphologyEx(water,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); water=cv2.morphologyEx(water,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
water=water*(r<0.42)
w5=cv2.resize(water,(500,500),interpolation=cv2.INTER_AREA)>0
blk=np.zeros((500,500),np.uint8); Y,Xg=np.mgrid[:500,:500]
blk[np.hypot(Xg*2-500,Y*2-500)<ring_r+30]=1
blk[(Xg<10)|(Y<10)|(Xg>489)|(Y>489)]=1
for k in pts:
    cv2.circle(blk,(int(k[1]/2),int(k[2]/2)),5 if k[0]=='t' else 3,1,-1)
def rle(m):
    f=m.reshape(-1).astype(np.uint8); out=[]; v=0; p=0; N=len(f)
    while p<N:
        q=p
        while q<N and f[q]==v: q+=1
        out.append(np.base_repr(q-p,36).lower()); p=q; v^=1
    return ','.join(out)
json.dump({'w':rle(w5),'b':rle(blk),'deco':pts,'pal':[float(v) for v in (0,0)]},open('nm_bawabat.json','w'))
print('trees',len(pts),'water',w5.mean(),'blk',blk.mean())
