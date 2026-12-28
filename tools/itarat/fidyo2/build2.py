import cv2,numpy as np,os,sys
from PIL import Image
from key import key,bgc,N,ss
# (بداية، طول) الحركة، ومربع الصورة داخل الفيديو (مركز س، مركز ص، ضلع)
C=dict(pumpkin=(132,72,632,400,292),icelord=(134,96,641,382,335),volcano=(82,80,638,408,415),shadow=(112,112,640,402,455),pinkc=(148,84,640,370,355),bolt=(54,64,640,360,500),steel=(84,60,650,395,440),valhalla=(114,108,636,372,455))
XF=10
def fix(p,n):
    a=p[...,3:]/255;c=p[...,:3]/np.maximum(a,.02);b,g,r=[c[...,i] for i in range(3)];al=a[...,0]
    if n in('volcano','steel','valhalla'):
        w=(ss(b-r,0,14)*ss(.97-al,0,.15))[...,None];gr=c.mean(2,keepdims=True)*.85;c=c*(1-w)+gr*w
    if n in('pumpkin','shadow','pinkc'):
        w=ss(.97-al,0,.1);lim=np.minimum(g,(r+b)/2*.92);c[...,1]=g*(1-w)+lim*w
    L=c.mean(2);cold=1-ss(r-b,20,50);thin=1-ss(cv2.GaussianBlur(al,(0,0),4),.55,.85)
    def tint(w,k):
        nonlocal c
        w=w[...,None];c=(c*(1-w)+np.dstack([L*k[0],L*k[1],L*k[2]])*w).clip(0,255)
    if n=='icelord':tint((1-ss(b-r,0,25))*np.maximum(thin,1-ss(al,.8,.98)),(1.12,1.04,.9))
    if n=='volcano':al=al*(1-thin*cold)
    if n in('steel','valhalla'):tint(thin*cold,(1,1,1));al=al*(1-.25*thin*cold)
    if n=='pumpkin':tint(thin*cold,(1.25,.7,1.05))
    al=np.where(al<.04,0,al);return np.dstack([c*al[...,None],al*255])
def load(n,idx):
    i=N.index(n);c=cv2.VideoCapture(f'{i}.mp4');F=[]
    while 1:
        o,f=c.read()
        if not o:break
        F.append(f)
    T={}
    if n in('volcano','pinkc','bolt'):
        orb=cv2.ORB_create(2500);G=lambda t:cv2.cvtColor(F[t],cv2.COLOR_BGR2GRAY);k0,d0=orb.detectAndCompute(G(120),None);ks=list(range(0,240,8));V=[]
        for t in ks:
            k,d=orb.detectAndCompute(G(t),None);m=sorted(cv2.BFMatcher(cv2.NORM_HAMMING,True).match(d,d0),key=lambda z:z.distance)[:500]
            A,_=cv2.estimateAffinePartial2D(np.float32([k[q.queryIdx].pt for q in m]),np.float32([k0[q.trainIdx].pt for q in m]),ransacReprojThreshold=1.5);V.append([A[0,0],A[1,0],A[0,2],A[1,2]])
        V=np.array(V)
        for t in range(240):T[t]=[np.interp(t,ks,V[:,j]) for j in range(4)]
    return [key(F[t],n) for t in idx],[T.get(t,[1,0,0,0]) for t in idx]
def place(p,T,box,W):
    cx,cy,s=box;k=346/s;a,b,tx,ty=T;A=np.array([[a,-b,tx],[b,a,ty],[0,0,1]]);B=np.array([[k,0,W/2-k*cx],[0,k,394.6-k*cy],[0,0,1]])
    M=(B@A)[:2].astype(np.float32);e=np.ones(p.shape[:2],np.float32);e=cv2.warpAffine(e,(M),(W,720));e[:, [0,-1]]=0;e[[0,-1]]=0
    e=cv2.distanceTransform((e>.99).astype(np.uint8),2,3);e=ss(e,0,26)[...,None]
    return cv2.warpAffine(p.astype(np.float32),M,(W,720),flags=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC).clip(0,255)*e
def loop(n,W):
    a,L,*box=C[n];P,T=load(n,range(a-XF,a+L,2));P=[place(fix(p,n),t,box,W) for p,t in zip(P,T)];x=XF//2;m=len(P)-x
    return [P[i+x] if i<m-x else P[i+x]*(1-(i-m+x+1)/(x+1))+P[i-m+x]*((i-m+x+1)/(x+1)) for i in range(m)]
def save(L,w,h,q,fn,dur=83):
    fr=[]
    for p in L:
        p=cv2.resize(p,(w,h),interpolation=cv2.INTER_AREA);a=p[...,3:];r=np.where(a>1,p[...,:3]*255/np.maximum(a,1),0).clip(0,255);fr.append(Image.fromarray(np.dstack([r[...,::-1],np.where(a>6,a,0)]).astype(np.uint8)))
    fr[0].save(fn,save_all=True,append_images=fr[1:],duration=dur,loop=0,quality=q,method=4,alpha_quality=70,kmax=30);print(fn,len(fr),os.path.getsize(fn)//1024,'KB',flush=True);return fr
if __name__=='__main__':
    os.makedirs('out',exist_ok=True)
    for n in sys.argv[1:] or C:
        v=n=='valhalla';L=loop(n,1080 if v else 720);B=save(L,600 if v else 400,400,60,f'out/fr_{n}.webp');B[0].save(f'out/fr_{n}_t.webp',quality=80)
        if v:
            P,T=load(n,range(15));P=[place(fix(p,n),[1,0,0,0],C[n][2:],720) for p in P];L=[]
            for j in range(40):
                t=14*(.5-.5*np.cos(2*np.pi*j/40));i=min(int(t),13);L.append(P[int(round(t))])
        save(L,216,216,55,f'out/fr_{n}_s.webp')
