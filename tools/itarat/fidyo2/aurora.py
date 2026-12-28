import cv2,numpy as np
from PIL import Image
from key import ss
from build2 import save
c=cv2.VideoCapture('8.mp4');F=[]
while 1:
    o,f=c.read()
    if not o:break
    F.append(f)
S=np.array(F[::6]);med=np.median(S,0).astype(np.float32);bg=np.array([60,47,38],np.float32)
Y,X=np.mgrid[0:720,0:1280]
lo=np.percentile(S,20,axis=0).astype(np.float32)
d=(lo-bg).max(2)
strip=((X>340)&(X<405)|(X>875)&(X<955)|(Y<135)&(X>340)&(X<955)|(Y>455)&(X>340)&(X<960))&(Y>25)
strip&=~((Y>135)&(Y<460)&~((X>358)&(X<396)|(X>878)&(X<923)));strip&=~((X>840)&(X<886)&(Y>455)&(Y<512))
el=lambda n:cv2.getStructuringElement(2,(n,n))
b=((lo[...,0]>105)&(lo[...,1]>85)&(lo[...,2]>62)&(d>42)&strip).astype(np.uint8)
b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,el(5))
w=np.zeros_like(b);cv2.fillPoly(w,[np.array([(568,474),(600,496),(640,490),(682,496),(712,474),(716,560),(700,620),(645,684),(585,640),(565,560)],np.int32)],1)
w2=cv2.morphologyEx((((lo-bg).max(2)>28)&(w>0)).astype(np.uint8),cv2.MORPH_CLOSE,el(21))*w
b|=w2
n,l,st,_=cv2.connectedComponentsWithStats(b);b=np.isin(l,[i for i in range(1,n) if st[i,4]>250]).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(1-b,connectivity=4)
for i in range(1,n):
    if st[i,4]<140:b[l==i]=1
B=cv2.GaussianBlur(b.astype(np.float32),(0,0),1.0)
cv2.imwrite('ab.png',cv2.resize(b*255,(960,540)))
cx,cy,s=640,330,510;k=346/s
def fr(t,W):
    f=F[t].astype(np.float32);d=np.maximum(f-bg-5,0);m=d.max(2);al=np.clip(m/165,0,1);col=np.clip(d/np.maximum(m,1)[...,None]*np.clip(m*1.5,150,255)[...,None],0,255)
    al=np.where(al<.05,0,al);inn=ss(X,400,430)*ss(880-X,0,30)*ss(Y,95,130)*ss(470-Y,0,30);al=al*(1-.6*inn)
    al=al*ss(Y,0,70)*ss(X,0,90)*ss(1280-X,0,90)*ss(720-Y,0,20)
    A=B+(1-B)*al;p=np.dstack([f*B[...,None]+col*((1-B)*al)[...,None],A*255])
    M=np.float32([[k,0,W/2-k*cx],[0,k,394.6-k*cy]]);p=cv2.warpAffine(p,M,(W,720),flags=cv2.INTER_AREA)
    xx=np.arange(W);return p*(ss(xx,0,30)*ss(W-xx,0,30))[None,:,None]
def loop(W,a=46,L=118,x=8):
    P=[fr(t,W) for t in range(a-2*x,a+L,2)];m=len(P)-x
    return [P[i+x] if i<m-x else P[i+x]*(1-(i-m+x+1)/(x+1))+P[i-m+x]*((i-m+x+1)/(x+1)) for i in range(m)]
R=save(loop(1080),600,400,60,'out/fr_aurora.webp');R[0].save('out/fr_aurora_t.webp',quality=80);save(loop(720),216,216,55,'out/fr_aurora_s.webp')
