import cv2,numpy as np
K=['wf','r1','r2','r3','r4','sw']
E=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
for k in K:
    c=cv2.imread(f'v/c_{k}.jpg');h=cv2.cvtColor(c,cv2.COLOR_BGR2HSV)
    H,S,V=[h[...,j].astype(int) for j in range(3)];b,g,r=[c[...,j].astype(int) for j in range(3)]
    core=((H>=72)&(H<=110)&(S>=16)&(V>=80)&(b>=r+12)) if k!='sw' else ((H>=48)&(H<=110)&(S>=15)&(V>=85)&(b>=r-10))
    core=cv2.morphologyEx(core.astype(np.uint8),cv2.MORPH_OPEN,E(3))
    sd=cv2.resize(np.load(f'v/sd_{k}.npy'),(1280,720));sd=cv2.GaussianBlur(sd,(0,0),5)
    cand=((b>=r-6)&(H>=50)&(H<=115)).astype(np.uint8)   # watery colours incl. shallow / murky; excludes grass, bank, trunks
    mot=((sd>4.5)&(cand>0)).astype(np.uint8)
    m=core|mot
    if k=='sw': m[:,:440]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,E(5))
    n,l,st,_=cv2.connectedComponentsWithStats(m)
    keep=np.zeros_like(m)
    big=sorted(range(1,n),key=lambda j:-st[j,4])
    for j in big:
        if st[j,4]>(4000 if k!='sw' else 2500) and (k!='wf' or j==big[0]): keep[l==j]=1
    m=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,E(21))
    m=cv2.dilate(m,E(5))
    a=cv2.GaussianBlur(m.astype(np.float32)*255,(0,0),3.5)
    hh,ww=a.shape;yy,xx=np.mgrid[0:hh,0:ww];e=np.minimum(np.minimum(xx,ww-1-xx),np.minimum(yy,hh-1-yy)).astype(np.float32)
    a*=np.clip(e/40,0,1)
    a=np.clip(a,0,255).astype(np.uint8);cv2.imwrite(f'v/m_{k}.png',a)
    ov=c.copy();sel=a>100;ov[sel]=(ov[sel]*.45+np.array([0,0,255])*.55).astype(np.uint8)
    cv2.imwrite(f'v/ov_{k}.jpg',cv2.resize(ov,(640,360)))
    print(k,round((a>128).mean()*100,1))
