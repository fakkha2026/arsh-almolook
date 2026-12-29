# ٢٩ ديسمبر ٣:٠٣ م: حذف طرف الشارع اللي يمين تحت الرماة -> يعدّل ard_final.png (مرة وحدة بعد taadeel2.py)
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy.ndimage import map_coordinates
I=Image.open('ard_final.png').convert('RGB');W,H=I.size
c=lambda x,y:(1330+x/4,640+y/4)
def mask(P,f):
    m=Image.new('L',(W*4,H*4),0);ImageDraw.Draw(m).polygon([(x*4,y*4) for x,y in P],fill=255);return m.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(f))
A,B=c(704,581),c(906,463)
t=Image.new('RGB',(W,H));t.paste(I,(62,-74));S=np.asarray(I).astype(float)
I.paste(t,(0,0),mask([A,B,c(1000,503),c(1300,672),c(1720,895),c(1720,940),c(1440,1002),c(1050,785),c(704,594)],.9))
a=np.asarray(I).astype(float);yy,xx=np.mgrid[:H,:W].astype(float)
s0=-.567;s1=(B[1]-A[1])/(B[0]-A[0]);X0,Y0=c(400,980-400*.567)
sx=xx-A[0]+X0;sy=yy-(A[1]+s1*(xx-A[0]))+Y0+s0*(xx-A[0])
w=np.stack([map_coordinates(S[...,k],[sy,sx],order=1,mode='nearest') for k in range(3)],-1)
m=np.asarray(mask([(A[0]-1,A[1]-6),(B[0]+1,B[1]-6),(B[0]+1,B[1]+3),(A[0]-1,A[1]+3)],.6)).astype(float)[...,None]/255
o=Image.fromarray((a*(1-m)+w*m).clip(0,255).astype('uint8'));o.save('ard_final.png')
o.crop((1330,640,1780,940)).resize((1800,1200),3).save('/tmp/a.png')
