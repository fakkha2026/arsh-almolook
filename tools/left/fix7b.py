import numpy as np, cv2
L='arsh-almolook/tools/left/'
im=cv2.imread('/mnt/user-data/uploads/8fc4274e-image.png').astype(np.float32)
q5=cv2.imread(L+'out_q5.png').astype(np.float32)
def vseam(cost):  # cost h x w, returns col per row
    h,w=cost.shape; M=cost.copy(); B=np.zeros((h,w),int)
    for y in range(1,h):
        p=np.stack([np.r_[np.inf,M[y-1,:-1]],M[y-1],np.r_[M[y-1,1:],np.inf]])
        k=p.argmin(0); B[y]=k-1; M[y]+=p.min(0)
    s=np.zeros(h,int); s[-1]=M[-1].argmin()
    for y in range(h-1,0,-1): s[y-1]=s[y]+B[y,s[y]]
    return s
def patch(dst,src,x0,y0,sx,sy,w,h,band,feather=10,top_seam=True,right_seam=True,bottom_seam=True):
    D=dst[y0:y0+h,x0:x0+w]; S=src[sy:sy+h,sx:sx+w]
    cost=np.abs(D-S).sum(2); cost=cv2.GaussianBlur(cost,(0,0),2)
    m=np.ones((h,w),np.float32)
    if right_seam:
        s=vseam(cost[:,w-band:])+w-band
        for y in range(h): m[y,s[y]:]=0
    if top_seam:
        s=vseam(cost[:band,:].T.copy())
        for x in range(w): m[:s[x],x]=0
    if bottom_seam:
        s=vseam(cost[h-band:,:].T.copy())+h-band
        for x in range(w): m[s[x]:,x]=0
    m=cv2.GaussianBlur(m,(0,0),feather/2.5)
    # keep left edge hard (world edge)
    m=m[...,None]
    dst[y0:y0+h,x0:x0+w]=D*(1-m)+S*m
patch(im,q5,0,470,0,920,300,260,90,bottom_seam=True)
patch(im,q5,0,1420,0,1230,640,628,180,bottom_seam=False)
o=im.clip(0,255).astype(np.uint8)
cv2.imwrite('fix7.png',o)
cv2.imwrite('v1.jpg',np.vstack([np.hstack([o[380:820,0:700],o[1420:1860,0:700]]),np.hstack([o[1648:2048,0:700],o[1648:2048,300:1000]])]))
cv2.imwrite('v2.jpg',cv2.resize(o[:, :900],(450,1024)))
