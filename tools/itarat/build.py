import cv2,numpy as np,sys,subprocess,os
from PIL import Image
CF={'wolf':(92,232,8),'dragon':(76,216,8),'sea':(60,200,8)}
Y,X=np.mgrid[0:720,0:1280].astype(np.float32)
def ss(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def build(n):
    a0,a1,xf=CF[n];T=np.load(n+'_T.npy');M=cv2.imread(n+'_M.png',0).astype(np.float32)/255;med=cv2.imread(n+'_med.png').astype(np.float32)
    idx=list(range(a0,a1,2));c=cv2.VideoCapture(n+'.mp4');F=[];i=0
    while 1:
        o,f=c.read()
        if not o:break
        if i in idx:
            a,b,tx,ty=T[i];A=np.float32([[a,-b,tx],[b,a,ty]])
            w=np.zeros((720,1280),np.uint8);w[3:717,3:1277]=255
            w=cv2.warpAffine(w,A,(1280,720));w=cv2.distanceTransform((w>250).astype(np.uint8),2,3)
            F.append((cv2.warpAffine(f,A,(1280,720),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE),w))
        i+=1
    st=np.array([f for f,_ in F[::3]]);P=np.percentile(st,25,axis=0).astype(np.float32);P=cv2.GaussianBlur(P,(0,0),2)
    pane=((X>476)&(X<805)&(Y>225)&(Y<575)).astype(np.float32);pane=cv2.GaussianBlur(pane,(0,0),6)
    wide=n=='sea'
    fx0=(20,200) if wide else (305,350) if n=='dragon' else (272,335)
    out=[]
    for f,w in F:
        f=f.astype(np.float32);ws=ss(w,0,10)[...,None];rgb=f*ws+med*(1-ws)
        edge=ss(w,2,60)*ss(X,*fx0)*ss(1280-X,*fx0)*ss(Y,0,40)*ss(720-Y,0,40)
        if n!='sea':
            if n=='dragon':P=np.where(((X<540)&(Y>490))[...,None],np.minimum(P,48),P)
            base=P*pane[...,None]+np.minimum(P,30)*(1-pane[...,None])
            d=np.maximum(f-base-7,0);k=d.max(2);al=np.clip(k/150,0,1)
            if n=='dragon':al=np.clip(k/170,0,1)
            al=al*(1-.35*pane)*edge;col=np.clip(d/np.maximum(k/255*1.0,1e-3)[...,None]*np.clip(k/200,.55,1)[...,None],0,255)
        else:
            r,g,b=f[...,2],f[...,1],f[...,0]
            gold=cv2.GaussianBlur(ss(r-b,2,26),(0,0),.8)
            go=(gold>.5).astype(np.uint8);k_,l_,s_,_=cv2.connectedComponentsWithStats(go)
            keep=np.zeros(k_,np.float32)
            keep[(s_[:,4]>2500)]=1;keep[0]=0
            body=keep[l_].astype(np.uint8);body=cv2.morphologyEx(body,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(13,13)))
            body=cv2.GaussianBlur(cv2.erode(body*255,np.ones((3,3),np.uint8)),(0,0),1).astype(np.float32)/255
            wl=ss(560-Y,0,60);body*=wl*(1-pane)*edge
            # glow (aqua ribbon) + bubbles inside the pane, sparkles
            gl=ss(np.minimum(g,b)-P[...,1:2].squeeze()*1.0,45,110)*(Y<330)*(1-body)*ss(g-r,40,90)*ss(330-Y,0,60)
            d=np.maximum(f-P-10,0);kk=d.max(2);inn=np.clip((kk-14)/100,0,1)*pane*.8
            sp=ss(r-P[...,2],50,110)*ss(r-b,-10,30)
            hid=cv2.GaussianBlur(cv2.dilate((gold>.35).astype(np.uint8),np.ones((9,9),np.uint8)).astype(np.float32),(0,0),2)*((X<475)|(X>805))*ss(Y,250,265)*ss(500-Y,0,15)
            rgb=rgb*(1-hid[...,None])+med*hid[...,None]
            gl=gl*ss(X,335,365)*ss(945-X,0,30)
            al=np.maximum(gl*edge,inn*(1-hid));col=f
        Mz=M
        if n!='sea':
            dr=((med.max(2)>88)&(rgb.max(2)<64)&(Y<290)).astype(np.uint8);dr=cv2.morphologyEx(dr,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));Mz=M*(1-cv2.GaussianBlur(cv2.dilate(dr,np.ones((5,5),np.uint8)).astype(np.float32),(0,0),1.2))
        A=Mz+(1-Mz)*al;pm=rgb*Mz[...,None]+col*(al*(1-Mz))[...,None]
        out.append(np.dstack([pm,A*255]))
    N=len(out)-xf
    L=[out[i] if i>=xf else out[i]*((i+1)/(xf+1))+out[N+i]*(1-(i+1)/(xf+1)) for i in range(N)]
    if n=='sea':build.base=L;L=dolph(L,T,med)
    return L
