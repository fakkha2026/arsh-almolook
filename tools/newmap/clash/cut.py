import sys, numpy as np, cv2
from PIL import Image
def cut(src,civ):
    im=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    R,G,B=im[...,0],im[...,1],im[...,2]
    m=np.minimum(R,B)-G                      # قوة الوردي
    a=np.clip((150-m)/(150-60),0,1)          # ٦٠ فما دون = جسم، ١٥٠ فما فوق = خلفية
    hard=(a>0.5).astype(np.uint8)
    hard=cv2.morphologyEx(hard,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n,lab,st,cen=cv2.connectedComponentsWithStats(hard,8)
    big=sorted([i for i in range(1,n) if st[i,4]>20000],key=lambda i:-st[i,4])[:3]
    big=sorted(big,key=lambda i:st[i,0])
    out=[]
    for k,i in enumerate(big,1):
        x,y,w,h=st[i,:4]; p=12
        x0,y0,x1,y1=max(0,x-p),max(0,y-p),min(im.shape[1],x+w+p),min(im.shape[0],y+h+p)
        mask=(lab[y0:y1,x0:x1]==i).astype(np.uint8)
        mask=cv2.dilate(mask,np.ones((5,5),np.uint8))
        aa=a[y0:y1,x0:x1]*mask
        aa=cv2.erode(aa,np.ones((3,3),np.uint8))  # نشيل حافة وردية رفيعة
        aa=cv2.GaussianBlur(aa,(3,3),0)
        c=im[y0:y1,x0:x1].copy(); M=np.array([255,0,255],np.float32)
        s=np.clip(aa,0.05,1)[...,None]
        c=np.clip((c-(1-s)*M)/s,0,255)       # نفك خلط الوردي
        # إزالة أي لون وردي باقي
        cr,cg,cb=c[...,0],c[...,1],c[...,2]; sp=np.clip(np.minimum(cr,cb)-cg-25,0,None)
        c[...,0]-=sp*0.7; c[...,2]-=sp*0.7
        rgba=np.dstack([np.clip(c,0,255),aa*255]).astype(np.uint8)
        Image.fromarray(rgba,'RGBA').save(f'{civ}{k}.webp',quality=92)
        out.append((k,w,h))
    print(civ,out)
for civ in ['fr','ar','es','vk','mn']: cut(f'{civ}_src.jpg',civ)
