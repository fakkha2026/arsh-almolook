import cv2,numpy as np
for k in ['r1','r5']:
  S=cv2.imread(f'S_{k}.png');D=cv2.imread(f'D_{k}.png',0)
  P=cv2.dilate(D,np.ones((25,25),np.uint8))
  hsv=cv2.cvtColor(S,cv2.COLOR_BGR2HSV).astype(int);H,Sa,V=hsv[...,0],hsv[...,1],hsv[...,2]
  water=((H>=78)&(H<=112)&(Sa>45))|((Sa<60)&(V>205))
  water=water.astype(np.uint8)
  water=cv2.morphologyEx(water,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
  water=cv2.morphologyEx(water,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
  # stones = non-water blobs fully inside water-ish area: we just keep water
  W=(water&(P>0)).astype(np.uint8)
  np.save(f'W_{k}.npy',W)
  o=S.copy(); o[W>0]=(0.4*o[W>0]+[0,150,0]).astype(np.uint8)
  ys,xs=np.where(D>0); y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max()
  cv2.imwrite(f'w_{k}.jpg',o[max(0,y0-60):y1+60,max(0,x0-60):x1+60])