def dolph(L,T,med):
    c=cv2.VideoCapture('sea.mp4');D=[];i=0
    while 1:
        o,f=c.read()
        if not o or i>122:break
        if 86<=i<=110 and i%2==0:
            a,b,tx,ty=T[i];f=cv2.warpAffine(f,np.float32([[a,-b,tx],[b,a,ty]]),(1280,720),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
            gold=ss(f[...,2]-f[...,0],2,26);go=(cv2.GaussianBlur(gold,(0,0),.8)>.5).astype(np.uint8)
            go[(Y>470)|(Y<190)|((X>500)&(X<780))]=0
            k,l,s,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(go,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(11,11))));m=np.isin(l,[j for j in range(1,k) if s[j,4]>4500]).astype(np.uint8)*255
            m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)))
            m=cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),np.uint8)),(0,0),1).astype(np.float32)/255*ss(X,40,110)*ss(1240-X,0,70)
            D.append((f,m))
        i+=1
    N=len(L);K=len(D);out=[]
    for j,p in enumerate(L):
        t=(K-1)*(.5-.5*np.cos(2*np.pi*j/N));f,m=D[int(round(t))];m=m[...,None]
        out.append(p*(1-m)+np.dstack([f,np.full(f.shape[:2],255,np.float32)])*m)
    return out
def save(L,crop,h,step,q,fn):
    x0,x1=crop;fr=[]
    for p in L[::step]:
        p=p[:,x0:x1];w=round((x1-x0)*h/720);p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA);a=p[...,3:]
        r=np.where(a>1,p[...,:3]*255/np.maximum(a,1),0);r=np.clip(r,0,255);fr.append(Image.fromarray(np.dstack([r[...,::-1],np.where(a>5,a,0)]).astype(np.uint8),'RGBA'))
    fr[0].save(fn,save_all=True,append_images=fr[1:],duration=round(1000/12*step),loop=0,quality=q,method=4,alpha_quality=70,minimize_size=False,kmax=30)
    print(fn,len(fr),fr[0].size,os.path.getsize(fn)//1024,'KB')
    return fr
if __name__=='__main__':
    os.makedirs('out',exist_ok=True)
    for n in sys.argv[1:] or CF:
        L=build(n)
        S=save(L if n!='sea' else build.base,(280,1000),216,1,55,f'out/fr_{n}_s.webp')
        B=save(L,(280,1000) if n!='sea' else (100,1180),400,1,62,f'out/fr_{n}.webp')
        B[0].save(f'out/fr_{n}_t.webp',quality=80)
        W=B[0].size[0];C=Image.new('RGB',(W*4,800),(90,60,170))
        for i in range(8):
            C.paste(B[i*len(B)//8],((i%4)*W,(i//4)*400),B[i*len(B)//8])
        C.save(f'chk_{n}.jpg',quality=88)
