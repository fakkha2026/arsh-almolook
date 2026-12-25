# يركب تصاميم النجمة ١٥ على خريطة ٨×٨ (قصّة أقل فرق بين القطع + توحيد لون العشب)
# الاستعمال: python3 rakkib.py [مخرج.jpg]
import os,sys,numpy as np,cv2
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); ROOT=D+'/../../..'
S,O=768,96
def load(n): return cv2.imread(f'{D}/{n:02d}.jpg')
def small_pines(im,keep=True):
    # أشجار التصميم ٥ أكبر من الباقي: نشيلها ونرجعها بنصف الحجم
    h,w=im.shape[:2]; k=w/2000; out=im.copy(); trees=[]
    for x0,y0,x1,y1 in ((295,175,490,425),(1565,110,1755,358),(715,635,910,885)):
        x0,y0,x1,y1=[int(v*k) for v in (x0,y0,x1,y1)]
        roi=im[y0:y1,x0:x1].copy(); m=np.zeros(roi.shape[:2],np.uint8)
        cv2.grabCut(roi,m,(8,8,roi.shape[1]-16,roi.shape[0]-16),np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_RECT)
        m=np.where((m==1)|(m==3),255,0).astype(np.uint8)
        big=cv2.GaussianBlur(cv2.dilate(m,np.ones((25,25),np.uint8)),(21,21),0)[...,None]/255.
        dx=x1-x0+10; sx=x0+dx if x0+2*dx<w else x0-dx
        out[y0:y1,x0:x1]=(out[y0:y1,x0:x1]*(1-big)+im[y0:y1,sx:sx+x1-x0]*big).astype(np.uint8)
        trees.append((x0,y0,x1,y1,roi,m))
    for x0,y0,x1,y1,roi,m in trees if keep else []:
        r=cv2.resize(roi,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); a=cv2.resize(m,(r.shape[1],r.shape[0]),interpolation=cv2.INTER_AREA)[...,None]/255.
        X=(x0+x1)//2-r.shape[1]//2; Y=y1-r.shape[0]-int(15*k)
        reg=out[Y:Y+r.shape[0],X:X+r.shape[1]]; reg[:]=(reg*(1-a)+r*a).astype(np.uint8)
    return out
def grass(a):
    b,g,r=[a[...,i].astype(int) for i in range(3)]
    return np.median(a[(g>r+10)&(g>b+30)&(g>90)],0)
