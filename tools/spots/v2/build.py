import numpy as np, cv2, sys
R='/home/claude/arsh-almolook/'
C=np.zeros((6656,9984,3),np.uint8)
for i in range(-4,8):
  for j in range(8):
    t=cv2.imread(R+f'gmt_{i}_{j}.webp'); C[j*832:(j+1)*832,(i+4)*832:(i+5)*832]=t
cv2.imwrite('comp.png',C)
OX=3328;U=6.656
g=cv2.cvtColor(C,cv2.COLOR_BGR2GRAY).astype(np.float32);hsv=cv2.cvtColor(C,cv2.COLOR_BGR2HSV).astype(np.float32)
ed=cv2.Canny(C,60,150).astype(np.float32)/255
st=[C[...,0].astype(np.float32),C[...,1].astype(np.float32),C[...,2].astype(np.float32),g,g*g,hsv[...,1],ed,(g<70).astype(np.float32)]
nx=720;xs=np.round(OX+(-440+np.arange(nx+1)*2)*U).astype(int);ys=np.round(np.arange(501)*2*U).astype(int)
out=[]
for s in st:
  I=cv2.integral(s);A=I[ys][:,xs];v=A[1:,1:]-A[:-1,1:]-A[1:,:-1]+A[:-1,:-1];out.append(v/np.outer(np.diff(ys),np.diff(xs)))
F=np.stack(out,-1);F[...,4]=np.sqrt(np.maximum(F[...,4]-F[...,3]**2,0))
np.save('F.npy',F.astype(np.float32));print(F.shape)
