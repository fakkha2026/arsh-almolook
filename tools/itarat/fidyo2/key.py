import cv2,numpy as np
N=['pumpkin','icelord','volcano','shadow','pinkc','bolt','steel','valhalla']
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def bgc(f):
    p=np.concatenate([f[4:40,4:60].reshape(-1,3),f[4:40,-60:-4].reshape(-1,3),f[340:400,620:660].reshape(-1,3)]);return np.median(p,0).astype(np.float32)
def key(f,n,bg=None):
    f=f.astype(np.float32);bg=bgc(f) if bg is None else bg;b,g,r=f[...,0],f[...,1],f[...,2]
    if bg[1]>150: k=g-np.maximum(r,b);K=bg[1]-max(bg[0],bg[2])
    else:
        s=min(bg[0],bg[2]);k=np.minimum(b*s/bg[0],r*s/bg[2])-g;K=s-bg[1]
    al=1-ss(k/K,.12,.90) if 0 else 1-np.clip((k/K-.10)/(.86-.10),0,1)
    A=al[...,None];fg=np.clip((f-(1-A)*bg)/np.maximum(A,.08),0,255)
    b,g,r=[fg[...,i] for i in range(3)]
    if bg[1]>150:
        ex=np.maximum(0,g-np.maximum(r,b))
        if n=='pumpkin':ex=ex*(cv2.dilate((al<.97).astype(np.uint8),np.ones((7,7)))>0)
        fg[...,1]=g-ex
    else:
        ex=np.maximum(0,np.minimum(b,r)-g);fg[...,0]=b-ex;fg[...,2]=r-ex
    return np.dstack([fg*A,al*255])
def frames(i,idx):
    c=cv2.VideoCapture(f'{i}.mp4');j=0;o=[]
    while 1:
        ok,f=c.read()
        if not ok:break
        if j in idx:o.append(f)
        j+=1
    return o
if __name__=='__main__':
    C=np.zeros((4*380,3*640,3),np.uint8)
    for i,n in enumerate(N):
        p=key(frames(i,[120])[0],n);a=p[...,3]
        h=(a<128).astype(np.uint8);k,l=cv2.connectedComponents(h);H=l==l[380,640];ys,xs=np.where(H)
        # أكبر دائرة داخل الفتحة + حدود الشكل
        d=cv2.distanceTransform(H.astype(np.uint8),2,5);_,R,_,c=cv2.minMaxLoc(d);yy,xx=np.where(a>200)
        print(n,'hole',xs.min(),xs.max(),ys.min(),ys.max(),'circle',c,round(R),'art',xx.min(),xx.max(),yy.min(),yy.max(),'noise',round(float(a[4:60,4:200].mean()),1),round(float(a[H].mean()),1))
        q=(p[...,:3]+(255-p[...,3:])/255*np.array([170,90,90])).clip(0,255).astype(np.uint8);cv2.rectangle(q,(xs.min(),ys.min()),(xs.max(),ys.max()),(255,255,255),1)
        C[i//3*380:i//3*380+360,i%3*640:i%3*640+640]=cv2.resize(q,(640,360),interpolation=3)
    cv2.imwrite('k.png',C)
    V=np.hstack([cv2.resize(x,(320,180)) for x in frames(7,range(0,24,4))]);cv2.imwrite('val.png',V)
