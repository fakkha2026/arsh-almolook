import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
ok=np.load(__import__('sys').argv[1]);out=__import__('sys').argv[2]
P=np.load('P.npy');Wt=np.load('W.npy')
im=Image.open('/home/claude/arsh-almolook/gm_3.webp').convert('RGBA');W,H=im.size;s=H/1000
ov=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(ov)
for cy in range(100):
  for cx in range(144):
    x0=cx*10*s;y0=cy*10*s
    if ok[cy,cx]: d.rectangle([x0+1,y0+1,x0+10*s-1,y0+10*s-1],fill=(40,230,60,120))
if len(__import__('sys').argv)>3:
  o=np.zeros((500,720,4),np.uint8);o[P>0.5]=(255,0,0,110);o[Wt>0]=(0,80,255,150)
  ov=Image.alpha_composite(ov,Image.fromarray(o).resize(im.size,Image.NEAREST))
out_=Image.alpha_composite(im,ov);d=ImageDraw.Draw(out_)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',34)
for gx in range(0,1441,100):
  X=gx*s;d.line([X,0,X,H],fill=(255,255,255,200),width=2);d.text((X+6,6),str(gx),font=f,fill='white',stroke_width=3,stroke_fill='black')
for gy in range(100,1001,100):
  Y=gy*s;d.line([0,Y,W,Y],fill=(255,255,255,200),width=2);d.text((6,Y-40),str(gy),font=f,fill='white',stroke_width=3,stroke_fill='black')
out_.convert('RGB').save(out,quality=88)
