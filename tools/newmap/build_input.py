# يبني مدخل المربع N: قص المخطط + أطراف المربعات الجاهزة من رسم جيمني
import sys, json, os
from PIL import Image
import numpy as np
S=2048/288  # نفس مقياس المربع ١
B=json.load(open('pieces64/boxes.json'))
ov=Image.open('overview_v1.jpg').convert('RGB')
n=int(sys.argv[1]); x0,y0,x1,y1=B[str(n)]
W,H=round((x1-x0)*S),round((y1-y0)*S)
img=np.asarray(ov.crop((x0,y0,x1,y1)).resize((W,H),Image.LANCZOS)).astype(float)
done=np.zeros((H,W))
for k,(a0,b0,a1,b1) in B.items():
    p=f'gemini64/m{int(k):02d}.jpg'
    if int(k)==n or not os.path.exists(p): continue
    ix0,iy0,ix1,iy1=max(x0,a0),max(y0,b0),min(x1,a1),min(y1,b1)
    if ix0>=ix1 or iy0>=iy1: continue
    g=Image.open(p).convert('RGB'); gs=g.size[0]/(a1-a0), g.size[1]/(b1-b0)
    cut=g.crop((round((ix0-a0)*gs[0]),round((iy0-b0)*gs[1]),round((ix1-a0)*gs[0]),round((iy1-b0)*gs[1])))
    px,py=round((ix0-x0)*S),round((iy0-y0)*S); pw,ph=round((ix1-x0)*S)-px,round((iy1-y0)*S)-py
    img[py:py+ph,px:px+pw]=np.asarray(cut.resize((pw,ph),Image.LANCZOS)).astype(float); done[py:py+ph,px:px+pw]=1
img[done==0]=255  # الباقي أبيض وجيمني يعبّيه
Image.fromarray(img.clip(0,255).astype('uint8')).save(f'input64/madkhal_{n:02d}.jpg',quality=93)
print(n,W,H,done.mean())
