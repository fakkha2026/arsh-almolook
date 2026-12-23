# يركب المربعات المرسومة (rNN.jpg) — مع دمج ناعم بين كل مربع وجيرانه (من هوامشهم) — على gm_3c + قطع اللعب gmpr_N
import glob,re,os,numpy as np
from PIL import Image
R='/home/claude/arsh-almolook/';D=os.path.dirname(os.path.abspath(__file__))+'/'
SZ=2048;a=int(SZ*.12/1.24);b=int(SZ*1.12/1.24);step=b-a;BW=int(step*.09)   # عرض منطقة الدمج
imgs=range(1,37)
base=Image.open(D+'gm_3c_asl.png').convert('RGB');k=2048/1000;Q=1000/6
import sys;sys.path.insert(0,D);import wasl            # ٢٣ ديسمبر: وصل بدون خطوط (الدمج القديم كان ما يشتغل أبداً)
X=wasl.build();np.save('/tmp/mosaic_ext.npy',X);M=X[a:a+6*step,a:a+6*step].copy();del X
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
