# إصلاح تحت اليمين: وصل الطرق المقطوعة + جبل كامل مكان المقصوص
C=lambda x,y:(7200+2*x,6600+2*y)
# مقطع الطريق من طريق موجود
def profile():
    P=[]
    for x in range(100,200,4):
        fx,fy=C(x,0); col=full[8550:8850,fx].astype(np.float32)
        r=(col[:,2]>col[:,1]+8)&(col[:,2]>165)
        idx=np.where(r)[0]
        if len(idx)>30:
            c=int(np.median(idx))+8550
            P.append(full[c-60:c+61,fx].astype(np.float32))
    P=np.median(np.array(P),0); return (P[60:]+P[60::-1])/2, len(P)
prof,_=profile()
def spline(pts,n=60):
    p=np.array([C(*q) for q in pts],float); p=np.vstack([p[0],p,p[-1]]); out=[]
    for i in range(1,len(p)-2):
        t=np.linspace(0,1,n)[:,None]; a,b,c,d=p[i-1],p[i],p[i+1],p[i+2]
        out.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.vstack(out).astype(np.int32)
box=(slice(7700,8800),slice(7500,8900))
line=np.full(full.shape[:2],255,np.uint8)
for pts in ([(724,728),(704,765),(655,815),(570,865),(475,912),(385,950),(300,985),(255,1000)],
            [(268,668),(318,695),(365,750),(405,835),(440,900),(490,908)]):
    cv2.polylines(line,[spline(pts)],False,0,2)
d=cv2.distanceTransform(line[box],cv2.DIST_L2,5)
rng=np.random.default_rng(3)
nz=cv2.GaussianBlur(rng.standard_normal(d.shape).astype(np.float32),(0,0),5)*40
dd=np.clip(d+nz,0,60)
col=np.stack([np.interp(dd,np.arange(61),prof[:,j]) for j in range(3)],-1).astype(np.float32)
col+=(cv2.GaussianBlur(rng.standard_normal(d.shape).astype(np.float32),(0,0),2)*14)[...,None]
al=np.clip((44-dd)/14,0,1)[...,None]
full[box]=np.clip(full[box]*(1-al)+col*al,0,255).astype(np.uint8)
# جبل كامل (قمتين منسوختين من المربع 35) فوق القاعدة المقصوصة
poly=np.array([(215,425),(270,385),(330,345),(400,295),(460,248),(525,305),(580,262),(665,190),(712,222),(742,245),(800,262),(815,330),(860,380),(875,420),(835,432),(822,466),(760,522),(680,580),(600,615),(540,645),(470,625),(410,622),(345,602),(330,555),(275,495)])
bx,by=poly.min(0); W,H=poly.max(0)-poly.min(0)+1
sp=full[7500+by:7500+by+H,6200+bx:6200+bx+W].astype(np.float32)
a=np.zeros((H,W),np.uint8); cv2.fillPoly(a,[poly-(bx,by)],255)
x0,y0=C(250,570)
reg=full[y0:y0+H+80,x0:x0+W+160].astype(np.float32)
sh=np.zeros(reg.shape[:2],np.float32); sh[22:22+H,75:75+W]=a/255
sh=(cv2.GaussianBlur(sh,(0,0),8)*.45)[...,None]
reg=reg*(1-sh)+np.array([70,75,45])*sh
al=cv2.GaussianBlur(a,(0,0),3).astype(np.float32)/255
al*=np.clip((H-np.arange(H))/40,0,1)[:,None]
al=al[...,None]
reg[:H,:W]=reg[:H,:W]*(1-al)+sp*al
full[y0:y0+H+80,x0:x0+W+160]=np.clip(reg,0,255).astype(np.uint8)
