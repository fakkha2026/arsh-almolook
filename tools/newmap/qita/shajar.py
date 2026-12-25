# يبدل شجر المربع الكرتوني بشجر «مرجع الأسلوب» ويوصل الطرق المقطوعة
import cv2, numpy as np, random
random.seed(7); np.random.seed(7)
im = cv2.resize(cv2.imread('jadid/p07c.jpg'), (2048,2048))
ref = cv2.imread('ref_kamil.jpg'); ref2 = cv2.imread('/mnt/user-data/outputs/مرجع الأسلوب بدون نهر.jpg')

def sprite(src, box, k):
    x0,y0,x1,y1 = box; c = src[y0:y1, x0:x1].copy(); h,w = c.shape[:2]
    m = np.zeros((h,w),np.uint8); b=np.zeros((1,65)); f=b.copy()
    cv2.grabCut(c,m,(4,3,w-8,h-6),b,f,8,cv2.GC_INIT_WITH_RECT)
    a = np.where((m==1)|(m==3),255,0).astype(np.uint8)
    hsv = cv2.cvtColor(c,cv2.COLOR_BGR2HSV)
    a[(hsv[:,:,0]>84)&(hsv[:,:,0]<105)] = 0          # العشب والظل
    a = cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,l,st,_ = cv2.connectedComponentsWithStats(a)
    a = np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8)
    cnt,_=cv2.findContours(a,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); a=np.zeros_like(a); cv2.drawContours(a,cnt,-1,255,-1)
    ys,xs = np.nonzero(a); c=c[ys.min():ys.max()+1, xs.min():xs.max()+1]; a=a[ys.min():ys.max()+1, xs.min():xs.max()+1]
    size=(int(c.shape[1]*k), int(c.shape[0]*k))
    return cv2.resize(c,size,interpolation=cv2.INTER_CUBIC), cv2.GaussianBlur(cv2.resize(a,size),(3,3),0)
pines=[sprite(ref,(228,695,316,845),1.12), sprite(ref,(134,610,216,752),1.12), sprite(ref,(36,556,124,698),1.12)]
oaks=[sprite(ref2,(806,74,900,182),1.35), sprite(ref2,(104,92,190,192),1.35)]

def poly(pts):
    m=np.zeros((2048,2048),np.uint8); cv2.fillPoly(m,[np.array(pts)],255); return m
