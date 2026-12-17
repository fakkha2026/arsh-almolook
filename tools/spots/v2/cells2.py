import numpy as np, cv2, math, re, base64
P=np.load('P.npy');O=(P>0.5).astype(np.uint8)
C=cv2.imread('comp.png');OX=3328;U=6.656
small=cv2.resize(C[:, int(OX-440*U):int(OX+1000*U)],(720,500),interpolation=cv2.INTER_AREA)
hsv=cv2.cvtColor(small,cv2.COLOR_BGR2HSV)
b,g,r=[small[...,k].astype(int) for k in range(3)]
Wt=((b>r+15)&(b>=g-5)&(hsv[...,1]>40)).astype(np.uint8)
Wt=cv2.morphologyEx(Wt,cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
np.save('W.npy',Wt)
OM=np.zeros((500,720),np.uint8);OM[:,220:]=np.load('../OMK.npy').reshape(500,500)
def blk(cx,cy):
    x=cx*10+5;y=cy*10+5
    i=int((x+440)//2);j=int(y//2)
    i0,i1=max(0,int((x+440-11)//2)),min(719,int((x+440+11)//2));j0,j1=max(0,int((y-11)//2)),min(499,int((y+4)//2))
    a0,a1=max(0,int((x+440-16)//2)),min(719,int((x+440+16)//2));b0,b1=max(0,int((y-18)//2)),min(499,int((y+6)//2))
    if Wt[b0:b1+1,a0:a1+1].any():return 1
    if OM[j,i]:return 0
    return int(O[j0:j1+1,i0:i1+1].any())
XC=-44
M=np.array([[blk(cx,cy) for cx in range(XC,100)] for cy in range(100)],np.uint8)
M[:,0]=1;M[0]=1;M[99]=1;M[:,-1]=1
ok=1-M
for cy in range(100):
  for cx in range(XC,100):
    if math.hypot(cx*10+5-500,cy*10+5-500)<=40: ok[cy,cx-XC]=0
np.save('ok2.npy',ok);print('free',ok.sum())
