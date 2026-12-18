import numpy as np, cv2
from PIL import Image
def cut(civ):
    im=np.asarray(Image.open(f'{civ}_src.jpg').convert('RGB'))
    f=im.astype(np.float32); m=np.minimum(f[...,0],f[...,2])-f[...,1]
    solid=(m<70).astype(np.uint8)                     # الجسم الصافي بدون الهالة الوردية
    solid=cv2.morphologyEx(solid,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    cs=solid[:,1350:1650].sum(0); cx=1350+int(np.argmin(cs)); solid[:,cx-4:cx+4]=0
    n,lab,st,_=cv2.connectedComponentsWithStats(solid,8)
    big=sorted(range(1,n),key=lambda i:-st[i,4])[:3]; big=sorted(big,key=lambda i:st[i,0])
    res=[]
    for k,i in enumerate(big,1):
        x,y,w,h=st[i,:4]; p=70
        x0,y0,x1,y1=max(0,x-p),max(0,y-p),min(im.shape[1],x+w+p),min(im.shape[0],y+h+p)
        s=(lab[y0:y1,x0:x1]==i).astype(np.uint8)
        # سد الفراغات داخل القاعدة
        cnts,_=cv2.findContours(s,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
        s=np.zeros_like(s); cv2.drawContours(s,cnts,-1,1,-1)
        c=im[y0:y1,x0:x1].copy()
        # لون الأطراف من أقرب بكسل سليم (بدون وردي)
        inner=cv2.erode(s,np.ones((7,7),np.uint8))
        hsv0=cv2.cvtColor(c,cv2.COLOR_RGB2HSV)
        gr0=((hsv0[...,0]>=25)&(hsv0[...,0]<=55)&(hsv0[...,1]>90))
        deep=cv2.erode(s,np.ones((31,31),np.uint8))
        ci=c.astype(int); pinkish=(ci[...,0]>ci[...,1]+8)&(ci[...,2]>=ci[...,1])
        src=((deep==1)|((inner==1)&~gr0&~pinkish)).astype(np.uint8)   # لون الأطراف من عشب داخلي سليم
        d,lb=cv2.distanceTransformWithLabels(1-src,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
        ys,xs=np.nonzero(src); lut=np.zeros((lb.max()+1,3),np.uint8); lut[lb[ys,xs]]=c[ys,xs]
        near=lut[lb]; near=cv2.GaussianBlur(near,(0,0),3)
        out=np.where(src[...,None]==1,c,near)
        # ألفا تذوب تدريجياً
        core=cv2.erode(s,np.ones((25,25),np.uint8)).astype(np.float32)
        al=cv2.GaussianBlur(core,(0,0),14)
        al=np.clip(al*1.25,0,1)
        # جسم القلعة (مو عشب) يبقى معتم
        hsv=cv2.cvtColor(c,cv2.COLOR_RGB2HSV)
        grass=((hsv[...,0]>=25)&(hsv[...,0]<=55)&(hsv[...,1]>90)).astype(np.uint8)
        body=(src==1)&(grass==0)
        body=cv2.erode(body.astype(np.uint8),np.ones((5,5),np.uint8))
        bodyA=cv2.GaussianBlur(body.astype(np.float32),(0,0),1.5)
        al=np.maximum(al,bodyA*(d<1))
        mc=m[y0:y1,x0:x1]
        hole=((mc>110)&(inner==1)).astype(np.uint8)          # فتحات داخلية يبين منها الوردي
        hole=cv2.dilate(hole,np.ones((3,3),np.uint8))
        al=al*(1-cv2.GaussianBlur(hole.astype(np.float32),(0,0),0.8))
        o=out.astype(np.float32); sp=np.clip(np.minimum(o[...,0],o[...,2])-o[...,1]-5,0,None)
        o[...,0]-=sp; o[...,2]-=sp; out=np.clip(o,0,255).astype(np.uint8)
        rgba=np.dstack([out,(al*255).astype(np.uint8)])
        Image.fromarray(rgba,'RGBA').save(f'{civ}{k}.webp',quality=92)
        pink=((rgba[...,3]>10)&(rgba[...,0].astype(int)>140)&(rgba[...,2].astype(int)>140)&(rgba[...,1]<110)).sum()
        res.append((k,x1-x0,y1-y0,int(pink)))
    print(civ,res)
for civ in ['fr','mn','es','ar','vk']: cut(civ)
