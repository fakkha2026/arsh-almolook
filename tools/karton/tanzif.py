import cv2,numpy as np
from scipy import ndimage as nd
U='/mnt/user-data/uploads/'
F={'saif':'b503cd16','lucien':'1e2fb168','carmen':'c420ec3c','timur':'451b8963','olaf':'1a93f905'}
for n,f in F.items():
  im=cv2.imread(U+f+'-image.jpg').astype(np.float32);h,w=im.shape[:2]
  bd=np.concatenate([im[:40].reshape(-1,3),im[-40:].reshape(-1,3),im[:,:40].reshape(-1,3),im[:,-40:].reshape(-1,3)]);bg=np.median(bd,0)
  B,G,R=im[...,0],im[...,1],im[...,2]
  # وردية: قد ايش اللون فيه من لون الخلفية (الأحمر والأزرق أعلى من الأخضر بنفس النسبة)
  m=np.minimum((R-G)/(bg[2]-bg[1]),(B-G)/(bg[0]-bg[1]))
  d=np.linalg.norm(im-bg,axis=2)
  bgm=(d<38)
  lb,k=nd.label(bgm);sz=nd.sum(bgm,lb,range(1,k+1));keep=np.isin(lb,[i+1 for i,s in enumerate(sz) if s>60]);
  near=nd.binary_dilation(keep,iterations=7)
  a=np.ones((h,w),np.float32);a[near]=np.clip(1-(m[near]-.06)/.86,0,1);a[keep]=0
  col=im.copy();e=near&(a>.02)&(a<1);col[e]=np.clip((im[e]-bg*(1-a[e][:,None]))/a[e][:,None],0,255)
  # باقي الوردي المنعكس على الأطراف
  sp=nd.binary_dilation(keep,iterations=26)&(a>0);ex=np.clip(np.minimum(col[...,2],col[...,0])-col[...,1],0,None)*sp
  lim=np.where(col[...,2]>col[...,0]+60,0.9,0.75);col[...,0]-=ex*lim*(col[...,0]>col[...,1]);col[...,2]-=ex*.35*(col[...,0]>col[...,1]-1)*(col[...,2]<col[...,0]+60)
  al=(a*255).astype(np.uint8)
  lb,k=nd.label(al>30);sz=nd.sum(al>30,lb,range(1,k+1));al[~np.isin(lb,[i+1 for i,s in enumerate(sz) if s>900])]=0
  o=np.dstack([np.clip(col,0,255).astype(np.uint8),al]);ys,xs=np.where(al>20);o=o[ys.min():ys.max()+1,xs.min():xs.max()+1]
  cv2.imwrite(f'/tmp/w/kr/{n}.png',o);print(n,im.shape,bg,o.shape,'وردي باقي',int(((m>.35)&(a>.5)).sum()))
