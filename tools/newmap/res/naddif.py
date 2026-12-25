# تنظيف الخلفية الوردية: python3 naddif.py food  ← يكتب rsmg_food.webp بالجذر
import cv2,numpy as np,sys,os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/';n=sys.argv[1]
a=cv2.imread(D+n+'.jpg').astype(np.float32);b,g,r=cv2.split(a)
pink=np.minimum(r,b)-g                      # قوة اللون الوردي
al=np.clip((140-pink)/100,0,1)
al[al<.05]=0
# إزالة اللون الوردي المنعكس على الحواف
e=cv2.dilate((al<.99).astype(np.uint8),np.ones((9,9),np.uint8))>0
s=np.where(e,np.clip(pink,0,None),0);r=r-s;b=b-s
al=cv2.erode(al,np.ones((3,3),np.uint8));al=cv2.GaussianBlur(al,(0,0),.8)
k,l,st,_=cv2.connectedComponentsWithStats((al>.1).astype(np.uint8))
al=al*(l==1+st[1:,4].argmax())
# نعومة طرف الأرض عشان تندمج مع عشب الخريطة
dist=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5)
hsv=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_BGR2HSV);h,sa,v=cv2.split(hsv)
low=np.zeros_like(al);ys,xs=np.nonzero(al>.5);y0,y1=ys.min(),ys.max()
low[int(y0+(y1-y0)*.5):]=1
al=np.where(low>0,al*np.clip(dist/22,0,1),al)
rgba=np.dstack([np.clip(r,0,255),np.clip(g,0,255),np.clip(b,0,255),al*255]).astype(np.uint8)
im=Image.fromarray(rgba,'RGBA');im=im.crop(im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox())
im=im.resize((512,round(512*im.height/im.width)),Image.LANCZOS)
im.save(D+'../../../rsmg_'+n+'.webp',quality=90,method=6)
g_=Image.new('RGBA',(560,im.height+48),(138,166,68,255));g_.alpha_composite(im,(24,24));g_.convert('RGB').save('/tmp/prev.jpg',quality=92)
print(im.size)
