# تجهيز سحاب جيمني: sahab_ard ← بلاطة ١٠٢٤ تتكرر (الرسمة مكررة ٢×٢)، sahab_qita ← ٦ غيوم شفافة بصف واحد
import os,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.abspath(D+'../../../..')+'/'
a=cv2.resize(cv2.imread(D+'sahab_ard.jpg'),(2048,2048)).astype(np.float32);n=1024;b=64;o=512
T=a[o:o+n,o:o+n].copy();w=np.linspace(0,1,b)
T[:,:b]=T[:,:b]*w[None,:,None]+a[o:o+n,o+n:o+n+b]*(1-w[None,:,None])
B=a[o+n:o+n+b,o:o+n].copy();B[:,:b]=B[:,:b]*w[None,:,None]+a[o+n:o+n+b,o+n:o+n+b]*(1-w[None,:,None])
T[:b]=T[:b]*w[:,None,None]+B*(1-w[:,None,None])
cv2.imwrite(R+'sahab_ard.webp',T.clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
I=cv2.resize(cv2.imread(D+'sahab_qita.jpg'),(2048,2048)).astype(np.float32);k=np.minimum(I[...,0],I[...,2])-I[...,1]
al=1-np.clip((k-14)/200,0,1);n_,l,st,_=cv2.connectedComponentsWithStats((al>.5).astype(np.uint8));big=[i for i in range(1,n_) if st[i,4]>20000];assert len(big)==6,len(big)
C=(I-(1-al[...,None])*np.array([255,0,255],np.float32))/np.maximum(al[...,None],.15)
# شيل أي أثر وردي: الأحمر والأزرق ما يزيدون عن الأخضر إلا شوي
g=C[...,1];C[...,2]=np.minimum(C[...,2],g+6);C[...,0]=np.minimum(C[...,0],g+26);C=C.clip(0,255)
out=[]
for i in sorted(big,key=lambda i:(st[i,1]//500,st[i,0])):
  x,y,ww,h=st[i,:4];p=6;s=np.s_[y-p:y+h+p,x-p:x+ww+p];m=cv2.dilate((l==i).astype(np.uint8),np.ones((5,5),np.uint8))[s];A=(al[s]*m).astype(np.float32)
  A=cv2.erode(A,np.ones((3,3),np.uint8));A=cv2.GaussianBlur(A,(0,0),.7);q=np.dstack([C[s],A*255]);f=.56;pm=q.copy();pm[...,:3]*=A[...,None]
  z=cv2.resize(pm,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);z[...,:3]/=np.maximum(z[...,3:]/255,.02);out.append(z.clip(0,255).astype(np.uint8))
H=max(z.shape[0] for z in out);W=sum(z.shape[1]+4 for z in out);S=np.zeros((H,W,4),np.uint8);x=0;L=[]
for z in out:S[:z.shape[0],x:x+z.shape[1]]=z;L.append([x,z.shape[1],z.shape[0]]);x+=z.shape[1]+4
cv2.imwrite(R+'sahab_q.webp',S,[cv2.IMWRITE_WEBP_QUALITY,88]);print(S.shape,L)
v=S[S[...,3]>20].astype(int);print('أثر وردي',int(((v[:,2]-v[:,1]>14)&(v[:,0]-v[:,1]>14)).sum()))
bg=np.full(S.shape[:2]+(3,),(60,90,50),np.float32);A=S[...,3:]/255.;t=np.tile(cv2.imread(R+'sahab_ard.webp'),(2,2,1))[300:1700:1,300:1700]
v=(bg*(1-A)+S[...,:3]*A).astype(np.uint8);v=cv2.resize(v,(1400,int(1400*v.shape[0]/v.shape[1])));cv2.imwrite('/tmp/w/z.jpg',np.vstack([v,cv2.resize(t,(1400,1400))[:800]]))
