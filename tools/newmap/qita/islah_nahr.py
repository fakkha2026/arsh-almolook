# ٢٦ ديسمبر: النهر الزايد المقطوع فوق (مو بالمخطط) — ينشال ويتعبى عشب وينوصل الطريق. يشتغل على full
import cv2, numpy as np
def _nahr(full):
    O=np.array((5300,0)); H,W=1600,1800
    reg=full[0:H,5300:5300+W].copy()
    P=lambda q:(np.array(q)*2).astype(np.int32)
    river=[(462,56),(415,66),(396,90),(403,112),(413,126),(400,140),(372,155),(340,176),(336,202),(352,220),(394,240),(414,258),(420,276),(408,293),(384,310),(350,328),(308,344),(282,364),(256,388),(252,434),(272,460),(294,476),(298,500),(320,522),(368,540),(402,546),(400,566),(425,580),(455,580),(485,520),(480,495),(462,482),(432,470),(394,458),(368,444),(354,426),(338,408),(344,398),(366,384),(406,368),(440,352),(480,320),(500,292),(498,252),(478,224),(452,208),(420,188),(410,178),(414,166),(428,153),(450,134),(466,116),(470,100),(458,84),(455,74),(470,60)]
    road=[(318,570),(380,545),(410,520),(485,520),(520,570),(545,590),(545,648),(318,648)]
    m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[P(river)],255); cv2.fillPoly(m,[P(road)],255)
    hsv=cv2.cvtColor(reg,cv2.COLOR_BGR2HSV); h,s,v=cv2.split(hsv)
    tr=((h>=33)&(h<=85)&(v<128)&(s>75)).astype(np.uint8)*255
    tr=cv2.morphologyEx(tr,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    tr=cv2.morphologyEx(tr,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    tr[1040:]=0; tr[940:1180,760:980]=0
    n,l,st,_=cv2.connectedComponentsWithStats(tr); k=st[:,4]>900; k[0]=False; tr=k[l].astype(np.uint8)*255
    m[cv2.dilate(tr,np.ones((3,3),np.uint8))>0]=0
    # عشب: لون ناعم من حوالين المكان + تفاصيل من عشب نظيف
    bad=cv2.dilate(m,np.ones((31,31),np.uint8))
    hh=h.astype(int)
    grass=((hh>=30)&(hh<=50)&(v>120)&(s>90)&(bad==0)).astype(np.float32)
    f=reg.astype(np.float32)
    low=cv2.GaussianBlur(f*grass[...,None],(0,0),45)/(cv2.GaussianBlur(grass,(0,0),45)[...,None]+1e-6)
    T=192
    gi=cv2.integral((grass>0).astype(np.uint8))
    cands=[]
    for y in range(0,H-T,24):
        for x in range(0,W-T,24):
            if (gi[y+T,x+T]-gi[y,x+T]-gi[y+T,x]+gi[y,x])>T*T*.985: cands.append((y,x))
    rng=np.random.default_rng(5)
    acc=np.zeros_like(f); ws=np.zeros((H,W,1),np.float32); w=np.outer(np.hanning(T),np.hanning(T)).astype(np.float32)[...,None]+1e-4
    for y in range(-T//2,H,T//2):
        for x in range(-T//2,W,T//2):
            cy,cx=cands[rng.integers(len(cands))]
            pt=f[cy:cy+T,cx:cx+T]; pt=pt-cv2.GaussianBlur(pt,(0,0),25)
            y0,x0=max(y,0),max(x,0); y1,x1=min(y+T,H),min(x+T,W)
            if y1<=y0 or x1<=x0: continue
            acc[y0:y1,x0:x1]+=(pt*w)[y0-y:y1-y,x0-x:x1-x]; ws[y0:y1,x0:x1]+=w[y0-y:y1-y,x0-x:x1-x]
    fill=low+acc/(ws+1e-6)*1.25
    al=cv2.GaussianBlur(m,(0,0),5).astype(np.float32)[...,None]/255
    al=np.maximum(al,(m>0)[...,None].astype(np.float32)*.999)
    al[cv2.dilate(tr,np.ones((3,3),np.uint8))>0]=0
    out=f*(1-al)+fill*al
    # الطريق: نفس مقطع الطريق الموجود
    cols=[]
    for x in range(1040,1300,6):
        col=f[1140:1320,x]; r=(col[:,2]>col[:,1]+8)&(col[:,2]>165); idx=np.where(r)[0]
        if len(idx)>25:
            c=int(np.median(idx))+1140; cols.append((x,c,f[c-60:c+61,x]))
    prof=np.median(np.array([c[2] for c in cols]),0); prof=(prof[60:]+prof[60::-1])/2
    def center(x):
        col=f[1100:1340,x]; r=(col[:,2]>col[:,1]+8)&(col[:,2]>165); return int(np.median(np.where(r)[0]))+1100
    a,b=610,1140; ya,yb=center(a),center(b)
    sl=(center(a)-center(a-60))/60, (center(b+60)-center(b))/60
    t=np.linspace(0,1,600); d=b-a
    ys=(2*t**3-3*t*t+1)*ya+(t**3-2*t*t+t)*d*sl[0]+(-2*t**3+3*t*t)*yb+(t**3-t*t)*d*sl[1]
    pts=np.stack([a+d*t,ys],1).astype(np.int32)
    # ننسخ خامة الطريق الأصلي عمود عمود ونحطها على مسار الوصلة
    xs=np.arange(120,620); c=np.array([center(x) for x in xs],np.float32)
    c=cv2.GaussianBlur(c[None],(0,0),10)[0]
    X=np.arange(a-70,b+70); Y=np.interp(X,pts[:,0],pts[:,1])
    Y[:70]=[center(x) for x in X[:70]]; Y[-70:]=[center(x) for x in X[-70:]]
    k=np.ones(41)/41; Y=np.convolve(np.pad(Y,20,'edge'),k,'valid')
    src=(X-X[0])%len(xs)
    yy=np.arange(-60,61,dtype=np.float32)[:,None]
    st=cv2.remap(f,np.broadcast_to(xs[src].astype(np.float32),(121,len(X))).copy(),(c[src][None,:]+yy).astype(np.float32),cv2.INTER_LINEAR)
    rc=out.copy(); ra=np.zeros((H,W),np.float32)
    ramp=np.clip(np.minimum(np.arange(len(X)),len(X)-1-np.arange(len(X)))/70,0,1)
    for i,x in enumerate(X):
        top=int(round(Y[i]))-60
        rc[top:top+121,x]=st[:,i]; ra[top:top+121,x]=np.clip((52-np.abs(yy[:,0]))/16,0,1)*ramp[i]
    ra=ra[...,None]
    out=out*(1-ra)+rc*ra
    full[0:H,5300:5300+W]=np.clip(out,0,255).astype(np.uint8)
_nahr(full)

# ٢٦ ديسمبر: بقايا شق/جرف مكسور يسار الخريطة (مو بالمخطط) — ينشال ويتعبى عشب
def _shaq(full):
    O=np.array((0,900)); H,W=1600,1800
    f=full[900:900+H,0:W].astype(np.float32)
    P=lambda q:(np.array(q)*2).astype(np.int32)
    areas=[[(205,362),(250,335),(300,310),(330,290),(345,262),(420,270),(435,240),(460,240),(455,285),(440,330),(470,355),(540,365),(520,385),(550,400),(545,412),(470,400),(420,405),(385,420),(300,420),(265,405),(250,385),(215,378)],
           [(262,262),(300,245),(370,232),(372,252),(300,272),(268,276)]]
    m=np.zeros((H,W),np.uint8)
    for a in areas: cv2.fillPoly(m,[P(a)],255)
    hsv=cv2.cvtColor(f.astype(np.uint8),cv2.COLOR_BGR2HSV); h,s,v=[c.astype(int) for c in cv2.split(hsv)]
    tr=((h>=40)&(h<=90)&(v<135)&(s>90)).astype(np.uint8)*255
    tr=cv2.morphologyEx(cv2.morphologyEx(tr,cv2.MORPH_OPEN,np.ones((7,7),np.uint8)),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
    n,l,st,_=cv2.connectedComponentsWithStats(tr); k=st[:,4]>2500; k[0]=False; tr=k[l]
    keep=cv2.dilate(tr.astype(np.uint8),np.ones((5,5),np.uint8))>0
    sh=np.zeros((H,W),np.uint8); cv2.ellipse(sh,(760,694),(46,20),8,0,360,1,-1); keep=keep|(sh>0)  # جذع وظل الشجرة الصغيرة
    m[keep]=0
    bad=cv2.dilate(m,np.ones((31,31),np.uint8))
    grass=((h>=32)&(h<=50)&(v>125)&(s>95)&(bad==0)).astype(np.float32)
    low=cv2.GaussianBlur(f*grass[...,None],(0,0),55)/(cv2.GaussianBlur(grass,(0,0),55)[...,None]+1e-6)
    T=160; gi=cv2.integral(grass.astype(np.uint8))
    cands=[(y,x) for y in range(0,H-T,20) for x in range(0,W-T,20) if gi[y+T,x+T]-gi[y,x+T]-gi[y+T,x]+gi[y,x]>T*T*.98]
    rng=np.random.default_rng(7)
    acc=np.zeros_like(f); ws=np.zeros((H,W,1),np.float32); w=np.outer(np.hanning(T),np.hanning(T)).astype(np.float32)[...,None]+1e-4
    for y in range(-T//2,H,T//2):
        for x in range(-T//2,W,T//2):
            cy,cx=cands[rng.integers(len(cands))]; pt=f[cy:cy+T,cx:cx+T]; pt=pt-cv2.GaussianBlur(pt,(0,0),25)
            y0,x0=max(y,0),max(x,0); y1,x1=min(y+T,H),min(x+T,W)
            acc[y0:y1,x0:x1]+=(pt*w)[y0-y:y1-y,x0-x:x1-x]; ws[y0:y1,x0:x1]+=w[y0-y:y1-y,x0-x:x1-x]
    fill=low+acc/(ws+1e-6)*1.25
    al=cv2.GaussianBlur(m,(0,0),7).astype(np.float32)/255
    al=np.maximum(al,(m>0)*.999); al[keep]=0; al=al[...,None]
    full[900:900+H,0:W]=np.clip(f*(1-al)+fill*al,0,255).astype(np.uint8)
_shaq(full)
