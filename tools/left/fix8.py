import numpy as np, cv2, sys
L='arsh-almolook/tools/left/'
im=cv2.imread('/mnt/user-data/uploads/7bb25dec-image.jpg').astype(np.float32)
q6=cv2.imread(L+'out_q6.png').astype(np.float32)
def vseam(cost):
    h,w=cost.shape; M=cost.copy(); B=np.zeros((h,w),int)
    for y in range(1,h):
        p=np.stack([np.r_[np.inf,M[y-1,:-1]],M[y-1],np.r_[M[y-1,1:],np.inf]])
        B[y]=p.argmin(0)-1; M[y]+=p.min(0)
    s=np.zeros(h,int); s[-1]=M[-1].argmin()
    for y in range(h-1,0,-1): s[y-1]=s[y]+B[y,s[y]]
    return s
def patch(dst,src,x0,y0,sx,sy,w,h,band,sides='trbl',feather=10):
    D=dst[y0:y0+h,x0:x0+w]; S=src[sy:sy+h,sx:sx+w]
    cost=cv2.GaussianBlur(np.abs(D-S).sum(2),(0,0),2)
    m=np.ones((h,w),np.float32)
    if 'r' in sides:
        s=vseam(cost[:,w-band:])+w-band
        for y in range(h): m[y,s[y]:]=0
    if 'l' in sides:
        s=vseam(cost[:,:band])
        for y in range(h): m[y,:s[y]]=0
    if 't' in sides:
        s=vseam(cost[:band].T.copy())
        for x in range(w): m[:s[x],x]=0
    if 'b' in sides:
        s=vseam(cost[h-band:].T.copy())+h-band
        for x in range(w): m[s[x]:,x]=0
    m=cv2.GaussianBlur(m,(0,0),feather/2.5)[...,None]
    if 'l' not in sides: m[:, :3]=m[:,3:4]
    dst[y0:y0+h,x0:x0+w]=D*(1-m)+S*m
a,b=int(sys.argv[1]),int(sys.argv[2])
patch(im,q6,0,1150,0,a,330,330,80,'trb')
patch(im,q6,1520,1470,0,b,440,380,90,'trbl')
o=im.clip(0,255).astype(np.uint8); cv2.imwrite('fix8.png',o)
cv2.imwrite('p8b.jpg',np.hstack([o[1100:1500,0:500],o[1400:1900,1450:2048][:400]]))