IM={n:load(n) for n in range(1,16)}
IM[5]=small_pines(IM[5],False)
IM[14]=IM[14][:,:IM[14].shape[0]//2]   # ٩:١٦ ← ١:٢ (القص من العشب)
target=np.median([grass(v) for v in IM.values()],0)
for n,v in IM.items(): IM[n]=np.clip(v+(target-grass(v)),0,255).astype(np.uint8)
def cut(err):   # مسار أقل فرق من فوق لتحت
    h,w=err.shape; c=err.copy()
    for y in range(1,h):
        p=c[y-1]; c[y]+=np.minimum(np.minimum(np.r_[1e18,p[:-1]],p),np.r_[p[1:],1e18])
    path=np.zeros(h,int); path[-1]=c[-1].argmin()
    for y in range(h-2,-1,-1):
        x=path[y+1]; lo=max(0,x-1); path[y]=lo+c[y,lo:x+2].argmin()
    return path
N=8*S; M=np.zeros((N+O,N+O,3),np.float32); have=np.zeros((N+O,N+O),bool)
def put(img,col,row,w,h):
    W,H=w*S+O,h*S+O
    t=cv2.resize(img,(W,H),interpolation=cv2.INTER_AREA if img.shape[1]>W else cv2.INTER_LANCZOS4).astype(np.float32)
    x,y=col*S,row*S; reg=M[y:y+H,x:x+W]; hv=have[y:y+H,x:x+W]; use=np.ones((H,W),bool)
    err=((t-reg)**2).sum(2)
    if hv[:,:O].mean()>.5:
        p=cut(np.where(hv[:,:O],err[:,:O],0))
        use[:,:O]&=np.arange(O)[None,:]>=p[:,None]
    if hv[:O,:].mean()>.5:
        p=cut(np.where(hv[:O,:],err[:O,:],0).T)
        use[:O,:]&=np.arange(O)[:,None]>=p[None,:]
    use|=~hv
    a=cv2.GaussianBlur(use.astype(np.float32),(15,15),0); a[~hv]=1
    reg[:]=reg*(1-a[...,None])+t*a[...,None]; hv[:]=True
# (تصميم، عمود، صف، عرض، ارتفاع) مرتبة من فوق يسار
P=[(10,0,0,2,1),(6,2,0,2,1),(6,4,0,2,1),(11,6,0,2,1),
   (8,0,1,2,1),(5,2,1,2,1),(5,4,1,2,1),(9,6,1,2,1),
   (8,0,2,2,1),(5,2,2,2,1),(5,4,2,2,1),(9,6,2,2,1),
   (14,0,3,1,2),(5,1,3,2,1),(5,3,3,2,1),(5,5,3,2,1),(15,7,3,1,2),
   (5,1,4,2,1),(5,3,4,2,1),(5,5,4,2,1),
   (8,0,5,2,1),(5,2,5,2,1),(5,4,5,2,1),(9,6,5,2,1),
   (8,0,6,2,1),(5,2,6,2,1),(5,4,6,2,1),(9,6,6,2,1),
   (12,0,7,2,1),(7,2,7,2,1),(7,4,7,2,1),(13,6,7,2,1)]
for n,c,r,w,h in P: put(IM[n],c,r,w,h)
# قلعة النص: تصميمه الحالي كامل بجباله (مقصوص من المربعات الأربع اللي حولها)
T=768
old=np.vstack([np.hstack([cv2.resize(cv2.imread(f'{ROOT}/gmpr_{c+1+6*r}.webp'),(T,T),interpolation=cv2.INTER_AREA) for c in range(1,5)]) for r in range(1,5)])
x0,x1,y0,y1=724,2392,732,2292
cr=old[y0:y1,x0:x1].astype(np.float32); cr=np.clip(cr+(target-grass(cr.astype(np.uint8))),0,255)
a=np.zeros(cr.shape[:2],np.float32); a[24:-24,24:-24]=1; a=cv2.GaussianBlur(a,(49,49),0)[...,None]
X,Y=2*S+x0,2*S+y0; reg=M[Y:Y+cr.shape[0],X:X+cr.shape[1]]; reg[:]=reg*(1-a)+cr*a
# مسارات السلاسل بإحداثيات المخطط «النجمة ٨ في ٨»
PATHS=[[(700,105),(715,140),(740,195),(745,260),(735,335),(700,355),(680,400),(655,450),(615,478)],
 [(140,432),(200,420),(270,428),(320,460),(370,500),(410,550),(440,600),(430,645),(450,595),(478,562),(520,530),(565,505)],
 [(640,512),(690,530),(750,555),(790,610),(840,640),(890,665),(950,660),(1010,680),(1060,650),(1110,630),(1170,600)],
 [(455,735),(488,780),(540,815),(590,845),(520,818),(450,848),(390,872),(320,900),(280,950),(240,1010),(225,1080),(250,1092)],
 [(780,710),(772,778),(735,812),(690,842),(645,852)],
 [(730,830),(725,900),(748,960),(752,1040),(790,1100),(830,1150),(868,1172)]]
ST=[cv2.imread(f'{D}/jabal{i}.png',-1) for i in (1,2,3)]
for v in ST: v[...,:3]=np.where(v[...,3:]>0,v[...,:3],0)
rng=np.random.default_rng(7); spots=[]
for p in PATHS:
    p=(np.array(p,float)-(24,78))/1199*N
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    n=max(2,int(round(d[-1]/135))+1)
    for k,t in enumerate(np.linspace(0,d[-1],n)):
        x,y=np.interp(t,d,p[:,0]),np.interp(t,d,p[:,1])
        if 3*S-30<x<5*S+30 and 3*S-10<y<5*S+60: continue   # داخل ساحة القلعة
        end=min(t,d[-1]-t)<60
        spots.append((y,x,(.62 if end else .8)+rng.uniform(-.06,.1)))
for i,(y,x,k) in enumerate(sorted(spots)):
    v=cv2.resize(ST[rng.integers(3)],None,fx=k*.92,fy=k*.92,interpolation=cv2.INTER_AREA)
    h,w=v.shape[:2]; X=int(x-w/2); Y=int(y-h*.68); al=v[...,3:]/255.
    X=max(0,min(X,N-w)); Y=max(0,min(Y,N-h)); reg=M[Y:Y+h,X:X+w]
    sh=cv2.GaussianBlur(np.roll(np.roll(v[...,3],14,0),22,1),(31,31),0)[...,None]/255.
    reg[:]=reg*(1-.3*sh); reg[:]=reg*(1-al)+v[...,:3]*al
# أشجار على جوانب السلاسل مثل المخطط
tree=cv2.imread(f'{D}/shajara.png',-1); trs=[]
for p in PATHS:
    p=(np.array(p,float)-(24,78))/1199*N
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    for t in np.arange(200,d[-1],520):
        cx,cy=np.interp(t,d,p[:,0]),np.interp(t,d,p[:,1])
        dx=np.interp(t+40,d,p[:,0])-np.interp(t-40,d,p[:,0]); dy=np.interp(t+40,d,p[:,1])-np.interp(t-40,d,p[:,1])
        l=np.hypot(dx,dy) or 1; side=rng.choice([-1,1])
        for _ in range(int(rng.integers(3,6))):
            x=cx-dy/l*side*190+rng.uniform(-70,70); y=cy+dx/l*side*190+rng.uniform(-60,60)
            if 3*S-80<x<5*S+80 and 3*S-80<y<5*S+120: continue
            trs.append((y,x,rng.uniform(.5,.68)))
for y,x,k in sorted(trs):
    v=cv2.resize(tree,None,fx=k,fy=k,interpolation=cv2.INTER_AREA); h,w=v.shape[:2]
    X=int(x-w/2); Y=int(y-h); al=v[...,3:]/255.
    if X<0 or Y<0 or X+w>N or Y+h>N or v.shape[0]<2: continue
    reg=M[Y:Y+h,X:X+w]
    if np.percentile(cv2.cvtColor(reg[int(h*.6):].astype(np.uint8),cv2.COLOR_BGR2HSV)[...,1],25)<110: continue   # فوق جبل
    reg[:]=reg*(1-al)+v[...,:3]*al
full=M[:N,:N].astype(np.uint8)
out=sys.argv[1] if len(sys.argv)>1 else D+'/kamila.jpg'
cv2.imwrite(out,cv2.resize(full,(2400,int(2400*.707)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,92])
