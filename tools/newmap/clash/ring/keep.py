import numpy as np, cv2, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
m=Image.open('../sq36/kharita_kamla_6k.jpg').convert('RGB')
N=1536; A=np.asarray(m.resize((N,N),Image.LANCZOS))
hsv=cv2.cvtColor(A,cv2.COLOR_RGB2HSV);H,S,V=[hsv[...,k].astype(int) for k in range(3)]
road=((H>=8)&(H<=24)&(S>70)&(V>140)).astype(np.uint8)
road=cv2.morphologyEx(road,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(road,8); big=np.argmax(st[1:,4])+1; road=(lab==big).astype(np.uint8)
k=int(sys.argv[1]) if len(sys.argv)>1 else 21
rc=cv2.dilate(road,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))
ff=(1-rc).astype(np.uint8); h,w=ff.shape; mk=np.zeros((h+2,w+2),np.uint8)
for x in range(0,w,8):
  for y in (0,h-1):
    if ff[y,x]==1: cv2.floodFill(ff,mk,(x,y),2)
for y in range(0,h,8):
  for x in (0,w-1):
    if ff[y,x]==1: cv2.floodFill(ff,mk,(x,y),2)
outside=cv2.dilate((ff==2).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))  # نرجّع الحافة لمكانها
keep=(1-outside)|0
keep=keep|(cv2.dilate(keep,np.ones((3,3),np.uint8))&road)
o=int(sys.argv[2]) if len(sys.argv)>2 else 61
keep=cv2.morphologyEx(keep.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(o,o)))
n,lab,st,_=cv2.connectedComponentsWithStats(keep,8); keep=(lab==np.argmax(st[1:,4])+1)
# نخلي الطريق الخارجي كامل: نضيف بكسلات الطريق الملاصقة
keep=keep|((cv2.dilate(keep.astype(np.uint8),np.ones((15,15),np.uint8))>0)&(road>0))
np.save('keep1536.npy',keep)
v=A.copy(); v[~keep]=255
Image.fromarray(v).resize((768,768)).save('/tmp/keep.jpg'); print(keep.mean())
