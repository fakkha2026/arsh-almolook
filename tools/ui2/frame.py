import cv2,numpy as np
from scipy import ndimage as nd
def silhouette(im):
    bg=np.array([64,45,38]);d=np.abs(im.astype(int)-bg).sum(2)
    m=(d>45).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    lab,K=nd.label(m);sz=nd.sum(m,lab,range(1,K+1));m=nd.binary_fill_holes(lab==1+np.argmax(sz))
    return m
def inner(im,m):
    h,w=im.shape[:2];hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int);L=im.astype(int).sum(2)
    line=(L>420)&(hsv[...,1]<110)
    ys,xs=np.nonzero(m);X0,X1,Y0,Y1=xs.min(),xs.max(),ys.min(),ys.max()
    cy=(Y0+Y1)//2+20;cx=(X0+X1)//2+30
    def first(arr):
        for i,v in enumerate(arr):
            if v:return i
    l=X0+first(line[cy,X0:X0+40]);r=X1-first(line[cy,X1-40:X1+1][::-1])
    t=Y0+first(line[Y0:Y0+40,cx]);b=Y1-first(line[Y1-50:Y1+1,cx][::-1])
    t=Y0+(l-X0)
    return (X0,Y0,X1,Y1),(l,t,r,b)
def build(name,src,cut=None,keepfn=None):
    im=cv2.imread(src);m=silhouette(im)
    if cut is not None:m[cut[1]:,:]=m[cut[1]:,:]&(np.arange(im.shape[1])<0)  # cut rows below
    (X0,Y0,X1,Y1),(l,t,r,b)=inner(im,m);print(name,'outer',X0,Y0,X1,Y1,'line',l,t,r,b)
    a=m.astype(np.float32)
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int)
    gold=((hsv[...,0]>=8)&(hsv[...,0]<=32)&(hsv[...,1]>115)&(hsv[...,2]>90))
    gold=nd.binary_dilation(gold,iterations=2)
    I=np.zeros_like(m);I[t+3:b-2,l+3:r-2]=1
    corner=np.zeros_like(m);C=85
    for (ya,xa) in [(Y0,X0),(Y0,X1-C),(Y1-C,X0),(Y1-C,X1-C)]:corner[ya:ya+C,xa:xa+C]=1
    keep=gold&corner
    lab,K=nd.label(keep);border=~I
    ok=[k for k in range(1,K+1) if (border&(lab==k)).any()]
    keep=np.isin(lab,ok)
    if keepfn is not None:keep|=keepfn(im)
    a[I&~keep]=0
    a=cv2.GaussianBlur(a,(3,3),0)*m
    o=np.dstack([im,(a*255).astype(np.uint8)])[Y0:Y1+1,X0:X1+1]
    cv2.imwrite('out/'+name+'.png',o);return o,(l-X0,t-Y0,X1-r,Y1-b)
