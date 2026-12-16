import numpy as np, cv2
R='arsh-almolook/'; L=R+'tools/left/'
W,H,OX=9584,6656,2928
C=np.full((H,W,3),255,np.uint8)
for i in range(8):
  for j in range(8):
    t=cv2.imread(R+f'gmt_{i}_{j}.webp'); 
    C[j*832:(j+1)*832, OX+i*832:OX+(i+1)*832]=cv2.resize(t,(832,832)) if t.shape[0]!=832 else t
def place(img,x,y,top=True,right=True,ov=384):
  h,w=img.shape[:2]; m=np.ones((h,w),np.float32)
  r=np.linspace(0,1,ov,dtype=np.float32)
  if right: m[:,w-ov:]*=r[::-1][None]
  if top: m[:ov,:]*=r[:,None]
  y0=max(0,y); sy=y0-y; y1=min(H,y+h); x0=max(0,x); sx=x0-x; x1=min(W,x+w)
  sub=img[sy:sy+y1-y0, sx:sx+x1-x0].astype(np.float32); mm=m[sy:sy+y1-y0, sx:sx+x1-x0][...,None]
  D=C[y0:y1,x0:x1].astype(np.float32)
  # report overlap diff on existing nonwhite
  ex=(D.min(2)<250)&(mm[...,0]>0)&(mm[...,0]<1)
  d=np.abs(D-sub).mean(2)[ex].mean() if ex.any() else -1
  C[y0:y1,x0:x1]=(D*(1-mm)+sub*mm).astype(np.uint8); return round(float(d),1)
rd=lambda f: cv2.imread(L+f)
print('q1',place(rd('out_q1.png'),1264,0,top=False))
for n,f in [(2,'out_q2.png'),(3,'out_q3.png'),(4,'out_q4.jpg')]:
  print(n,place(rd(f),1664,(n-1)*1664-384))
print(5,place(rd('out_q5.png'),0,0,top=False))
for n,f,y in [(6,'out_q6.png',1280),(7,'out_q7.png',2944),(8,'/home/claude/fix8.png',4608)]:
  img=cv2.imread(f) if f.startswith('/') else rd(f); print(n,place(img,0,y))
cv2.imwrite('composite.png',C)
cv2.imwrite('kamila.jpg',cv2.resize(C,(2396,1664),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,88])
