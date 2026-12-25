# المربعات 1–6: عشب ونهر بنفس لون الباقي + تبديل الشجر الكرتوني (كشف تلقائي)
import cv2, numpy as np, random
ref=cv2.imread('ref_kamil.jpg'); ref2=cv2.imread('/mnt/user-data/outputs/مرجع الأسلوب بدون نهر.jpg')
src=open('shajar.py').read(); exec(src[src.index('def sprite'):src.index('def poly')])
R=lambda p:cv2.resize(cv2.imread(p),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
lab_=lambda x:cv2.cvtColor(x,cv2.COLOR_BGR2LAB).astype(np.float32)
hsv_=lambda x:[c.astype(int) for c in cv2.split(cv2.cvtColor(x,cv2.COLOR_BGR2HSV))]
k3=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
def big(m,a):
    n,l,st,_=cv2.connectedComponentsWithStats(m)
    return np.where(np.isin(l,[i for i in range(1,n) if st[i,4]>a]),255,0).astype(np.uint8)
def water_of(x,vmax=256):
    h,s,v=hsv_(x)
    m=((h>92)&(h<120)&(s>80)&(v<vmax)).astype(np.uint8)*255
    return big(cv2.morphologyEx(m,cv2.MORPH_OPEN,k3(5)),15000)
r8=R('jadid/p08_t.jpg'); wt=lab_(r8)[water_of(r8)>0]; wm,wsd=wt.mean(0),wt.std(0)
r12=R('jadid/p12_t.jpg'); h,s,v=hsv_(r12); gt=np.median(lab_(r12)[(h>27)&(h<90)&(s>40)&(v>135)],axis=0)
for n in range(1,7):
    random.seed(n); im=R(f'jadid/p{n:02d}.jpg'); h,s,v=hsv_(im); L=lab_(im)
    water=water_of(im)
    rock=((h>104)&(h<175)&(s>25)&(water==0)).astype(np.uint8)*255
    rock=big(cv2.morphologyEx(rock,cv2.MORPH_OPEN,k3(7)),8000)
    # الشجر: أخضر غامق/زيتوني بكتل كبيرة
    t=(((h>25)&(h<100)&(v<122))|((h>18)&(h<48)&(s>135)&(v<185))).astype(np.uint8)*255
    t[cv2.dilate(water,k3(11))>0]=0; t[cv2.dilate(rock,k3(15))>0]=0
    t=cv2.morphologyEx(t,cv2.MORPH_OPEN,k3(13))
    t=cv2.morphologyEx(t,cv2.MORPH_CLOSE,k3(31))
    t=big(t,2500)
    if n==1:
        for cx,cy in [(866,1748),(842,1868)]: cv2.circle(t,(cx,cy),55,255,-1)
    nb,lb,st,_=cv2.connectedComponentsWithStats(t)
    for i in range(1,nb):   # شرائط رفيعة (حواف جروف) مو شجر
        x0,y0,w,hh,a=st[i]
        if hh<70 or (w>2.6*hh and a<.45*w*hh): t[lb==i]=0
    # العشب بلون الباقي
    gm=((h>27)&(h<100)&(s>40)&(v>125)&(water==0)).astype(np.float32)
    low=cv2.GaussianBlur(L*gm[...,None],(0,0),90)/(cv2.GaussianBlur(gm,(0,0),90)[...,None]+1e-6)
    fall=(((h>=87)&(h<=118)&(v>135))|((s<60)&(v>175))).astype(np.uint8)*255
    fall=cv2.dilate(big(cv2.morphologyEx(fall,cv2.MORPH_OPEN,k3(5)),4000),k3(15)); fall[:1100]=0
    soft=((h>27)&(h<100)&(v>55)&(water==0)&(fall==0)).astype(np.float32)
    L+=(gt-low)*cv2.GaussianBlur(soft,(0,0),2)[...,None]*.95
    # النهر
    if (water>0).sum()>0:
        w=L[water>0]; m,sd=w.mean(0),w.std(0)
        new=(L-m)*np.clip(wsd/(sd+1e-6),.8,1.3)+wm
        al=cv2.GaussianBlur(cv2.dilate(water,k3(3)),(0,0),1.5).astype(np.float32)[...,None]/255
        L=L*(1-al)+new*al
    base_img=cv2.cvtColor(np.clip(L,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
    # إزالة الشجر القديم مع ظله
    body=cv2.dilate(t,k3(33))
    shift=np.zeros_like(t); M=np.float32([[1,0,38],[0,1,8]]); shift=cv2.warpAffine(t,M,(2048,2048))
    body|=cv2.dilate(shift,k3(21))
    body[cv2.dilate(water,k3(9))>0]=0; body[cv2.dilate(rock,k3(7))>0]=0
    # بقايا الحدود والشجيرات جنب الشجر
    left=(((h>18)&(h<100)&(v<135))|((h>18)&(h<46)&(s>120)&(v<215))).astype(np.uint8)*255
    left[cv2.dilate(body,k3(71))==0]=0
    body|=cv2.dilate(left,k3(9))
    if n==6: cv2.ellipse(body,(1150,1635),(150,110),-25,0,360,255,-1)
    if n==6: cv2.fillPoly(body,[np.array([(1915,1080),(2048,1090),(2048,1200),(1700,1330),(1570,1300)])],255)
    body[cv2.dilate(water,k3(9))>0]=0; body[cv2.dilate(rock,k3(7))>0]=0; body[fall>0]=0
    hh_,ss,vv=hsv_(base_img)
    g=((hh_>27)&(hh_<95)&(vv>135)&(body==0)).astype(np.float32)
    sm=cv2.resize(base_img.astype(np.float32)*g[...,None],(256,256),interpolation=cv2.INTER_AREA); wg=cv2.resize(g,(256,256),interpolation=cv2.INTER_AREA)
    fill=None
    for sg in (40,14,6):
        wa=cv2.GaussianBlur(wg,(0,0),sg); b=cv2.GaussianBlur(sm,(0,0),sg)/(wa[...,None]+1e-9)
        q=np.clip(wa/.25,0,1)[...,None]; fill=b if fill is None else b*q+fill*(1-q)
    fill=cv2.resize(fill.astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
    ii=cv2.integral((g>0).astype(np.uint8))
    best=max((ii[y+256,x+256]-ii[y,x+256]-ii[y+256,x]+ii[y,x],x,y) for y in range(0,1792,32) for x in range(0,1792,32))
    p=base_img[best[2]:best[2]+256,best[1]:best[1]+256].astype(np.float32); det=np.clip(p-cv2.GaussianBlur(p,(0,0),6),-14,14)
    det=np.hstack([det,det[:,::-1]]); det=np.tile(np.vstack([det,det[::-1]]),(4,4,1))
    al=cv2.GaussianBlur(body,(0,0),7).astype(np.float32)[...,None]/255
    out=base_img*(1-al)+np.clip(fill+det,0,255)*al
    # أماكن الشجر الجديد
    T=[]; cover=np.zeros_like(t)
    er=cv2.erode(t,k3(35),borderType=cv2.BORDER_REPLICATE)
    for r,y in enumerate(range(20,2070,70)):
        for x in range((r%2)*43,2090,86):
            X=min(max(x+random.randint(-14,14),0),2047); Y=min(max(y+random.randint(-11,11),0),2047)
            if er[Y,X]:
                T.append((X,Y+55,random.uniform(150,175))); cv2.ellipse(cover,(X,Y),(70,80),0,0,360,255,-1)
    nb,lb,st,_=cv2.connectedComponentsWithStats(t)
    for i in range(1,nb):
        x0,y0,w,hh,a=st[i]
        if not ((lb==i)&(cover>0)).sum()>.3*a:
            m=max(1,round(w/100))
            for j in range(m): T.append((int(x0+w*(j+.5)/m),y0+hh,float(np.clip(hh*1.05,110,175))))
    T=[q for q in T if not water[min(q[1],2047),min(q[0],2047)]]
    sh=np.zeros((2048,2048),np.float32)
    for x,y,H in T: cv2.ellipse(sh,(int(x+H*.27),int(y-H*.03)),(int(H*.36),int(H*.15)),12,0,360,1,-1)
    sh=cv2.GaussianBlur(sh,(0,0),3); sh[water>0]=0; sh=sh[...,None]*.52
    out=out*(1-sh)+np.array([82,70,32])*sh
    for x,y,H in sorted(T,key=lambda q:q[1]):
        oak=random.random()<.1
        c,a=random.choice(oaks if oak else pines)
        k=H/a.shape[0]*(0.85 if oak else 1); wk=k*(1 if oak else 1.12)
        size=(int(c.shape[1]*wk),int(c.shape[0]*k)); c=cv2.resize(c,size,interpolation=cv2.INTER_CUBIC); a=cv2.resize(a,size)
        hh2,W=a.shape; x0,y0=x-W//2,y-hh2+4
        cx0,cy0,cx1,cy1=max(x0,0),max(y0,0),min(x0+W,2048),min(y0+hh2,2048)
        if cx1<=cx0 or cy1<=cy0: continue
        al=a[cy0-y0:cy1-y0,cx0-x0:cx1-x0,None]/255.
        out[cy0:cy1,cx0:cx1]=out[cy0:cy1,cx0:cx1]*(1-al)+c[cy0-y0:cy1-y0,cx0-x0:cx1-x0]*al
    cv2.imwrite(f'jadid/p{n:02d}_t.jpg',out.astype(np.uint8),[1,95])
    cv2.imwrite(f'/tmp/claude-0/s/376963773880/scratchpad/m{n}.png',cv2.resize(t,(640,640)))
    print(n,len(T),flush=True)
t_=[cv2.resize(cv2.imread(f'jadid/p{i:02d}_t.jpg'),(640,640)) for i in range(1,7)]
cv2.imwrite('/tmp/claude-0/s/376963773880/scratchpad/r1new.jpg',np.vstack([np.hstack(t_[:3]),np.hstack(t_[3:])]))
