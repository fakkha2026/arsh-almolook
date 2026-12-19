# يقص الشجر والصخور من صورة جيمني بدون حلقة عشب: نطلع طبقة شفافة من الفرق عن بلاطة العشب الأصلية
# (الظل يصير شفاف غامق، فيركب على أي عشب)
import numpy as np, cv2
from PIL import Image
a=np.asarray(Image.open('shajar_src.jpg').convert('RGB'),np.float32); t=np.asarray(Image.open('../ushb/ushb_tile.jpg').convert('RGB'),np.float32)
tb=cv2.GaussianBlur(t,(0,0),6)  # العشب بدون نقش، عشان الفرق يطلع للشجرة وظلها بس
d=cv2.GaussianBlur(np.abs(a-t).max(2),(0,0),1.5)
al=np.clip((d-10)/30,0,1)
core=(d>28).astype(np.uint8); core=cv2.morphologyEx(core,cv2.MORPH_CLOSE,np.ones((61,61),np.uint8))
# الظل: غامق عن العشب → ألفا = قد ما غمق، واللون أسود مخضر
lum=lambda x:x@np.array([.3,.59,.11],np.float32)
dark=np.clip((lum(tb)-lum(a))/lum(tb),0,1)
r=a/np.maximum(tb,1); rs=r.std(2); rm=r.mean(2)
shad=(rs<.07)&(rm<.97)   # ظل = نفس لون العشب بس أغمق
ob=((d>26)&~shad).astype(np.uint8)
ob=cv2.morphologyEx(ob,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); ob=cv2.morphologyEx(ob,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(35,35)))
from scipy.ndimage import binary_fill_holes
ob=binary_fill_holes(ob).astype(np.float32)
obj=cv2.GaussianBlur(ob,(0,0),1.0)
n,lab,st,_=cv2.connectedComponentsWithStats(core,8)
c={'shajara':0,'sakhra':0}; res=[]
for k in range(1,n):
    x,y,w,h,ar=st[k]
    if ar<300: continue
    m=cv2.dilate((lab==k).astype(np.uint8),np.ones((21,21),np.uint8))>0
    P=24; x0,y0,x1,y1=max(0,x-P),max(0,y-P),min(2048,x+w+P),min(2048,y+h+P)
    sl=np.s_[y0:y1,x0:x1]
    A=np.where(m[sl],np.maximum(obj[sl],0),0)
    S=np.where(m[sl],np.clip(cv2.GaussianBlur(dark,(0,0),3)[sl]*1.15,0,.8),0)*(A<.5)  # ظل شفاف
    alpha=np.maximum(A,S)
    col=np.where((A>=S)[...,None],a[sl],np.array([22,40,8],np.float32))
    alpha=cv2.GaussianBlur(alpha,(0,0),.8)
    rgba=np.dstack([col,alpha*255]).clip(0,255).astype(np.uint8)
    kind='sakhra' if h<130 else 'shajara'; res.append((kind,y0,x0,rgba))
for kind,y0,x0,rgba in sorted(res,key=lambda r:(r[0],r[1],r[2])):
    c[kind]+=1; Image.fromarray(rgba,'RGBA').save(f'{kind}{c[kind]}.webp',quality=92,method=6); print(kind,c[kind],rgba.shape)
