# المربع ٢٤: إكمال وصلة طريق الجنوب
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
a_=cv2.imread('/mnt/user-data/attachments/6af2e8a0-5104-51f7-80e4-93403d288a2f/a548d72e-image.jpg'); h,w=a_.shape[:2]
im=cv2.resize(a_[:h-5,:w-5],(2048,2048),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
# وصلة الطريق: ننقل ملمس الطريق السليم على المنحنى
def spline(P,n):
    P=np.array(P,float)*K; P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); o=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=P[i-1:i+3]
        for t in np.linspace(0,1,200,endpoint=False):
            o.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    o=np.array(o); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(o,axis=0),axis=1))]
    u=np.linspace(0,d[-1],n); return np.c_[np.interp(u,d,o[:,0]),np.interp(u,d,o[:,1])],d[-1]
def strip(P,L,W):
    c,_=spline(P,L); t=np.gradient(c,axis=0); t/=np.linalg.norm(t,axis=1)[:,None]; n=np.c_[t[:,1],-t[:,0]]
    return c[:,None,:]+n[:,None,:]*np.arange(-W,W+1)[None,:,None]
W=46
src=[(1262,900),(1232,980),(1207,1060),(1198,1150),(1205,1250),(1225,1330)]
dst=[(1180,285),(1262,325),(1320,400),(1352,470),(1368,540),(1369,610)]
L=int(spline(dst,10)[1])
g=strip(src,L,W).astype(np.float32); tex=cv2.remap(im,g[...,0],g[...,1],cv2.INTER_CUBIC)
d=strip(dst,L,W)
al=np.clip((W-np.abs(np.arange(-W,W+1)))/16,0,1)[None,:]*np.clip(np.minimum(np.arange(L),L-1-np.arange(L))/45,0,1)[:,None]
acc=np.zeros((2048,2048,3),np.float32); wa=np.zeros((2048,2048),np.float32); am=np.zeros((2048,2048),np.float32)
xi=np.round(d[...,0]).astype(int); yi=np.round(d[...,1]).astype(int)
for dx in (0,1):
    for dy in (0,1):
        np.add.at(acc,(yi+dy,xi+dx),tex); np.add.at(wa,(yi+dy,xi+dx),1); np.maximum.at(am,(yi+dy,xi+dx),al.astype(np.float32))
a=(cv2.GaussianBlur(am,(0,0),1.5)*(wa>0))[...,None]
im=im*(1-a)+acc/np.maximum(wa,1)[...,None]*a
cv2.imwrite('jadid/p24_raw.jpg',np.clip(im,0,255).astype(np.uint8),[1,97])
# حذف الشكل في النهر تحت (المربع ٣٠ المجاور ما فيه)
def sp(p): return (np.array(p)*K).astype(np.int32)
im=cv2.imread('jadid/p24_raw.jpg').astype(np.float32)
w=np.zeros((2048,2048),np.uint8); cv2.fillPoly(w,[sp([(255,1800),(325,1819),(375,1831),(428,1853),(470,1882),(496,1918),(502,1932),(388,1932),(360,1917),(315,1896),(270,1886),(245,1860)])],255)
col=np.median(im[int(1828*K):int(1842*K),int(215*K):int(232*K)].reshape(-1,3),0)
flat=col+cv2.GaussianBlur(np.random.default_rng(30).standard_normal((2048,2048)).astype(np.float32),(0,0),9)[...,None]*60
for pts,v,t in (([(235,1808),(320,1830),(380,1842),(430,1868),(465,1900),(482,1932)],34,6),([(245,1850),(305,1875),(350,1885),(400,1915),(420,1932)],26,6),([(280,1838),(350,1860),(405,1885),(445,1925)],14,4),([(250,1868),(300,1888),(340,1898),(380,1925)],-22,7)):
    ln=np.zeros((2048,2048),np.float32); cv2.polylines(ln,[sp(pts)],False,1,int(t*K),cv2.LINE_AA)
    flat+=cv2.GaussianBlur(ln,(0,0),2.5)[...,None]*v
x=np.arange(2048)[None,:]
al=cv2.GaussianBlur(w,(0,0),3).astype(np.float32)/255*np.clip((x-250*K)/(45*K),0,1)
al=al[...,None]
cv2.imwrite('jadid/p24_raw.jpg',np.clip(im*(1-al)+np.clip(flat,0,255)*al,0,255).astype(np.uint8),[1,97])
