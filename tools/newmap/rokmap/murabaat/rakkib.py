# يركب المربعات المرسومة الموجودة (rNN.jpg) على الخريطة الكاملة gm_3c + قطع اللعب gmpr_N
import glob,re,os
from PIL import Image
R='/home/claude/arsh-almolook/';D=os.path.dirname(os.path.abspath(__file__))+'/'
base=Image.open(D+'gm_3c_asl.png').convert('RGB');k=2048/1000;Q=1000/6;done=[]
for f in sorted(glob.glob(D+'r[0-9][0-9].jpg')):
  n=int(re.findall(r'r(\d+)',f)[-1]);im=Image.open(f).convert('RGB');W=im.width;a=int(W*.12/1.24);b=int(W*1.12/1.24)
  core=im.crop((a,a,b,b));core.resize((1536,1536),Image.LANCZOS).save(R+f'gmpr_{n}.webp',quality=84,method=6)
  i,j=(n-1)%6,(n-1)//6;x0,y0,x1,y1=round(i*Q*k),round(j*Q*k),round((i+1)*Q*k),round((j+1)*Q*k)
  base.paste(core.resize((x1-x0,y1-y0),Image.LANCZOS),(x0,y0));done.append(n)
base.save(R+'gm_3c.webp',quality=88);base.resize((820,820),Image.LANCZOS).save(R+'gm_3cs.webp',quality=82)
print('المربعات:',done)
