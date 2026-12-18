import numpy as np, cv2
from PIL import Image
M=np.array([255,0,255],np.float32)
def cut(civ):
    im=np.asarray(Image.open(f'{civ}_src.jpg').convert('RGB')).astype(np.float32)
    R,G,B=im[...,0],im[...,1],im[...,2]
    m=np.minimum(R,B)-G
    a=np.clip((240-m)/190,0,1)                 # ألفا ناعمة على تدرج الأطراف
    a[m>238]=0
    hard=(a>0.6).astype(np.uint8)
    hard=cv2.morphologyEx(hard,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    cs=hard[:,1350:1650].sum(0); cx=1350+int(np.argmin(cs)); hard[:,cx-3:cx+3]=0  # فصل لو القلعتين لازقات
    n,lab,st,_=cv2.connectedComponentsWithStats(hard,8)
    big=sorted(range(1,n),key=lambda i:-st[i,4])[:3]; big=sorted(big,key=lambda i:st[i,0])
    keep=np.isin(lab,big).astype(np.uint8)
    d,vl=cv2.distanceTransformWithLabels(1-keep,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.nonzero(keep); idx=lab[ys,xs]
    lut=np.zeros(vl.max()+1,np.int32)
    # كل بكسل يروح لأقرب قلعة
    order=np.argsort(vl[ys,xs]); lut[vl[ys,xs]]=idx
    vor=lut[vl]; vor[d>90]=0
    res=[]
    for k,i in enumerate(big,1):
        yy,xx=np.nonzero((vor==i)&(a>0.02)); p=4
        x0,y0,x1,y1=max(0,xx.min()-p),max(0,yy.min()-p),min(im.shape[1],xx.max()+p),min(im.shape[0],yy.max()+p)
        own=np.isin(vor,[i]).astype(np.uint8)[y0:y1,x0:x1]
        mask=own.astype(np.float32)
        mask=cv2.GaussianBlur(mask,(0,0),4)
        aa=a[y0:y1,x0:x1]*mask
        c=im[y0:y1,x0:x1].copy()
        s=np.clip(aa,0.03,1)[...,None]
        c=np.clip((c-(1-s)*M)/s,0,255)
        # الأطراف الضعيفة: نثبت لونها على لون العشب القريب عشان ما يطلع نويز
        grass=(aa>0.85)&(c[...,1]>c[...,0])&(c[...,1]>c[...,2]+30)
        gc=np.median(c[grass],axis=0) if grass.sum()>100 else np.array([110,160,50])
        wgt=np.clip((0.6-aa)/0.6,0,1)[...,None]
        c=c*(1-wgt)+gc*wgt
        sp=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1]-20,0,None)
        c[...,0]-=sp*0.8; c[...,2]-=sp*0.8
        aa=np.clip(aa,0,1)**1.15                # تذويب إضافي للأطراف
        rgba=np.dstack([np.clip(c,0,255),aa*255]).astype(np.uint8)
        Image.fromarray(rgba,'RGBA').save(f'{civ}{k}.webp',quality=92)
        pink=((rgba[...,3]>20)&(rgba[...,0]>150)&(rgba[...,2]>150)&(rgba[...,1]<110)).sum()
        res.append((k,x1-x0,y1-y0,int(pink)))
    print(civ,res)
for civ in ['fr','mn','es','ar','vk']: cut(civ)
