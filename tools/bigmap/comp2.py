import numpy as np, cv2
R='arsh-almolook/'; L=R+'tools/left/'
W,H,OX=9584,6656,2928
C=np.full((H,W,3),255,np.uint8); A=np.zeros((H,W),np.uint8)
for i in range(8):
  for j in range(8):
    C[j*832:(j+1)*832, OX+i*832:OX+(i+1)*832]=cv2.imread(R+f'gmt_{i}_{j}.webp')
def place(img,x,y,top=True,right=True,ov=384):
  h,w=img.shape[:2]; m=np.ones((h,w),np.float32); r=np.linspace(0,1,ov,dtype=np.float32)
  if right: m[:,w-ov:]*=r[::-1][None]
  if top: m[:ov,:]*=r[:,None]
  y0=max(0,y); sy=y0-y; y1=min(H,y+h); x0=max(0,x); sx=x0-x; x1=min(W,x+w)
  sub=img[sy:sy+y1-y0, sx:sx+x1-x0].astype(np.float32); mm=m[sy:sy+y1-y0, sx:sx+x1-x0]
  D=C[y0:y1,x0:x1].astype(np.float32)
  C[y0:y1,x0:x1]=(D*(1-mm[...,None])+sub*mm[...,None]).astype(np.uint8)
  a=A[y0:y1,x0:x1].astype(np.float32)/255; A[y0:y1,x0:x1]=np.clip((a*(1-mm)+mm)*255,0,255).astype(np.uint8)
rd=lambda f: cv2.imread(f if f.startswith('/') else L+f)
place(rd('out_q1.png'),1264,0,top=False)
for n,f in [(2,'out_q2.png'),(3,'out_q3.png'),(4,'out_q4.jpg')]: place(rd(f),1664,(n-1)*1664-384)
place(rd('out_q5.png'),0,0,top=False)
for f,y in [('out_q6.png',1280),('out_q7.png',2944),('out_q8.png',4608)]: place(rd(f),0,y)
cv2.imwrite('composite.png',C); cv2.imwrite('cover.png',A)
print('cover beyond map x>=OX max col', np.where(A[:,OX:].max(0)>0)[0].max())
