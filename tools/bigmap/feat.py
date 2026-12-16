import numpy as np, cv2, re
s=open('arsh-almolook/map.js').read()
def dec(name):
    i=s.find(name+'=(()=>{const r=\''); j=s.find("'",i+len(name)+16)
    r=s[i+len(name)+16:j].split(','); a=np.zeros(250000,np.uint8); p=0; v=0
    for x in r:
        n=int(x,36)
        if v: a[p:p+n]=1
        p+=n; v^=1
    return a.reshape(500,500)
GMK=dec('GMK'); BMK=dec('BMK'); OMK=dec('OMK')
np.save('gmk.npy',GMK); np.save('bmk.npy',BMK); np.save('omk.npy',OMK)
print(GMK.mean(),BMK.mean(),OMK.mean())
C=cv2.imread('composite.png'); OX=2928; U=6.656
def feats(x0u,x1u):
    # cells of 2 units, x from x0u to x1u (units), all y
    nx=int((x1u-x0u)/2); F=np.zeros((500,nx,8),np.float32)
    g=cv2.cvtColor(C,cv2.COLOR_BGR2GRAY).astype(np.float32); hsv=cv2.cvtColor(C,cv2.COLOR_BGR2HSV).astype(np.float32)
    ed=cv2.Canny(C,60,150).astype(np.float32)/255
    for k,img in enumerate([C[...,0],C[...,1],C[...,2]]):
        pass
    stacks=[C[...,0].astype(np.float32),C[...,1].astype(np.float32),C[...,2].astype(np.float32),g,g*g,hsv[...,1],ed,(g<70).astype(np.float32)]
    out=[]
    xs=np.round(OX+(x0u+np.arange(nx+1)*2)*U).astype(int); ys=np.round(np.arange(501)*2*U).astype(int)
    for st in stacks:
        I=cv2.integral(st)
        A=I[ys][:,xs]; v=(A[1:,1:]-A[:-1,1:]-A[1:,:-1]+A[:-1,:-1])
        area=np.outer(np.diff(ys),np.diff(xs)); out.append(v/area)
    F=np.stack(out,-1); F[...,4]=np.sqrt(np.maximum(F[...,4]-F[...,3]**2,0)); return F
Fo=feats(0,1000); Fn=feats(-440,64)
np.save('Fo.npy',Fo); np.save('Fn.npy',Fn); print(Fo.shape,Fn.shape)
