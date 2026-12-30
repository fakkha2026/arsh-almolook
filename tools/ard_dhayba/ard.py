# ٣٠ ديسمبر: الأرض الذايبة لكل المظاهر والموارد وحصون البرابرة — نفس عشب القلعة الأساسية (qs_asas*g)
# التشغيل: ard.py 139,167,78 — الناتج qg_<اسم>.webp: النص الأول أرض تحت المبنى، والثاني حشائش قدّام حافته.
# المساحة ثابتة بوحدة عرض الصورة: س من -.2 إلى 1.2، ص من (أسفل الصورة -.75) إلى (+.2)
import numpy as np,cv2,glob,os,sys
from PIL import Image,ImageDraw
from scipy import ndimage as nd
R=os.path.dirname(os.path.abspath(__file__))+'/../../'
K=2;W=400*K;OW,OH=int(W*1.4),int(W*.95);PX,PT=int(W*.2),int(W*.75)
sm=lambda x:(lambda x:x*x*(3-2*x))(np.clip(x,0,1))
# لون العشب من حلقة القلعة الأساسية
a=np.array(Image.open(R+'qs_asas2g.webp').convert('RGBA')).astype(np.float32);h=cv2.cvtColor(a[...,:3].astype(np.uint8),cv2.COLOR_RGB2HSV)
m=(a[...,3]>150)&(h[...,0]>34)&(h[...,0]<75)&(h[...,1]>70)&(np.arange(a.shape[0])[:,None]>590);TG=a[m][:,:3].mean(0);print('عشب',TG)
g=Image.open(R+'gmush4_0.webp').convert('RGB').resize((1300,1300),Image.LANCZOS);g=np.array(g).astype(np.float32);g=np.tile(g,(2,2,1))[:OH,300:300+OW]
lum=g.mean(2,keepdims=True);TG=np.array([float(v) for v in sys.argv[1].split(",")]) if len(sys.argv)>1 else TG;TX=TG+(g-g.mean((0,1)))*.5
def blades(d,r,x,y,s,al=255):
  for _ in range(r.randint(4,8)):
    dx=r.uniform(-.5,.5)*s;tip=(x+dx*1.7,y-s*r.uniform(.6,1.15));c=TG+r.uniform(-8,38)+np.array([8,10,-12])*r.uniform(0,1);b=x+dx*.7;t=s*.085
    d.polygon([(b-t,y),tip,(b+t,y)],fill=tuple(int(v) for v in np.clip(c,0,255))+(al,))
def make(src,out,seed):
  im=Image.open(R+src).convert('RGBA');im=im.resize((W,round(W*im.height/im.width)),Image.LANCZOS);A=np.array(im)[...,3]
  bot=np.nonzero((A>120).sum(1)>2)[0][-1];cv=Image.new('L',(OW,OH));cv.paste(Image.fromarray(A),(PX,PT-im.height));S=np.array(cv)>120
  ys=np.where(S.any(0),OH-1-S[::-1].argmax(0),-1);xs=np.nonzero(ys>=0)[0];yb=ys[xs].max();xb=np.median(xs[ys[xs]>=yb-3])
  q=np.array([[x,ys[x]] for x in xs if yb-ys[x]<=.62*abs(x-xb)+.07*W and yb-ys[x]<.36*W],np.int32)
  F=np.zeros((OH,OW),np.uint8);cv2.fillPoly(F,[cv2.convexHull(q)],1)
  sy=1.45;big=cv2.resize(1-F,(OW,int(OH*sy)),interpolation=cv2.INTER_NEAREST);D=cv2.resize(nd.distance_transform_edt(big).astype(np.float32),(OW,OH))
  r=np.random.RandomState(seed);n=cv2.GaussianBlur(r.rand(OH,OW).astype(np.float32),(0,0),13);n=(n-n.mean())/n.std();n2=cv2.GaussianBlur(r.rand(OH,OW).astype(np.float32),(0,0),4);n2=(n2-n2.mean())/n2.std()
  al=sm(1.12-D/(W*.15)+n*.13+n2*.04)*(D<W*.19);al*=sm((W*.19-D)/(W*.05))
  sh=np.exp(-D/(W*.018))[...,None]*.22;rgb=TX*(1-sh)
  U=Image.fromarray(np.dstack([np.clip(rgb,0,255),al*255]).astype(np.uint8),'RGBA');d=ImageDraw.Draw(U)
  # حشائش وحصى على الأرض
  P=np.argwhere((D>W*.02)&(al>.75))
  for i in r.permutation(len(P))[:26]:
    y,x=P[i]
    if r.rand()<.24:
      s=W*r.uniform(.007,.014);d.ellipse((x-s,y-s*.4,x+s,y+s*.75),fill=(78,92,60,200));d.ellipse((x-s,y-s*.65,x+s,y+s*.5),fill=(150,146,136,255));d.ellipse((x-s*.7,y-s*.6,x+s*.4,y),fill=(178,174,163,255))
    else:blades(d,r,x,y,W*r.uniform(.016,.026))
  # حشائش قدّام الحافة (تغطي خط القص)
  T=Image.new('RGBA',(OW,OH));d=ImageDraw.Draw(T);x=q[:,0].min()
  Y={int(a):int(b) for a,b in q}
  while x<q[:,0].max():
    if x in Y and S[max(0,Y[x]-4),x]:blades(d,r,x,Y[x]+W*.012,W*r.uniform(.016,.034))
    x+=int(W*r.uniform(.006,.028))
  o=Image.new('RGBA',(OW//K,OH//K*2));o.paste(U.resize((OW//K,OH//K),Image.LANCZOS),(0,0));o.paste(T.resize((OW//K,OH//K),Image.LANCZOS),(0,OH//K));o.save(R+out,quality=82,method=6)
L=[os.path.basename(f) for f in sorted(glob.glob(R+'qs_*.webp')) if 'asas' not in f]+[f'rsmg_{t}.webp' for t in('food','wood','stone','gold')]+[f'bfn{i}.webp' for i in(1,2,3)]
for i,f in enumerate(L):
  n=f[:-5].replace('qs_','');make(f,f'qg_{n}.webp',i+1)
# ورقة فحص
n=7;Z=250;o=Image.new('RGB',(n*Z*7//5,((len(L)+n-1)//n)*300),(200,175,130));ImageDraw.Draw(o).rectangle((0,600,o.width,o.height),fill=(125,160,75))
for i,f in enumerate(L):
  s=Image.open(R+'qg_'+f[:-5].replace('qs_','')+'.webp');w=Z*.8;ox,oy=i%n*Z*7//5+35,i//n*300+250;hh=s.height//2
  k=Image.open(R+f).convert('RGBA');k=k.resize((int(w),int(w*k.height/k.width)))
  for p,b in((0,None),(1,None),(2,None)):
    if p==1:o.paste(k,(ox,oy-k.height),k);continue
    c=s.crop((0,hh*(p//2),s.width,hh*(p//2+1))).resize((int(w*1.4),int(w*.95)));o.paste(c,(int(ox-.2*w),int(oy-.75*w)),c)
o.save('/tmp/z.png');print(o.size)
