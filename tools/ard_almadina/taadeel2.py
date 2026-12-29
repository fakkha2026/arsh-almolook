# ٢٩ ديسمبر ٢:٢٦ م: حذف طرف الشارع اللي يسار تحت (بعد التقاطع) -> يعدّل ard_final.png (يشتغل مرة وحدة بعد taadeel.py)
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy.ndimage import map_coordinates
I=Image.open('ard_final.png').convert('RGB');W,H=I.size
c=lambda x,y:(250+x/4,680+y/4)          # إحداثيات القص المكبر ٤ مرات
def mask(P,f):
    m=Image.new('L',(W*4,H*4),0);ImageDraw.Draw(m).polygon([(x*4,y*4) for x,y in P],fill=255);return m.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(f))
A,B=c(765,331),c(932,461)
t=Image.new('RGB',(W,H));t.paste(I,(0,-70));S=np.asarray(I).astype(float)
I.paste(t,(0,0),mask([c(752,322),A,B,c(945,468),c(900,500),c(300,835),c(60,760),c(60,690),c(400,505)],1))
# حافة الشارع: نفس حافة الشارع الصغير، مايلة على خط الوصل
a=np.asarray(I).astype(float);yy,xx=np.mgrid[:H,:W].astype(float)
s0=.586;s1=(B[1]-A[1])/(B[0]-A[0]);X0,Y0=c(1050,461+118*.586)
sx=xx-A[0]+X0;sy=yy-(A[1]+s1*(xx-A[0]))+Y0+s0*(xx-A[0])
w=np.stack([map_coordinates(S[...,k],[sy,sx],order=1,mode='nearest') for k in range(3)],-1)
m=np.asarray(mask([(A[0]-1,A[1]-6),(B[0]+1,B[1]-6),(B[0]+1,B[1]+3),(A[0]-1,A[1]+3)],.6)).astype(float)[...,None]/255
o=Image.fromarray((a*(1-m)+w*m).clip(0,255).astype('uint8'));o.save('ard_final.png')
o.crop((250,680,700,980)).resize((1800,1200),3).save('/tmp/a.png')
