import sys, numpy as np, cv2
from PIL import Image
src,out=sys.argv[1],sys.argv[2]
im=np.asarray(Image.open(src).convert('RGB').resize((1000,1000),Image.LANCZOS)).astype(np.float32)
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_RGB2HSV).astype(np.float32);S,V=hsv[...,1],hsv[...,2]
r,g,b=im[...,0],im[...,1],im[...,2]
tree=(V<95)&(g>r);rock=(S<45)&(V>70);water=(b>g*0.85)&(b>r*1.05)&(S>25)
obs=(tree|rock|water).astype(np.uint8);obs=cv2.morphologyEx(obs,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));obs=cv2.dilate(obs,np.ones((5,5),np.uint8))
k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25));blocked=cv2.dilate(obs,k)
yy,xx=np.mgrid[0:1000,0:1000];blocked[(xx-500)**2+(yy-500)**2<75**2]=1
blocked[:40]=1;blocked[-40:]=1;blocked[:,:40]=1;blocked[:,-40:]=1
print('obstacles %.0f%%'%(obs.mean()*100))
for sp in (30,26,24,22):
  sel=[];grid={}
  for y in range(0,1000,sp//2):
    for x in range(0,1000,sp//2):
      if blocked[y,x]:continue
      gx,gy=x//sp,y//sp
      if any((a-x)**2+(c-y)**2<sp*sp for dx in(-1,0,1) for dy in(-1,0,1) for a,c in grid.get((gx+dx,gy+dy),[])):continue
      sel.append((x,y));grid.setdefault((gx,gy),[]).append((x,y))
  print(sp,len(sel))
vis=im.copy();vis[blocked>0]*=0.45;cv2.imwrite(out,cv2.cvtColor(vis.astype(np.uint8),cv2.COLOR_RGB2BGR))
