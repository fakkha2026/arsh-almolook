# يركب المربعات المرسومة (rNN.jpg) — مع دمج ناعم بين كل مربع وجيرانه (من هوامشهم) — على gm_3c + قطع اللعب gmpr_N
import glob,re,os,numpy as np
from PIL import Image
R='/home/claude/arsh-almolook/';D=os.path.dirname(os.path.abspath(__file__))+'/'
SZ=2048;a=int(SZ*.12/1.24);b=int(SZ*1.12/1.24);step=b-a;BW=int(step*.09)   # عرض منطقة الدمج
imgs={}
for f in glob.glob(D+'r[0-9][0-9].jpg'):
  n=int(re.findall(r'r(\d+)\.jpg',f)[-1]);imgs[n]=np.asarray(Image.open(f).convert('RGB').resize((SZ,SZ),Image.LANCZOS),np.float32)
base=Image.open(D+'gm_3c_asl.png').convert('RGB');k=2048/1000;Q=1000/6
M=np.zeros((6*step,6*step,3),np.uint8)
ramp=np.clip(1-np.arange(step)/BW,0,1)*.5            # ٠٫٥ عند الحافة ← ٠ للداخل
for n,I in sorted(imgs.items()):
  i,j=(n-1)%6,(n-1)//6;core=I[a:b,a:b].copy();acc=np.zeros_like(core);wsum=np.zeros((step,step),np.float32)
  for di,dj,wy in [(1,0,ramp[::-1][None,:]),(-1,0,ramp[None,:]),(0,1,ramp[::-1][:,None]),(0,-1,ramp[:,None])]:
    m=n+di+6*dj
    if not(0<=i+di<6 and 0<=j+dj<6) or m not in imgs:continue
    J=imgs[m];ys,xs=a-dj*step,a-di*step                 # نفس المكان في صورة الجار (من هامشه)
    nb=J[max(0,ys):ys+step,max(0,xs):xs+step]
    if nb.shape[:2]!=(step,step):continue
    w=np.broadcast_to(wy,(step,step)).astype(np.float32)
    acc+=nb*w[...,None];wsum+=w
  wsum=np.minimum(wsum,1);core=(core*(1-wsum[...,None])+acc).clip(0,255).astype(np.uint8)
  M[j*step:(j+1)*step,i*step:(i+1)*step]=core
if os.path.exists(D+'islah.py'):
  import importlib.util as U;sp=U.spec_from_file_location('islah',D+'islah.py');mod=U.module_from_spec(sp);sp.loader.exec_module(mod);mod.apply(M,step)
if os.path.exists(D+'markaz.py'):                     # ساحة قلعة الظلام (جبال مربعة بأربع بوابات)
  import importlib.util as U;sp=U.spec_from_file_location('markaz',D+'markaz.py');mod=U.module_from_spec(sp);sp.loader.exec_module(mod);mod.apply(M,step)
np.save('/tmp/mosaic.npy',M)
np.save('/tmp/mosaic_step.npy',np.array([step]))
for n in sorted(imgs):
  i,j=(n-1)%6,(n-1)//6;core=M[j*step:(j+1)*step,i*step:(i+1)*step]
  Image.fromarray(core).resize((1536,1536),Image.LANCZOS).save(R+f'gmpr_{n}.webp',quality=84,method=6)
  x0,y0,x1,y1=round(i*Q*k),round(j*Q*k),round((i+1)*Q*k),round((j+1)*Q*k)
  base.paste(Image.fromarray(core).resize((x1-x0,y1-y0),Image.LANCZOS),(x0,y0))
Image.fromarray(M).resize((3000,3000),Image.LANCZOS).save('/tmp/mosaic.png');base.save(R+'gm_3c.webp',quality=88);base.resize((820,820),Image.LANCZOS).save(R+'gm_3cs.webp',quality=82)
base.crop((0,0,int(6*Q*k),int(2*Q*k))).save('/tmp/stitch.jpg',quality=90)
print('المربعات:',sorted(imgs))
