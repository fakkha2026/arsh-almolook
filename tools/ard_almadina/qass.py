# يقص الأرض ويمزج أطرافها بعشب الخريطة: ct_ard_1/2.webp + ct_ard_n_1/2.webp
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
im=Image.open('/home/claude/v3/ard2x.png');B=(30,230,2550,1330);Z=1.7
im=im.crop([v*2 for v in B]).resize((round((B[2]-B[0])*Z),round((B[3]-B[1])*Z)),Image.LANCZOS);W,H=im.size
P=[(585,300),(660,235),(930,370),(1080,325),(1190,285),(1420,285),(1530,325),(1680,360),(1930,240),(2010,300),(2540,640),(2370,790),(2140,960),(2260,1100),(2170,1150),(2030,1110),(1865,1235),(1720,1160),(1400,1290),(1340,1320),(1245,1320),(1110,1305),(797,1315),(470,1130),(400,1150),(340,1105),(440,1040),(550,980),(45,665)]
m=Image.new('L',(W//4,H//4),0);ImageDraw.Draw(m).polygon([((x-B[0])*Z/4,(y-B[1])*Z/4) for x,y in P],fill=255)
m=m.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(9)).resize((W,H),Image.BICUBIC)
a=np.asarray(im).astype(float);al=np.asarray(m).astype(float)
Yy,Xx=np.mgrid[:H,:W].astype(float);e=np.minimum(np.minimum(Yy,H-1-Yy),np.minimum(Xx,W-1-Xx));al*=np.clip(e/60,0,1)
G=np.asarray(Image.open('../../ct_grass.webp').convert('RGB')).reshape(-1,3).mean(0)
o=(al<190)&(al>20)&(a[...,1]>a[...,0]*1.08);g=a[o].mean(0);print('عشب',g,G)
gr=np.clip((a[...,1]-np.maximum(a[...,0],a[...,2])-8)/18,0,1)*np.clip((a[...,1]-95)/40,0,1);gr=np.asarray(Image.fromarray((gr*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5)))/255.
a=a*(1-gr[...,None]*.9)+a*(G/g)*gr[...,None]*.9
def out(x,n):
    r=Image.fromarray(np.dstack([x,al]).clip(0,255).astype('uint8'));h=W//2
    r.crop((0,0,h,H)).save(f'../../{n}_1.webp',quality=86,method=6);r.crop((h,0,W,H)).save(f'../../{n}_2.webp',quality=86,method=6)
out(a,'ct_ard')
n=a*(np.array([.585,.604,.95])*gr[...,None]+np.array([.47,.52,.67])*(1-gr[...,None]));yy,xx=np.mgrid[:H,:W]
for x,y in [(1193,315),(1413,315),(977,512),(1694,545),(973,707),(1614,706),(827,735),(1520,765),(1219,835),(1368,835),(1757,790),(1809,915),(665,975),(553,950),(1835,380),(2035,945),(1357,995)]:
    d=((xx-(x-B[0])*Z)**2+((yy-(y-B[1])*Z)*1.3)**2)/(70.**2);n+=np.exp(-d)[...,None]*np.array([85,56,16])
out(n,'ct_ard_n');print(W,H)
