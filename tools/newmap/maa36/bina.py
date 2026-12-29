# يبني: wn_flow.webp (لوب خطوط الماء من فيديو النهر)، wn_riv.webp (لون ماء الخريطة + قناعه مفرود على كل نهر)، wn_f1..3.webp (الشلالات)، wn.js (المجسم)
import numpy as np,cv2,json
from PIL import Image
from scipy.ndimage import map_coordinates as MC,gaussian_filter as GF
Image.MAX_IMAGE_PIXELS=None
G='/home/claude/arsh-almolook/';FU=9216/1000
# ١) لوب النهر
R=np.load('/tmp/R.npy').astype(np.float32);N=48;X=12;S0=104
T=R[S0:S0+N].copy()
for i in range(X):a=(i+.5)/X;T[i]=T[i]*a+R[S0+N+i]*(1-a)
L=1088;P=192;x=T[:,:,:L].copy();a=((np.arange(P)+.5)/P)[None,None]
x[:,:,:P]=T[:,:,:P]*a+T[:,:,L:L+P]*(1-a)
CW,CH,PD=380,200,2;at=np.zeros((8*CH,6*(CW+2*PD)),np.float32)
for i,f in enumerate(x):
    ln=np.max([cv2.morphologyEx(f,cv2.MORPH_OPEN,np.ones((1,23),np.uint8)),f*.1],0)
    c=cv2.resize(cv2.GaussianBlur(ln,(0,0),1),(CW,CH),interpolation=cv2.INTER_AREA);c=np.c_[c[:,-PD:],c,c[:,:PD]];r,q=divmod(i,6);at[r*CH:(r+1)*CH,q*(CW+2*PD):(q+1)*(CW+2*PD)]=c
print('شدة',np.percentile(at,[50,90,99,99.9]));at=np.clip(at*255/np.percentile(at,99.8),0,255).astype(np.uint8);Image.fromarray(at).save(G+'wn_flow.webp',quality=78);print(at.shape)
# ٢) الشلالات
M=Image.open('/tmp/mapfull.png').convert('RGB')
FB=[('sh2',(5605,1693,6305,2087),[(640,0),(815,0),(760,60),(700,110),(645,150),(595,183),(550,215),(545,245),(525,330),(508,400),(490,440),(430,506),(190,506),(240,470),(305,440),(320,385),(335,335),(375,320),(385,270),(398,220),(425,170),(470,130),(530,105),(543,80),(600,40)],1.0),
('sh3',(2820,7565,3300,7835),[(560,0),(830,0),(800,90),(740,140),(620,215),(578,275),(572,320),(545,350),(530,380),(495,506),(270,506),(300,420),(350,310),(335,240),(360,220),(400,205),(470,110),(530,45)],1.3),
('sh4',(5865,7555,6345,7825),[(145,0),(385,0),(460,90),(530,170),(610,275),(630,310),(690,420),(712,506),(478,506),(420,370),(365,250),(290,150),(200,100)],1.3)]
FM=np.zeros((9216,9216),np.uint8);FJ=[];NF=36
for k,(n,b,pg,kf) in enumerate(FB,1):
    W,H=b[2]-b[0],b[3]-b[1];c=cv2.VideoCapture(n+'.mp4');V=[]
    while 1:
        ok,f=c.read()
        if not ok:break
        V.append(cv2.cvtColor(f,cv2.COLOR_BGR2RGB))
    m=np.zeros((720,1280),np.uint8);cv2.fillPoly(m,[(np.array(pg)*1280/900).round().astype(int)],255);m=cv2.GaussianBlur(m.astype(np.float32),(0,0),9)
    yy=np.arange(720);m*=np.clip(np.minimum(yy,719-yy)/70,0,1)[:,None]
    ys,xs=np.where(m>3);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    # أفضل بداية لوب: فرق أقل بين الأول والأخير (٢٫٢٥ ث = ٥٤ لقطة ثم ٣٦ بخطوة ١٫٥)
    D=54;Xf=12;sm=[cv2.resize(v,(160,90)).astype(np.float32) for v in V];s=min(range(12,len(V)-D-Xf-1),key=lambda s:np.mean([abs(sm[s+i]-sm[s+D+i]).mean() for i in range(0,Xf,3)]))
    cw,ch=round((x1-x0)*W/1280*kf),round((y1-y0)*H/720*kf);C=6;A=np.zeros((6*ch,C*cw,4),np.uint8)
    # لون الخريطة: فرق ناعم بين أول لقطة ومكانها بالخريطة
    mp=cv2.resize(np.asarray(M.crop(b)),(1280,720),interpolation=cv2.INTER_CUBIC).astype(np.float32);df=np.stack([GF(mp[...,q]-V[0][...,q].astype(np.float32),40) for q in range(3)],-1);print(n,'بداية',s,'فرق لون',abs(df).mean().round(2),(cw,ch))
    al=cv2.resize(m[y0:y1,x0:x1],(cw,ch),interpolation=cv2.INTER_AREA)
    for i in range(NF):
        t=i*1.5;g=lambda t:V[int(t)].astype(np.float32) if t==int(t) else V[int(t)]*.5+V[int(t)+1].astype(np.float32)*.5
        f=g(s+t)
        if t<Xf:a=(t+.5)/(Xf+.5);f=f*a+g(s+D+t)*(1-a)
        f=np.clip(f+df,0,255)[y0:y1,x0:x1];r,q=divmod(i,C);A[r*ch:(r+1)*ch,q*cw:(q+1)*cw]=np.dstack([cv2.resize(f,(cw,ch),interpolation=cv2.INTER_AREA),al]).round().astype(np.uint8)
    Image.fromarray(A).save(G+f'wn_f{k}.webp',quality=80,alpha_quality=90,method=5);print(A.shape)
    B=[b[0]+x0*W/1280,b[1]+y0*H/720,b[0]+x1*W/1280,b[1]+y1*H/720];FJ.append([round(v/FU,3) for v in B])
    q=cv2.resize(m,(W,H));FM[b[1]:b[3],b[0]:b[2]]=np.maximum(FM[b[1]:b[3],b[0]:b[2]],q.astype(np.uint8))
