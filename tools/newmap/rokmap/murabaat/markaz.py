# ٢٢ ديسمبر: ساحة قلعة الظلام — جبال مربعة حول القلعة بأربع بوابات، مركبة من جبال الخريطة المرسومة نفسها
# الإحداثيات بوحدة الخريطة (١٠٠٠). يشتغل على الخريطة الكاملة بعد islah
import os,numpy as np,cv2
DIR=os.path.dirname(os.path.abspath(__file__))+'/'
C=500;L=146;GAP=15            # نص ضلع المربع، ونص عرض البوابة
GRASS=[(265,370,348,560),(410,640,620,712),(445,765,585,830),(432,515,580,580),(500,95,640,205),(262,560,340,620)]
def apply(M,step):
  s=step*6/1000.;rng=np.random.default_rng(7);A=M.copy();P=lambda v:int(round(v*s))
  crop=lambda x0,y0,x1,y1:A[P(y0):P(y0)+P(y1-y0),P(x0):P(x0)+P(x1-x0)]
  def feats(I):                                   # صخر + شجر (بدون عشب وتراب)
    h=cv2.cvtColor(I,cv2.COLOR_RGB2HSV);S,V=h[...,1],h[...,2]
    lum=cv2.GaussianBlur(V,(0,0),4);rock=((S<78)&(V>45));dark=(lum<72)
    m=((rock|dark)*255).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7),np.uint8));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
    n,lab,st,_=cv2.connectedComponentsWithStats(m)
    for k in range(1,n):
      if st[k,4]<500:m[lab==k]=0
    return m
  def road_m(I):                                  # الطرق الترابية الكبيرة بس (مو بقع التراب)
    h=cv2.cvtColor(cv2.GaussianBlur(I,(0,0),3),cv2.COLOR_RGB2HSV);m=((h[...,0]>8)&(h[...,0]<24)&(h[...,1]>60)&(h[...,2]>120)).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((11,11),np.uint8));n,lab,st,_=cv2.connectedComponentsWithStats(m);o=np.zeros_like(m)
    for k in range(1,n):
      if st[k,4]>9000:o[lab==k]=255
    return o,0,0,0
  def low(I,sg=75,m=None):
    q=8;h,w=I.shape[:2];J=cv2.resize(I,(w//q,h//q),interpolation=cv2.INTER_AREA).astype(np.float32)
    if m is None:B=cv2.GaussianBlur(J,(0,0),sg/q)
    else:
      k=cv2.resize(m,(w//q,h//q),interpolation=cv2.INTER_AREA).astype(np.float32);B=cv2.GaussianBlur(J*k[...,None],(0,0),sg/q)/(cv2.GaussianBlur(k,(0,0),sg/q)[...,None]+1e-3)
    return cv2.resize(B,(w,h),interpolation=cv2.INTER_CUBIC)
  # ١) أرضية العشب
  X0,Y0,X1,Y1=306,292,742,700;W,H=P(X1-X0),P(Y1-Y0);ox,oy=P(X0),P(Y0)
  Hi=np.zeros((H,W,3),np.float32);src=[]
  for g in GRASS:
    G=crop(*g);bad=cv2.dilate(feats(G),np.ones((15,15),np.uint8));r,_,_,_=road_m(G);src.append((G.astype(np.float32)-low(G),cv2.integral(((bad>0)|(r>0)).astype(np.uint8))))
  yy,xx=np.mgrid[0:P(58),0:P(58)].astype(np.float32);R=P(29);ang=np.arctan2(yy-R,xx-R);rr=np.hypot(yy-R,xx-R)
  pts=[(x+rng.uniform(-7,7),y+rng.uniform(-7,7)) for y in np.arange(-10,Y1-Y0+30,27) for x in np.arange(-10,X1-X0+30,27)];rng.shuffle(pts)
  Hi[:]=0
  for (x,y) in pts:
    n=P(58);best=None
    for _ in range(60):                            # مربع عشب نظيف: بدون صخر ولا شجر ولا طريق
      G,Z=src[rng.choice(len(src),p=[.2,.25,.15,.2,.05,.15])];a=rng.integers(0,G.shape[0]-n);b=rng.integers(0,G.shape[1]-n);e=Z[a+n,b+n]-Z[a,b+n]-Z[a+n,b]+Z[a,b]
      if best is None or e<best[0]:best=(e,G[a:a+n,b:b+n])
      if e==0:break
    T=best[1]
    if rng.random()<.5:T=T[:,::-1]
    rad=R*(.82+sum(.05*np.sin(k*ang+rng.uniform(0,6.3)) for k in (2,3,5,9)));m=np.clip((rad-rr)/34+.5,0,1)[...,None]
    cx,cy=P(x)-R,P(y)-R;u0,v0=max(0,cx),max(0,cy);u1,v1=min(W,cx+n),min(H,cy+n)
    if u1<=u0 or v1<=v0:continue
    mm=m[v0-cy:v1-cy,u0-cx:u1-cx];Hi[v0:v1,u0:u1]=Hi[v0:v1,u0:u1]*(1-mm)+T[v0-cy:v1-cy,u0-cx:u1-cx]*mm
  base=crop(X0,Y0,X1,Y1);fm=feats(base);gm=255-cv2.dilate(fm,np.ones((25,25),np.uint8))
  Lo=low(base,420,gm)                              # نفس إضاءة المكان بدون الجبال
  mean=np.median(Lo.reshape(-1,3),0);Lo=mean+(Lo-mean)*.8
  new=Lo+Hi
  # حدود المنطقة اللي تتبدل
  mk=np.zeros((H,W),np.float32)
  poly=np.array([(338,306),(600,306),(694,316),(694,392),(676,400),(676,628),(688,630),(688,649),(658,650),(640,668),(560,668),(400,668),(385,680),(347,680),(346,668),(322,668),(322,650),(334,646),(334,480),(338,470)],np.float32)
  cv2.fillPoly(mk,[np.round((poly-[X0,Y0])*s).astype(np.int32)],1.);k=P(3);mk=cv2.GaussianBlur(mk,(0,0),k)[...,None]
  O=base*(1-mk)+new*mk
  def lay(x0,y0,x1,y1,dx,dy,flip=False,cut=None,road=False,fe=9,tree=False):   # يحط قطعة من الخريطة: الزاوية (x0,y0) تروح (dx,dy)
    S=crop(x0,y0,x1,y1);h,w=S.shape[:2]
    if road:
      m=cv2.GaussianBlur(cv2.dilate(road_m(S)[0],np.ones((13,13),np.uint8)),(0,0),6).astype(np.float32)/255
      q=np.zeros((h,w),np.float32);b=P(3);q[b:-b,b:-b]=1;m=m*cv2.GaussianBlur(q,(0,0),P(1.2))
    else:
      f=feats(S)
      if tree:h_=cv2.cvtColor(cv2.GaussianBlur(S,(0,0),2),cv2.COLOR_RGB2HSV);f=((h_[...,2]<92)&(h_[...,1]>75)).astype(np.uint8)*255;f=cv2.morphologyEx(f,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
      if cut is not None:
        q=np.zeros((h,w),np.uint8);cv2.fillPoly(q,[np.round((np.array(cut,np.float32)-[x0,y0])*s).astype(np.int32)],255);f=cv2.bitwise_and(f,q)
        n,lab,st,_=cv2.connectedComponentsWithStats(f)
        for z in range(1,n):
          if st[z,4]<3500:f[lab==z]=0
      m=cv2.GaussianBlur(cv2.dilate(f,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5) if tree else (17,17))),(0,0),2 if tree else fe*.6).astype(np.float32)/255
    q=np.zeros((h,w),np.float32);b=P(1);q[b:-b,b:-b]=1;m=m*cv2.GaussianBlur(q,(0,0),P(.45))   # بدون حافة قص
    if flip:S=S[:,::-1];m=m[:,::-1]
    a,b=P(dx)-ox,P(dy)-oy;u0,v0=max(0,a),max(0,b);u1,v1=min(W,a+w),min(H,b+h);D=O[v0:v1,u0:u1];T=S[v0-b:v1-b,u0-a:u1-a].astype(np.float32);m=m[v0-b:v1-b,u0-a:u1-a,None]
    O[v0:v1,u0:u1]=D*(1-m)+T*m
  # رسم جيمني (تصميمه): sNN.jpg لكل زاوية، ويحل محل جبالي المؤقتة في زاويته
  have=[n for n in (15,16,21,22) if os.path.exists(DIR+f's{n}.jpg')]
  for a_,k_ in LAYERS:
    cx,cy=a_[4]+(a_[2]-a_[0])/2,a_[5]+(a_[3]-a_[1])/2;tip=(cx,cy) in TIPS
    if not tip:
      if k_.get('road'):qs=[q for q,(x,y) in QC.items() if (abs(cx-C)<9 or (cx<C)==(x<C)) and (abs(cy-C)<9 or (cy<C)==(y<C))]
      else:qs=[15+(cx>C)+6*(cy>C)]
      if any(q in have for q in qs):continue
    lay(*a_,**k_)
  U=1000/6;mg=U*.12
  for n in have:
    I=cv2.cvtColor(cv2.imread(DIR+f's{n}.jpg'),cv2.COLOR_BGR2RGB);i,j=(n-1)%6,(n-1)//6;x0,y0=i*U-mg,j*U-mg;w=P(U+2*mg)
    I=cv2.resize(I,(w,w),interpolation=cv2.INTER_AREA if I.shape[0]>w else cv2.INTER_CUBIC).astype(np.float32);z=(np.arange(w)+.5)/s
    def ramp(o,first,nb):                            # برا الساحة يدخل بسرعة عند الطرف، وبين الزوايا نص بنص
      v=o+z;return np.clip((v-(o+1.5))/8,0,1)*(np.clip((C+9-v)/18,0,1) if nb in have else np.clip((C+18.5-v)/8,0,1)) if first else (np.clip((v-(C-9))/18,0,1) if nb in have else np.clip((v-(C-18.5))/8,0,1))*np.clip((o+U+2*mg-1.5-v)/8,0,1)
    m=(ramp(y0,j==2,n+6 if j==2 else n-6)[:,None]*ramp(x0,i==2,n+1 if i==2 else n-1)[None,:])[...,None].astype(np.float32)
    a,b=P(x0)-ox,P(y0)-oy;O[b:b+w,a:a+w]=O[b:b+w,a:a+w]*(1-m)+I*m
  M[oy:oy+H,ox:ox+W]=O.clip(0,255).astype(np.uint8)
lo,hi=C-L,C+L
K=lambda *a,**k:(a,k)
B=[(284,908),(418,908),(418,978),(384,978),(384,947),(284,947)]            # زاوية فوق
A_=[(787,541),(798,535),(812,541),(813,583),(912,583),(912,619),(803,619),(797,613),(792.5,604),(790,585),(787,580)]  # زاوية تحت
DB=[(234,636.5),(242,643),(252,648),(252,680),(212,680),(212,652),(223,645)]
LAYERS=[
 # طرق البوابات
 K(484,743,544,803,C-30,lo-30,road=True),K(484,743,544,803,C-30,hi-30,road=True),
 K(204,486,264,546,lo-30,C-30,road=True),K(204,486,264,546,hi-30,C-30,road=True),
 # أطراف الجبال القديمة اللي برا المربع: قمة طبيعية بدل القص
 K(212,519,252,562,333.6-20,650,cut=[(212,519),(252,519),(252,546),(243,546),(234,556),(230,556),(222,543),(212,543)]),K(212,519,252,585,704-20,318,cut=[(212,519),(252,519),(252,566),(244,572),(236,584),(231,584),(224,570),(212,574)]),
 # الضلع اللي فوق
 K(806,908,848,950,485-37,lo-934+908,cut=[(808,908),(848,908),(848,950),(824,950),(824,940),(808,936)]),
 K(690,908,732,950,C+GAP-5,lo-934+908,cut=[(690,908),(729,908),(729,950),(690,950)]),
 # الأضلاع اليسار واليمين
 K(212,519,252,612,lo-20,376),K(212,519,252,612,hi-20,376,True),
 K(212,634,252,680,lo-20,634-188,cut=DB),K(212,634,252,680,hi-20,634-188,True,cut=DB),
 K(284,908,418,980,hi-114,333,cut=B),K(284,908,418,980,lo-20,333,True,cut=B),
 K(212,519,252,612,lo-20,511),K(212,519,252,612,hi-20,511,True),
 # الضلع اللي تحت
 K(372,712,414,752,485-36,hi-733+712,cut=[(374,712),(414,712),(414,752),(374,752)]),
 K(372,712,414,752,C+GAP-6,hi-733+712,True,cut=[(374,712),(414,712),(414,752),(374,752)]),
 K(783,533,912,619,lo-15,578,cut=A_),K(783,533,912,619,hi-114,578,True,cut=A_),
 # شجر عند الزاويتين تحت
 K(211,523,223,539.5,lo-15,630,tree=True),K(211,523,223,539.5,lo-9,640,tree=True),
 K(211,523,223,539.5,hi+3,630,True,tree=True),K(211,523,223,539.5,hi-3,640,True,tree=True),
]
TIPS=[(a[4]+(a[2]-a[0])/2,a[5]+(a[3]-a[1])/2) for a,_ in LAYERS[4:6]]
QC={15:(400,400),16:(600,400),21:(400,600),22:(600,600)}
