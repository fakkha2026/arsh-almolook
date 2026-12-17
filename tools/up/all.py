import os,sys,glob,numpy as np,cv2,ncnn,time
from PIL import Image
R='/home/claude/arsh-almolook';O='/home/claude/up/out';os.makedirs(O,exist_ok=True)
net=ncnn.Net();net.opt.num_threads=2;net.load_param('models/realesr-animevideov3-x2.param');net.load_model('models/realesr-animevideov3-x2.bin')
def up(im):
  H,W,_=im.shape;T,P,s=256,12,2;out=np.zeros((H*s,W*s,3),np.float32)
  for y in range(0,H,T):
    for x in range(0,W,T):
      y0,x0=max(0,y-P),max(0,x-P);y1,x1=min(H,y+T+P),min(W,x+T+P)
      tt=np.ascontiguousarray(im[y0:y1,x0:x1].transpose(2,0,1));mm=ncnn.Mat(tt);ex=net.create_extractor();ex.input('data',mm);_,o=ex.extract('output');o=np.array(o).transpose(1,2,0)
      oy,ox=(y-y0)*s,(x-x0)*s;h,w=(min(y+T,H)-y)*s,(min(x+T,W)-x)*s;out[y*s:y*s+h,x*s:x*s+w]=o[oy:oy+h,ox:ox+w]
  return np.clip(out,0,1)
cache={}
def ld(p,i,j):
  f=f'{R}/{p}{i}_{j}.webp'
  if not os.path.exists(f):return None
  return np.asarray(Image.open(f).convert('RGB')).astype(np.float32)/255.
S=1248;PD=24
for p in (sys.argv[1:] or ['gmu_','gmun_']):
  for f in sorted(glob.glob(f'{R}/{p}*.webp'),key=lambda f:(f.find('_1_2.')<0)):
    n=os.path.basename(f);i,j=map(int,n[len(p):-5].split('_'))
    dst=f'{O}/{n}'
    if os.path.exists(dst):continue
    c=ld(p,i,j);N=c.shape[0]
    big=np.zeros((N+2*PD,N+2*PD,3),np.float32)
    for di in(-1,0,1):
      for dj in(-1,0,1):
        t=c if di==dj==0 else ld(p,i+di,j+dj)
        if t is None:continue
        ys=PD+dj*N;xs=PD+di*N
        a0,a1=max(0,ys),min(N+2*PD,ys+N);b0,b1=max(0,xs),min(N+2*PD,xs+N)
        big[a0:a1,b0:b1]=t[a0-ys:a1-ys,b0-xs:b1-xs]
    # edges with no neighbor: reflect
    u=up(big)[2*PD:2*PD+2*N,2*PD:2*PD+2*N]
    uo=cv2.resize(u,(S,S),interpolation=cv2.INTER_AREA)*255
    o=cv2.resize(c,(S,S),interpolation=cv2.INTER_CUBIC)*255
    g=cv2.cvtColor(np.clip(uo,0,255).astype(np.uint8),cv2.COLOR_RGB2GRAY).astype(np.float32)
    e=np.hypot(cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3),cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3))
    m=cv2.GaussianBlur(np.clip((e-25)/50,0,1),(0,0),3*S/1664)[...,None]
    r=np.clip(o*(1-m)+uo*m,0,255).astype(np.uint8)
    Image.fromarray(r).save(dst,'WEBP',quality=82,method=4)
    print(n,flush=True)
print('ALLDONE',flush=True)
