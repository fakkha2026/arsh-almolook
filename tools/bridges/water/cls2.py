import cv2,numpy as np
R='/home/claude/arsh-almolook/'
for k in ['r1','r5']:
  S=cv2.imread(f'S_{k}.png');D=cv2.imread(f'D_{k}.png',0);h,w=D.shape
  P=cv2.dilate(D,np.ones((41,41),np.uint8))>0
  hsv=cv2.cvtColor(S,cv2.COLOR_BGR2HSV).astype(int);H,Sa,V=hsv[...,0],hsv[...,1],hsv[...,2]
  water=((H>=78)&(H<=118)&(Sa>35))|((Sa<60)&(V>200))
  stone=((Sa<48)&(V>=80)&(V<=195)&~water).astype(np.uint8)
  stone=cv2.morphologyEx(stone,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
  n,l,st,_=cv2.connectedComponentsWithStats(stone);keep=np.zeros_like(stone)
  for i in range(1,n):
    if st[i,4]>150:keep[l==i]=1
  stone=cv2.dilate(keep,np.ones((3,3),np.uint8))>0
  old=cv2.resize(cv2.imread(f'{k}m_old.png',-1)[...,3],(w,h))>128
  W2=((water|old)&P&~stone).astype(np.uint8)
  W2=cv2.morphologyEx(W2,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))&(~stone).astype(np.uint8)
  np.save(f'W_{k}.npy',W2)
  o=S.copy();o[W2>0]=(0.4*o[W2>0]+[0,150,0]).astype(np.uint8);o[stone&P]=(0.4*o[stone&P]+[0,0,150]).astype(np.uint8)
  ys,xs=np.where(D>0);y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max()
  cv2.imwrite(f'w2_{k}.jpg',o[max(0,y0-60):y1+60,max(0,x0-60):x1+60])
