from PIL import Image, ImageChops, ImageStat
import numpy as np, cv2
b=Image.open('m01b.jpg').convert('RGB').resize((2048,2048),Image.LANCZOS)
a=Image.open('in_m01b.jpg').convert('RGB')
print([ImageStat.Stat(ImageChops.difference(a.crop(c),b.crop(c))).mean for c in [(1536,0,2048,2048),(0,1536,2048,2048)]])
x=np.array(b)
# الطريق كان يدخل داخل الأخدود: ننهيه قبله بشوي
f=x.astype(int);r,g,bl=f[...,0],f[...,1],f[...,2]
road=((r>g+4)&(r>140)&(g>115)).astype(np.uint8)
reg=np.zeros_like(road)
cv2.fillPoly(reg,[np.array([[590,600],[720,590],[900,660],[950,790],[860,840],[760,720],[600,670]])],1)
m=cv2.dilate(road&reg,np.ones((25,25),np.uint8))
# رقعة عشب من جنب الطريق بدل الطريق
src=np.roll(np.roll(x,-170,0),110,1)
w=cv2.GaussianBlur(m.astype(np.float32),(0,0),7)[...,None]
x=(x*(1-w)+src*w).astype(np.uint8)
# عشب أعلى اليسار طالع مصفر: نطابقه مع باقي العشب
f=x.astype(int);r,g,bl=f[...,0],f[...,1],f[...,2]
gm=(((g-r)>=-2)&((g-bl)>18)&(g>95)).astype(np.float32)
low=cv2.GaussianBlur(x*gm[...,None],(0,0),45)/(cv2.GaussianBlur(gm,(0,0),45)[...,None]+1e-6)
yell=np.clip((low[...,0]-95)/30,0,1)[...,None]
w=cv2.GaussianBlur(gm,(0,0),2)[...,None]*yell
x=np.clip(x+(np.array([92,151,110])-low)*w,0,255).astype(np.uint8)
Image.fromarray(x).crop((300,300,1300,1100)).save('/tmp/claude-0/s/376963773880/scratchpad/r.jpg')
n=Image.open('all.jpg').convert('RGB')
yy,xx=np.mgrid[0:2048,0:2048].astype(float)
al=np.clip((1856-xx)/256,0,1)*np.clip((1856-yy)/256,0,1)
n.paste(Image.fromarray(x),(0,0),Image.fromarray((al*255).astype('uint8')));n.save('all.jpg',quality=93)
