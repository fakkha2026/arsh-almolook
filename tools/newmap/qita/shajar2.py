# استعمال: python3 shajar2.py N  — يبدل شجر jadid/pNN.jpg بشجر «مرجع الأسلوب» حسب قائمة jadid/pNN_trees.txt
# كل سطر: x y_القاعدة الارتفاع نوع(p صنوبر / o بلوط / y بلوط مصفر / w صنوبر مصفر / a b بلوط خريفي)  بإحداثيات 1932
import cv2, numpy as np, random, sys
n=int(sys.argv[1]); random.seed(n); K=2048/1932
im=cv2.resize(cv2.imread(f'jadid/p{n:02d}.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
ref=cv2.imread('ref_kamil.jpg'); ref2=cv2.imread('/mnt/user-data/outputs/مرجع الأسلوب بدون نهر.jpg')
exec(open('shajar.py').read().split('def sprite')[1].join(['def sprite','']) if False else '')
src=open('shajar.py').read(); exec(src[src.index('def sprite'):src.index('def poly')])
T=[(float(a)*K,float(b)*K,float(c)*K,d) for a,b,c,d in (l.split() for l in open(f'jadid/p{n:02d}_trees.txt') if l.strip())]
body=np.zeros((2048,2048),np.uint8); core=body.copy()
def el(m,cx,cy,ax,ay): cv2.ellipse(m,(int(cx),int(cy)),(int(ax),int(ay)),0,0,360,255,-1)
for x,y,h,t in T:
    w=.40 if t in 'pw' else .48
    el(body,x,y-h*.5,h*w+10,h*.6+8); el(body,x+h*.28,y-4,h*.45,h*.22); el(core,x,y-h*.5,h*w*.85,h*.45)
body=cv2.morphologyEx(body,cv2.MORPH_CLOSE,np.ones((35,35),np.uint8))
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); hue=hsv[:,:,0].astype(int)
water=((hue>90)&(hue<115)&(hsv[:,:,2]>110)&(hsv[:,:,1]>90)).astype(np.uint8)*255
water=cv2.morphologyEx(water,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
sand=((hue>8)&(hue<25)&(hsv[:,:,2]>150)).astype(np.uint8)*255
rock=((hue>104)&(hue<175)&(hsv[:,:,1]>25)).astype(np.uint8)*255
rock=cv2.morphologyEx(rock,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
k_,l,st,_=cv2.connectedComponentsWithStats(rock); rock=np.where(np.isin(l,[i for i in range(1,k_) if st[i,4]>8000]),255,0).astype(np.uint8)
keep=cv2.dilate(sand,np.ones((5,5),np.uint8))|cv2.dilate(rock,np.ones((9,9),np.uint8))
keep[core>0]=0; keep|=cv2.dilate(water,np.ones((9,9),np.uint8))
import os
if os.path.exists(f'jadid/p{n:02d}_keep.txt'):
    for l in open(f'jadid/p{n:02d}_keep.txt'):
        cv2.fillPoly(keep,[(np.array([q.split(',') for q in l.split()],float)*K).astype(np.int32)],255)
mask=body.copy(); mask[keep>0]=0
# عشب مكان الشجر من العشب المحيط
g=((hue>28)&(hue<95)&(hsv[:,:,2]>135)&(body==0)).astype(np.float32)
s=cv2.resize(im.astype(np.float32)*g[...,None],(256,256),interpolation=cv2.INTER_AREA); w=cv2.resize(g,(256,256),interpolation=cv2.INTER_AREA)
base=None
for sg in (40,14,6):
    wa=cv2.GaussianBlur(w,(0,0),sg); b=cv2.GaussianBlur(s,(0,0),sg)/(wa[...,None]+1e-9)
    t=np.clip(wa/.25,0,1)[...,None]; base=b if base is None else b*t+base*(1-t)
base=cv2.resize(base.astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
# نسيج من أنظف قطعة عشب
ii=cv2.integral((g>0).astype(np.uint8))
best=max(((ii[y+256,x+256]-ii[y,x+256]-ii[y+256,x]+ii[y,x],x,y) for y in range(0,1792,32) for x in range(0,1792,32)))
p=im[best[2]:best[2]+256,best[1]:best[1]+256].astype(np.float32); det=p-cv2.GaussianBlur(p,(0,0),6); det=np.clip(det,-14,14)
det=np.hstack([det,det[:,::-1]]); det=np.vstack([det,det[::-1]]); det=np.tile(det,(4,4,1))
soft=cv2.GaussianBlur(mask,(0,0),9).astype(np.float32)[...,None]/255; soft[keep>0]=0
out=im*(1-soft)+np.clip(base+det,0,255)*soft
# ظل ثم شجر
sh=np.zeros((2048,2048),np.float32)
for x,y,h,t in T:
    if t!='x': cv2.ellipse(sh,(int(x+h*.27),int(y-h*.03)),(int(h*.36),int(h*.15)),12,0,360,1,-1)
sh=cv2.GaussianBlur(sh,(0,0),3); sh[water>0]=0; sh=sh[...,None]*.52
out=out*(1-sh)+np.array([82,70,32])*sh
for i,(x,y,h,t) in enumerate(sorted([q for q in T if q[3]!='x'],key=lambda q:q[1])):
    c,a=(pines if t in 'pw' else oaks)[i%(3 if t in 'pw' else 2)]
    c=c.copy()
    if t in 'yw':
        q=cv2.cvtColor(c,cv2.COLOR_BGR2HSV).astype(int); q[:,:,0]-=13; q[:,:,2]=np.clip(q[:,:,2]*1.12,0,255)
        c=cv2.cvtColor(np.clip(q,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
    if t in 'ab':   # خريفي: a بني زيتوني، b برتقالي (تلوين الأوراق فقط)
        lb=cv2.cvtColor(c,cv2.COLOR_BGR2LAB).astype(np.float32); lv=(lb[...,1]<122)&(a>128); yy,xx=np.mgrid[:a.shape[0],:a.shape[1]]; lv&=(yy<a.shape[0]*.68)|((yy<a.shape[0]*.84)&(np.abs(xx-a.shape[1]/2)>a.shape[1]*.13))
        tg=cv2.cvtColor(np.uint8([[(42,110,128) if t=="a" else (36,102,152)]]),cv2.COLOR_BGR2LAB)[0,0]
        for j in range(3): lb[...,j][lv]+=tg[j]-np.median(lb[...,j][lv])
        c=cv2.cvtColor(np.clip(lb,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
    k=h*random.uniform(1.0,1.08)/a.shape[0]
    wk=k*(1.12 if t in 'pw' else 1.0)
    size=(int(c.shape[1]*wk),int(c.shape[0]*k)); c=cv2.resize(c,size,interpolation=cv2.INTER_CUBIC); a=cv2.resize(a,size)
    H,W=a.shape; x0,y0=int(x)-W//2,int(y)-H+4
    cx0,cy0,cx1,cy1=max(x0,0),max(y0,0),min(x0+W,2048),min(y0+H,2048)
    if cx1<=cx0 or cy1<=cy0: continue
    al=a[cy0-y0:cy1-y0,cx0-x0:cx1-x0,None]/255.
    out[cy0:cy1,cx0:cx1]=out[cy0:cy1,cx0:cx1]*(1-al)+c[cy0-y0:cy1-y0,cx0-x0:cx1-x0]*al
out=out.astype(np.uint8)
cv2.imwrite(f'jadid/p{n:02d}_t.jpg',out,[1,95])
cv2.imwrite(f'/mnt/user-data/outputs/المربع {n} بالشجر الجديد.jpg',out,[1,95])
# المخطط يسار وشغلنا يمين
P=cv2.imread(f'/mnt/user-data/outputs/مخطط المربع {n}.jpg')
cv2.imwrite(f'/mnt/user-data/outputs/مقارنة المربع {n}.jpg',np.hstack([cv2.resize(P,(1200,1200)),np.full((1200,16,3),(0,0,255),np.uint8),cv2.resize(out,(1200,1200))]),[1,93])
print(len(T))
