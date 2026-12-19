import json,sys,os,numpy as np
from PIL import Image
S=2048/357; B=json.load(open('boxes.json')); ov=Image.open('../kharita_clash_v2.jpg').convert('RGB')
n=int(sys.argv[1]); x0,y0,x1,y1=B[n-1]; W,H=round((x1-x0)*S),round((y1-y0)*S)
dalil=ov.crop((x0,y0,x1,y1)).resize((W,H),Image.LANCZOS); dalil.save(f'input/dalil_{n:02d}.jpg',quality=92)
img=np.full((H,W,3),255,np.uint8); done=np.zeros((H,W),bool)
for k,(a0,b0,a1,b1) in enumerate(B,1):
    f=f'gemini/m{k:02d}.jpg'
    if k==n or not os.path.exists(f): continue
    ix0,iy0,ix1,iy1=max(x0,a0),max(y0,b0),min(x1,a1),min(y1,b1)
    if ix0>=ix1 or iy0>=iy1: continue
    g=Image.open(f).convert('RGB').resize((round((a1-a0)*S),round((b1-b0)*S)),Image.LANCZOS)
    cx0,cy0=round((ix0-a0)*S),round((iy0-b0)*S); cx1,cy1=round((ix1-a0)*S),round((iy1-b0)*S)
    piece=np.asarray(g.crop((cx0,cy0,cx1,cy1)))
    px,py=round((ix0-x0)*S),round((iy0-y0)*S)
    h,w=min(piece.shape[0],H-py),min(piece.shape[1],W-px)
    img[py:py+h,px:px+w]=piece[:h,:w]; done[py:py+h,px:px+w]=True
Image.fromarray(img).save(f'input/madkhal_{n:02d}.jpg',quality=92)
print(n,(W,H),done.mean())