# ٣) الأنهار مفرودة
Z=np.load('/tmp/anhar.npz');w=Z['w'].astype(np.float32);S=w.shape[0]
ma=cv2.erode(w,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)));ma=cv2.GaussianBlur(ma,(0,0),2.2);ma*=1-cv2.resize(FM,(S,S),interpolation=cv2.INTER_AREA)/255.
RGB=np.asarray(M.resize((S,S),Image.LANCZOS)).astype(np.float32)
wb=cv2.GaussianBlur(w,(0,0),7)+1e-3;BL=np.stack([cv2.GaussianBlur(RGB[...,q]*w,(0,0),7)/wb for q in range(3)],-1)
BH,PW,AW=64,56,2048;VK=1.25;rows=[];segs=[];cx=0;cy=0;AT=np.zeros((2048,AW,4),np.float32);J=[]
for n in Z['names']:
    C,h,s=Z[n+'_C'],Z[n+'_h'],Z[n+'_s'];L_=s[-1];ed=lambda p:min(p[0],p[1],S-p[0],S-p[1])<30
    # قطع بطول الأطلس
    ss=0
    while ss<L_-1e-6:
        e=min(L_,ss+(AW-8)/PW);nx=int(np.ceil((e-ss)*PW))
        if cx+nx+4>AW:cx=0;cy+=BH+4
        u=ss+(np.arange(-2,nx+2)+.5)*(e-ss)/nx;X_,Y_,H_=(np.interp(u,s,q) for q in (C[:,0],C[:,1],h));g=np.c_[np.interp(u+.02,s,C[:,0])-np.interp(u-.02,s,C[:,0]),np.interp(u+.02,s,C[:,1])-np.interp(u-.02,s,C[:,1])];g/=np.hypot(*g.T)[:,None]+1e-9
        v=((np.arange(-2,BH+2)+.5)/BH*2-1)*VK;px=X_+(-g[:,1])*H_*v[:,None];py=Y_+g[:,0]*H_*v[:,None]
        al=MC(ma,[py,px],order=1,mode='nearest')
        if n!='Z':
            if not ed(C[0]):al*=np.clip(u/.8,0,1)
            if not ed(C[-1]):al*=np.clip((L_-u)/.8,0,1)
        bl=np.stack([GF(MC(BL[...,q],[py,px],order=1,mode='nearest'),(1.5,26)) for q in range(3)],-1)
        AT[cy:cy+BH+4,cx:cx+nx+4]=np.dstack([bl,al*255])[:, :nx+4]
        # مجسم
        k=max(2,int(np.ceil((e-ss)/.35)));us=np.linspace(ss,e,k+1);X_,Y_,H_=(np.interp(us,s,q) for q in (C[:,0],C[:,1],h));g=np.c_[np.interp(us+.05,s,C[:,0])-np.interp(us-.05,s,C[:,0]),np.interp(us+.05,s,C[:,1])-np.interp(us-.05,s,C[:,1])];g/=np.hypot(*g.T)[:,None]
        q=1000/S;J.append([cx+2,cy+2,nx,round(float(ss),3),round(float(e),3),[round(float(z),2) for z in np.c_[X_*q,Y_*q,-g[:,1]*H_*VK*q,g[:,0]*H_*VK*q].ravel()]])
        cx+=nx+4;ss=e
AH=cy+BH+4;AT=AT[:AH];Image.fromarray(AT.clip(0,255).round().astype(np.uint8)).save(G+'wn_riv.webp',quality=82,alpha_quality=92,method=5)
json.dump(dict(aw=AW,ah=AH,bh=BH,cw=CW,ch=CH,pd=PD,riv=J,f=FJ),open('/tmp/wn.json','w'),separators=(',',':'));print('أطلس',AH,'قطع',len(J));import os
for f in ('wn_flow','wn_riv','wn_f1','wn_f2','wn_f3'):print(f,os.path.getsize(G+f+'.webp')//1024,'ك')
print(os.path.getsize('/tmp/wn.json')//1024)
