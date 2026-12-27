import cv2,numpy as np,json
R=json.load(open('r.json'));E_=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
def sym(im,M):  # أفضل محور تماثل
    h,w=M.shape;b=(-1,0);f=M[:,::-1]
    g=cv2.resize(M,(w//4,h//4),interpolation=0).astype(bool)
    best=max(range(-40,41),key=lambda t:np.mean(g==np.roll(g[:,::-1],t,1)))
    return best*4   # x' = w-1-x+shift
def mir(im,M,reg,q,sh,src='l'):
    h,w=M.shape;i2=np.roll(im[:,::-1],sh,1);m2=np.roll(M[:,::-1],sh,1)
    x0,y0,x1,y1=reg;r=np.zeros((h,w),np.float32);r[int(y0*q):int(y1*q),max(0,int(x0*q)):int(x1*q)]=1
    r=cv2.GaussianBlur(r,(0,0),2);r3=r[...,None];hard=r>.5
    return (i2*r3+im*(1-r3)).astype(np.uint8),np.where(hard,m2,M)
for k in R:
    im=cv2.imread(f'u_{k}.png');M=np.load(f'm_{k}.npy').astype(np.uint8);h,w=M.shape;q=w/395
    if k in('shadow','phoenix','jaguar','icephx','pumpkin','bolt','coral','icelord'):
        s=sym(im,M);c=(w-1+s)/2/q;print(k,'محور',round(c,1))
        if k in('shadow','phoenix'):im,M=mir(im,M,(c,0,400,400),q,s)
        if k=='jaguar':im,M=mir(im,M,(319,0,400,138),q,s)
        if k=='icephx':
            M[int(209*q):int(236*q),int(66*q):int(84*q)]=0
            im,M=mir(im,M,(c+48,141,400,400),q,s)
        if k in('bolt','coral'):im,M=mir(im,M,(c+(48 if k=='bolt' else 0),0,400,400),q,s)
        if k=='icelord':
            M[int(137*q):int(194*q),:int(52.5*q)]=0;M[int(240*q):int(284*q),int(285*q):int(301.5*q)]=0
            im,M=mir(im,M,(c,0,400,240),q,s);im,M=mir(im,M,(0,240,c,400),q,s)
        if k=='pumpkin':im,M=mir(im,M,(0,0,118,82),q,s);im,M=mir(im,M,(241,226,284,290),q,s)
    if k in('jaguar','coral','elf','bolt','pumpkin'):
        o=cv2.imread(f'u_{k}.png');a=cv2.imread(f'a_{k}.png',0)
        yy,xx=np.mgrid[:h,:w];X=np.stack([np.ones_like(xx),xx/w,yy/h,(xx/w)**2,(yy/h)**2,xx*yy/w/h],-1).astype(float)
        t=(a<8)&(M==0);t[:int(.03*h)]=0;t[int(.9*h):]=0
        if k=='pumpkin':pred=np.full((h,w,3),(118,88,95.));lim=30
        else:
            cf=np.linalg.lstsq(X[t][::7],o[t][::7].astype(float),rcond=None)[0];pred=X@cf;lim=13
        d=np.abs(cv2.GaussianBlur(im,(5,5),0)-pred).max(2);z=((d<lim)&(M>0)).astype(np.uint8);z=cv2.morphologyEx(z,cv2.MORPH_OPEN,E_(7))
        n,l,st,_=cv2.connectedComponentsWithStats(z);kp=np.zeros_like(z)
        for i in range(1,n):
            if st[i,4]>350:kp[l==i]=1
        print(k,'بقايا',int(kp.sum()));M[cv2.dilate(kp,E_(7))>0]=0
    P=lambda L,v=0:cv2.fillPoly(M,[np.array([(x*q,y*q) for x,y in L],np.int32)],v)
    if k=='elf':
        t=lambda L:[((x-820)/2.063,y/2.063) for x,y in L]
        P(t([(1375,25),(1525,25),(1525,140),(1492,150),(1440,85),(1390,72)]));P(t([(1540,425),(1615,425),(1615,690),(1508,690),(1512,628),(1534,590),(1500,548),(1530,500)]))
    if k=='volcano':
        t=lambda L:[((x-820)/.589/q,(y-750)/.589/q) for x,y in L]
        P(t([(870,1437),(916,1437),(925,1465),(870,1465)]));P(t([(1516,1336),(1550,1325),(1550,1396),(1518,1390)]))
    if k=='pumpkin':
        hv=cv2.cvtColor(cv2.bilateralFilter(im,9,25,7),cv2.COLOR_BGR2HSV);lav=((hv[...,0]>110)&(hv[...,0]<165)&(hv[...,1]<110)&(hv[...,2]>85)).astype(np.uint8)
        r=np.zeros_like(M);r[int(95*q):int(185*q),:int(85*q)]=1;r[int(195*q):int(250*q),int(290*q):]=1
        M[cv2.dilate(cv2.morphologyEx(lav&r,cv2.MORPH_OPEN,E_(3)),E_(5))>0]=0
        M[int(105*q):int(170*q),int(366.5*q):]=0;M[int(204*q):int(234*q),int(311*q):int(345*q)]=0
        y0,y1,x0,x1=[int(v*q) for v in(120,190,326,366.5)];c2=im[y0:y1,x0:x1].copy();mm=M[y0:y1,x0:x1].copy();c2,mm=[cv2.resize(z,None,fx=1.12,fy=1.12,interpolation=f) for z,f in((c2,2),(mm,0))]
        Y=int(302*q)-mm.shape[0];XX=int(306*q)-mm.shape[1]//2;b=mm>0;im[Y:Y+b.shape[0],XX:XX+b.shape[1]][b]=c2[b];M[Y:Y+b.shape[0],XX:XX+b.shape[1]][b]=1
    if k=='pumpkin':
        M[int(268*q):int(289*q),int(238*q):int(242*q)]=0;M[int(230*q):int(238*q),int(315*q):int(330*q)]=0
    if k=='coral':
        import torch
        L=torch.jit.load('m/lama.pt',map_location='cpu').eval();mk=np.zeros((h,w),np.float32);mk[int(302*q):int(325*q),int(160*q):int(236*q)]=1
        hs=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);mk*=cv2.dilate(((hs[...,1]<75)&(M>0)).astype(np.uint8),E_(23));H,W=h//8*8,w//8*8
        y0=(H-512)
        with torch.no_grad():o=L(torch.from_numpy(im[y0:H,:W,::-1].copy()).permute(2,0,1)[None].float()/255,torch.from_numpy(mk[y0:H,:W])[None,None])[0].permute(1,2,0).numpy()
        im[y0:H,:W]=np.where(mk[y0:H,:W,None]>0,(o*255).clip(0,255)[...,::-1],im[y0:H,:W]).astype(np.uint8)
    if k=='light':
        M=cv2.morphologyEx(M,cv2.MORPH_OPEN,E_(9))
        c=(int(197*q),int(28.5*q));t=np.zeros((h,w),np.uint8);cv2.ellipse(t,c,(int(56*q),int(14.5*q)),0,0,360,1,-1);cv2.ellipse(t,c,(int(46*q),int(8*q)),0,0,360,0,-1)
        M[:int(44*q),int(120*q):int(275*q)]=t[:int(44*q),int(120*q):int(275*q)]
    n,l,st,_=cv2.connectedComponentsWithStats(M,connectivity=8)
    if k not in('pinkc','coral','light'):
        for i in range(1,n):
            if st[i,4]<st[1:,4].max()*.02:M[l==i]=0
    cv2.imwrite(f'v_{k}.png',im);cv2.imwrite(f'w_{k}.png',M*255)
