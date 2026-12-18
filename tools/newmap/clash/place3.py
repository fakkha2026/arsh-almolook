from PIL import Image, ImageFilter
import numpy as np, cv2, sys
base=Image.open('kharita_clash_v2.jpg').convert('RGB'); A=np.asarray(base)
hsv=cv2.cvtColor(A,cv2.COLOR_RGB2HSV)
g=((hsv[...,0]>=32)&(hsv[...,0]<=48)&(hsv[...,1]>120)&(hsv[...,2]>130)).astype(np.uint8)
g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
g=cv2.morphologyEx(g,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
dist=cv2.distanceTransform(g,cv2.DIST_L2,5)
m=base.convert('RGBA')
civs=['fr3','ar2','es1','vk3','mn2','es3','ar1','fr2','mn3','vk1','ar3','fr1','es2','vk2','mn1']
W={'1':140,'2':180,'3':230}
yy,xx=np.mgrid[:2048,:2048]
taken=((xx-1024)**2+(yy-1024)**2<300**2)
spots=[]
for f in civs:
    w=W[f[-1]]; r=w*0.33
    d=dist.copy(); d[taken]=0; d[:90]=0;d[-90:]=0;d[:,:90]=0;d[:,-90:]=0
    if d.max()<r: continue
    y,x=np.unravel_index(np.argmax(d),d.shape)
    spots.append((f,int(x),int(y),w)); taken|=((xx-x)**2+(yy-y)**2<(w*0.95)**2)
for f,x,y,w in sorted(spots,key=lambda s:s[2]):
    im=Image.open(f+'.webp'); h=round(w*im.height/im.width); im=im.resize((w,h),Image.LANCZOS)
    X,Y=x-w//2,y-int(h*.6)
    a=np.asarray(im)[...,3]
    sh=Image.fromarray((a*0.5).astype('uint8')).filter(ImageFilter.GaussianBlur(w*0.03))
    shi=Image.new('RGBA',im.size,(10,30,5,0)); shi.putalpha(sh)
    m.alpha_composite(shi,(X+int(w*.06),Y+int(h*.05))); m.alpha_composite(im,(X,Y))
print(spots)
o=m.convert('RGB'); o.save('maayana3.jpg',quality=90)
t=o.copy(); t.thumbnail((1200,1200)); t.save('/tmp/m3.jpg')
