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
# الأرضية: عشبها بلون عشب الخريطة، وطرفها يذوب فيه (بدون قاعدة طايرة)
rgb3=np.clip(np.dstack([b,g,r]),0,255).astype(np.uint8)
hsv=cv2.cvtColor(rgb3,cv2.COLOR_BGR2HSV);h,sa,v=[x.astype(np.float32) for x in cv2.split(hsv)]
E_=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k))
grass=((h>=27)&(h<=60)&(sa>60)).astype(np.uint8)
dirt=((h>=12)&(h<27)&(sa>45)&(sa<150)&(v>110)).astype(np.uint8)
ground=cv2.morphologyEx(cv2.morphologyEx(grass|dirt,cv2.MORPH_CLOSE,E_(5)),cv2.MORPH_OPEN,E_(7))
ground[:int(al.shape[0]*.46)]=0   # السقف ما هو أرض
dist=cv2.distanceTransform((al>.5).astype(np.uint8),cv2.DIST_L2,5)
nz=cv2.GaussianBlur(np.random.RandomState(1).rand(*al.shape).astype(np.float32),(0,0),9);nz=(nz-nz.mean())/nz.std()
ys,xs=np.nonzero(al>.5)
fade=np.clip((dist+nz*14-6)/90,0,1);fade=fade*fade*(3-2*fade)
w=cv2.GaussianBlur(ground.astype(np.float32),(0,0),2)
rim=np.clip((70-dist)/25,0,1)                          # أقصى الطرف: أي بقايا أرض أو ظل
w=np.maximum(w,rim*((h>=12)&(h<=60)&(v<185)&(sa>40)&(v>75)&(cv2.GaussianBlur(ground.astype(np.float32),(0,0),8)>.55)))
# الخشب (السياج والألواح) ما يذوب مع الأرض
obj=(((h<22)&(sa>95)&(v<150))|((v<85)&((h<28)|(sa<60)))).astype(np.uint8)
obj=cv2.morphologyEx(obj,cv2.MORPH_OPEN,E_(9))   # خط طرف الأرض الرفيع ما ينحسب خشب
obj=cv2.morphologyEx(obj,cv2.MORPH_CLOSE,E_(13))
k,l,st,_=cv2.connectedComponentsWithStats(obj);obj=cv2.dilate(np.isin(l,np.where(st[:,4]>2500)[0][1:]).astype(np.uint8),E_(9))>0
obj&=al>.5
w[obj]=0
al=al*(1-w*(1-fade))
target=np.array([68,166,138],np.float32)               # عشب الخريطة BGR
gm=(grass>0)&(al>.02);mean=np.array([b[gm].mean(),g[gm].mean(),r[gm].mean()])
k_=cv2.GaussianBlur(grass.astype(np.float32),(0,0),2)*.85
b,g,r=[c+k_*(target[n]-mean[n]) for n,c in enumerate((b,g,r))]
al[al<.04]=0
# خط طرف الأرض الرفيع
rm=(dist<16)&(cv2.dilate(ground,E_(21))>0)&~obj
al=np.where(rm,cv2.morphologyEx(al.astype(np.float32),cv2.MORPH_OPEN,E_(11)),al)
al[((h>135)|(h<4))&(dist<45)&(sa>40)&~obj]=0   # بقايا وردية
al[(h<22)&(v<150)&(sa>50)&(dist<34)&~obj&(np.arange(al.shape[0])[:,None]>al.shape[0]*.55)]=0   # بقايا ظل على طرف الأرض
k,l,st,_=cv2.connectedComponentsWithStats((al>.12).astype(np.uint8))
al=al*cv2.dilate(np.isin(l,np.where(st[:,4]>600)[0][1:]).astype(np.uint8),E_(3))
rgba=np.dstack([np.clip(r,0,255),np.clip(g,0,255),np.clip(b,0,255),al*255]).astype(np.uint8)
im=Image.fromarray(rgba,'RGBA');im=im.crop(im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox())
im=im.resize((512,round(512*im.height/im.width)),Image.LANCZOS)
im.save(D+'../../../rsmg_'+n+'.webp',quality=90,method=6)
g_=Image.new('RGBA',(560,im.height+48),(138,166,68,255));g_.alpha_composite(im,(24,24));g_.convert('RGB').save('/tmp/prev.jpg',quality=92)
print(im.size)
