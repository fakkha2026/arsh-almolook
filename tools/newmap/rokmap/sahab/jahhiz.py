# السحاب الواقعي (تصميمه، ٢٣ ديسمبر): البحر ← بلاطة تتكرر بحجم غيوم موحد (الصورة فيها منظور: البعيد أصغر)، والغيوم ← شفافية من الإضاءة
import os,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.abspath(D+'../../../..')+'/'
a=cv2.resize(cv2.imread(D+'sahab_ard.jpg'),(2048,2048));Y0,Y1,HZ,K=430,1640,350,1350
h=int(K*np.log((Y1+HZ)/(Y0+HZ)));w=int(2*1010*K/(Y1+HZ));v,u=np.mgrid[0:h,0:w].astype(np.float32);y=(Y0+HZ)*np.exp(v/K)-HZ;x=1024+(u-w/2)*(y+HZ)/K
I=cv2.remap(a,x.astype(np.float32),y.astype(np.float32),cv2.INTER_AREA if 0 else cv2.INTER_CUBIC).astype(np.float32)
lo=cv2.GaussianBlur(I,(0,0),110,borderType=cv2.BORDER_REFLECT);I=I-lo*.9+lo.mean((0,1))*.9                     # إضاءة متساوية
rng=np.random.default_rng(3)
def seam(I,b):                                    # وصل الطرف اليسار باليمين بحد متعرج ناعم
  W=I.shape[1]-b;o=I[:,:W].copy();n=cv2.GaussianBlur(rng.standard_normal((I.shape[0],b)).astype(np.float32),(0,0),22,borderType=cv2.BORDER_REFLECT);z=60;q=np.linspace(0,1,z)[:,None];n[:z]=n[:z]*q+n[-1:]*(1-q);n/=np.abs(n).max()
  t=np.linspace(0,1,b)[None]+n*.3*np.sin(np.linspace(0,np.pi,b))[None];m=np.clip((t-.5)/.28+.5,0,1)[...,None];m=m*m*(3-2*m);o[:,:b]=o[:,:b]*m+I[:,W:]*(1-m);return o
T=seam(I,230);T=seam(T.transpose(1,0,2),190).transpose(1,0,2)
T=cv2.resize(T,(1152,int(1152*T.shape[0]/T.shape[1])),interpolation=cv2.INTER_AREA);T=(T-T.mean((0,1)))*1.12+np.array([229,220,213])
cv2.imwrite(R+'sahab_ard2.webp',T.clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]);print('البلاطة',T.shape)
I=cv2.resize(cv2.imread(D+'sahab_qita.jpg'),(2048,2048)).astype(np.float32);L=I.max(2);t=np.clip((L-20)/(150-20),0,1);al=t*t*(3-2*t);al=np.maximum(al*.0+al,0)
n_,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate((al>.06).astype(np.uint8),np.ones((21,21),np.uint8)));big=[i for i in range(1,n_) if st[i,4]>30000];assert len(big)==6,len(big)
C=I/np.maximum(np.clip(L/165,.12,1),.12)[...,None];C=C*.5+np.array([254,250,247])*.55*np.clip(C.mean(2,keepdims=True)/200,.8,1.05);C=C.clip(0,255);out=[]
for i in sorted(big,key=lambda i:(st[i,1]//500,st[i,0])):
  x,y,ww,hh=st[i,:4];s=np.s_[max(0,y):y+hh,max(0,x):x+ww];A=al[s]*(l[s]==i);q=np.dstack([C[s]*A[...,None],A*255]).astype(np.float32);z=cv2.resize(q,None,fx=.56,fy=.56,interpolation=cv2.INTER_AREA);z[...,:3]/=np.maximum(z[...,3:]/255,.02);out.append(z.clip(0,255).astype(np.uint8))
H=max(z.shape[0] for z in out);S=np.zeros((H,sum(z.shape[1]+4 for z in out),4),np.uint8);x=0;P=[]
for z in out:S[:z.shape[0],x:x+z.shape[1]]=z;P.append([x,z.shape[1],z.shape[0]]);x+=z.shape[1]+4
cv2.imwrite(R+'sahab_q2.webp',S,[cv2.IMWRITE_WEBP_QUALITY,86]);print(S.shape,P)
A=S[...,3:]/255.;v=(np.full(S.shape[:2]+(3,),(50,110,100),np.float32)*(1-A)+S[...,:3]*A).astype(np.uint8);v=cv2.resize(v,(1500,int(1500*v.shape[0]/v.shape[1])))
t=cv2.imread(R+'sahab_ard2.webp');cv2.imwrite('/tmp/w/z.jpg',np.vstack([v,cv2.resize(np.tile(t,(2,2,1)),(1500,int(1500*t.shape[0]/t.shape[1])))]))