F1=[(0,0),(310,0),(315,130),(420,125),(530,210),(620,320),(690,380),(670,480),(560,480),(545,560),(450,570),(410,530),(400,640),(480,660),(490,720),(560,690),(640,830),(705,975),(640,1010),(650,1100),(520,1110),(470,1000),(480,945),(380,975),(250,930),(105,870),(95,760),(0,745)]
F2=[(0,1500),(45,1390),(185,1370),(250,1520),(330,1420),(410,1470),(425,1545),(610,1545),(670,1550),(720,1680),(755,1800),(740,1860),(660,1945),(570,1950),(535,2048),(0,2048)]
F3=[(1130,1850),(1190,1750),(1190,1640),(1250,1700),(1260,1840),(1345,1840),(1300,1900),(1290,2048),(1120,2048),(1055,1900)]
F4=[(1925,1600),(1985,1500),(2048,1560),(2048,1850),(1900,1830),(1815,1680),(1890,1650)]
solo=[(745,135,900,285),(740,270,890,385),(1055,1205,1230,1385)]
mask=np.zeros((2048,2048),np.uint8)
S=lambda p:[(int(x*1.06),int(y*1.06)) for x,y in p]
F3,F4=S(F3),S(F4)
solo=[(int(a*1.06)-20,int(b*1.06)-20,int(c*1.06)+20,int(d*1.06)+20) for a,b,c,d in solo]
F1=F1
for p in (F1,F2,F3,F4): mask|=poly(p)
extra=solo+[(625,180,765,360),(610,390,790,520),(490,530,640,615),(660,1720,830,1975),(1110,1760,1270,2048),(1150,1690,1290,1900),(1915,1570,2048,1770)]
for x0,y0,x1,y1 in extra: cv2.ellipse(mask,((x0+x1)//2,(y0+y1)//2),((x1-x0)//2+8,(y1-y0)//2+8),0,0,360,255,-1)
mask=cv2.dilate(mask,np.ones((41,41),np.uint8))
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); hue=hsv[:,:,0].astype(int)
water=((hue>90)&(hue<110)&(hsv[:,:,2]>130)&(hsv[:,:,1]>100)).astype(np.uint8)*255
mask[cv2.dilate(water,np.ones((9,9),np.uint8))>0]=0
# لا تلمس الرمل والطرق والجبال
sand=((hue>8)&(hue<27)&(hsv[:,:,2]>160)).astype(np.uint8)*255
rock=((hue>104)&(hue<170)&(hsv[:,:,1]>25)).astype(np.uint8)*255
rock=cv2.morphologyEx(rock,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(rock); rock=np.where(np.isin(l,[i for i in range(1,n) if st[i,4]>8000]),255,0).astype(np.uint8)
keep=cv2.dilate(sand,np.ones((7,7),np.uint8))|cv2.dilate(rock,np.ones((15,15),np.uint8))|cv2.dilate(water,np.ones((9,9),np.uint8))
mask[keep>0]=0

# عشب نظيف مكان الشجر
g=((hue>65)&(hue<92)&(hsv[:,:,2]>135)&(mask==0)).astype(np.float32)
s=cv2.resize(im.astype(np.float32)*g[...,None],(128,128),interpolation=cv2.INTER_AREA)
w=cv2.resize(g,(128,128),interpolation=cv2.INTER_AREA)
wa=cv2.GaussianBlur(w,(0,0),6); base=cv2.GaussianBlur(s,(0,0),6)/(wa[...,None]+1e-6)
far=cv2.GaussianBlur(s,(0,0),30)/(cv2.GaussianBlur(w,(0,0),30)[...,None]+1e-9)
t=np.clip(wa/.3,0,1)[...,None]; base=(base*t+far*(1-t)).astype(np.float32)
base=cv2.resize(base,(2048,2048),interpolation=cv2.INTER_CUBIC)
patch=im[450:790,1250:1400].astype(np.float32)   # نسيج العشب
det=patch-cv2.GaussianBlur(patch,(0,0),8)
det=np.tile(np.hstack([det,det[:,::-1]]),(7,8,1))[:2048,:2048]
grass=np.clip(base+det*.6,0,255)
soft=cv2.GaussianBlur(mask,(0,0),16).astype(np.float32)[...,None]/255
soft[keep>0]=0
out=im*(1-soft)+grass*soft

# وصل الطرق المقطوعة فوق
def bez(p0,p1,p2,n=200):
    t=np.linspace(0,1,n)[:,None]
    return ((1-t)**2*p0+2*(1-t)*t*p1+t**2*p2).astype(np.int32)
rm=np.zeros((2048,2048),np.uint8)
J=(1461,189)
for a,c in [((1290,200),(1378,214)),((1372,252),(1405,210)),((1555,250),(1512,208))]:
    cv2.polylines(rm,[bez(np.array(a),np.array(c),np.array(J))],False,255,58,cv2.LINE_AA)
cv2.polylines(rm,[bez(np.array(J),np.array((1484,95)),np.array((1452,-20)))],False,255,52,cv2.LINE_AA)
road=out[330:430,1070:1180]; road=road[(road[:,:,2]>190)&(road[:,:,1]>150)]
col=np.median(road,axis=0)
nz=cv2.GaussianBlur(np.random.randn(2048,2048).astype(np.float32),(0,0),4)*55
ra=cv2.GaussianBlur(rm.astype(np.float32)+nz*6*(rm>0),(0,0),4)/255
ra=np.clip(ra,0,1)[...,None]
rd=np.zeros((2048,2048),np.float32)+col.mean()*0
ln=np.zeros((2048,2048),np.float32)
for a,c,b in [((1290,200),(1378,214),J),((1372,252),(1405,210),J),((1555,250),(1512,208),J),(J,(1484,95),(1452,-20))][:0]:
    p=bez(np.array(a),np.array(c),np.array(b))
    for off,v,th in [(-6,-7,4),(5,6,6)]:
        cv2.polylines(ln,[p+np.array([off,off//2])],False,v,th,cv2.LINE_AA)
tex=cv2.GaussianBlur(ln,(0,0),1.5)+nz*.4
edge=np.clip(1-np.abs(ra[...,0]-.45)*3,0,1)
out=out*(1-ra)+np.clip(col+tex[...,None],0,255)*ra
out=out*(1-edge[...,None]*.22)+np.array([70,120,160])*edge[...,None]*.22

# الشجر
cv2.imwrite('/tmp/claude-0/s/376963773880/scratchpad/sp.png',np.hstack([np.pad(np.where(a[...,None]>128,c,255),((0,260-a.shape[0]),(0,200-a.shape[1]),(0,0)),constant_values=255) for c,a in pines+oaks]).astype(np.uint8))
trees=[]
def inside(m,x,y): return 0<=x<2048 and 0<=y<2048 and m[y,x]>0
for p,dx,dy in [(F1,90,72),(F2,90,72),(F3,92,96),(F4,85,85)]:
    m=cv2.erode(poly(p),np.ones((45,45),np.uint8),borderType=cv2.BORDER_REPLICATE)
    for r,y in enumerate(range(40,2150,dy)):
        for x in range((r%2)*dx//2,2100,dx):
            X=x+random.randint(-15,15); Y=y+random.randint(-13,13)
            if inside(m,min(X,2047),min(Y,2047)): trees.append((X,Y+30,random.choice(pines),random.uniform(.9,1.08)))
trees.append((690,338,pines[0],1.0))
oakpos=[(290,915),(385,955),(470,915),(330,830),(410,810),(565,1085),(215,215),(190,300),(867,273),(1185,1418),(330,1980)]
for x,y in oakpos:
    trees=[t for t in trees if not (abs(t[0]-x)<65 and abs(t[1]-y)<75)]
    trees.append((x,y,random.choice(oaks),random.uniform(.95,1.1)))
trees.append((843,371,oaks[1],.75))
trees=[t for t in trees if not inside(water,min(t[0],2047),min(t[1],2047))]

sh=np.zeros((2048,2048),np.float32)
for x,y,_,k in trees:
    cv2.ellipse(sh,(int(x+40*k),int(y-4)),(int(55*k),int(22*k)),12,0,360,1,-1)
sh=cv2.GaussianBlur(sh,(0,0),3)[...,None]*.55
out=out*(1-sh)+np.array([82,70,32])*sh
for x,y,(c,a),k in sorted(trees,key=lambda t:t[1]):
    c=cv2.resize(c,None,fx=k,fy=k); a=cv2.resize(a,(c.shape[1],c.shape[0]))
    h,w=a.shape; x0,y0=x-w//2,y-h
    cx0,cy0,cx1,cy1=max(x0,0),max(y0,0),min(x0+w,2048),min(y0+h,2048)
    if cx1<=cx0 or cy1<=cy0: continue
    al=a[cy0-y0:cy1-y0,cx0-x0:cx1-x0,None]/255.
    out[cy0:cy1,cx0:cx1]=out[cy0:cy1,cx0:cx1]*(1-al)+c[cy0-y0:cy1-y0,cx0-x0:cx1-x0]*al
out=out.astype(np.uint8)
cv2.imwrite('jadid/p07d.jpg',out,[1,95])
lab=lambda i,t: cv2.putText(i,t,(30,70),0,2,(255,255,255),5)
a=cv2.resize(im,(1200,1200)); b=cv2.resize(out,(1200,1200))
cv2.imwrite('/mnt/user-data/outputs/المربع 7 قبل وبعد.jpg',np.hstack([b,np.full((1200,20,3),255,np.uint8),a]),[1,93])
print(len(trees))
