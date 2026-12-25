# يركب تصاميم النجمة ١٥ على خريطة ٨×٨ (قصّة أقل فرق بين القطع + توحيد لون العشب)
# الاستعمال: python3 rakkib.py [مخرج.jpg]
import os,sys,numpy as np,cv2
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); ROOT=D+'/../../..'
S,O=768,96
def load(n): return cv2.imread(f'{D}/{n:02d}.jpg')
def small_pines(im):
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
    for x0,y0,x1,y1,roi,m in trees:
        r=cv2.resize(roi,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); a=cv2.resize(m,(r.shape[1],r.shape[0]),interpolation=cv2.INTER_AREA)[...,None]/255.
        X=(x0+x1)//2-r.shape[1]//2; Y=y1-r.shape[0]-int(15*k)
        reg=out[Y:Y+r.shape[0],X:X+r.shape[1]]; reg[:]=(reg*(1-a)+r*a).astype(np.uint8)
    return out
def grass(a):
    b,g,r=[a[...,i].astype(int) for i in range(3)]
    return np.median(a[(g>r+10)&(g>b+30)&(g>90)],0)
IM={n:load(n) for n in range(1,16)}
IM[5]=small_pines(IM[5])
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
   (8,0,1,2,1),(5,2,1,2,1),(3,4,1,2,1),(9,6,1,2,1),
   (8,0,2,2,1),(1,2,2,2,1),(2,4,2,2,1),(9,6,2,2,1),
   (14,0,3,1,2),(1,1,3,2,1),(5,3,3,2,1),(5,3,4,2,1),(4,5,3,2,1),(15,7,3,1,2),
   (5,1,4,2,1),(5,5,4,2,1),
   (8,0,5,2,1),(2,2,5,2,1),(3,4,5,2,1),(9,6,5,2,1),
   (8,0,6,2,1),(5,2,6,2,1),(1,4,6,2,1),(9,6,6,2,1),
   (12,0,7,2,1),(7,2,7,2,1),(7,4,7,2,1),(13,6,7,2,1)]
for n,c,r,w,h in P: put(IM[n],c,r,w,h)
# قلعة النص: تصميمه الحالي كامل بجباله (مقصوص من المربعات الأربع اللي حولها)
T=768
old=np.vstack([np.hstack([cv2.resize(cv2.imread(f'{ROOT}/gmpr_{c+1+6*r}.webp'),(T,T),interpolation=cv2.INTER_AREA) for c in range(1,5)]) for r in range(1,5)])
x0,x1,y0,y1=724,2392,732,2292
cr=old[y0:y1,x0:x1].astype(np.float32); cr=np.clip(cr+(target-grass(cr.astype(np.uint8))),0,255)
a=np.zeros(cr.shape[:2],np.float32); a[24:-24,24:-24]=1; a=cv2.GaussianBlur(a,(49,49),0)[...,None]
X,Y=2*S+x0,2*S+y0; reg=M[Y:Y+cr.shape[0],X:X+cr.shape[1]]; reg[:]=reg*(1-a)+cr*a
full=M[:N,:N].astype(np.uint8)
out=sys.argv[1] if len(sys.argv)>1 else D+'/kamila.jpg'
cv2.imwrite(out,cv2.resize(full,(2400,int(2400*.707)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,92])
