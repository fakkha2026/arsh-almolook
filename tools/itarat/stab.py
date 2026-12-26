import cv2,numpy as np
# box of solid art in frame 4
B={'wolf':(320,25,965,695),'dragon':(330,25,970,665),'sea':(360,45,920,700)}
for n in B:
    c=cv2.VideoCapture(n+'.mp4');F=[]
    while 1:
        o,f=c.read()
        if not o:break
        F.append(f)
    s=cv2.SIFT_create(4000,contrastThreshold=.02);x0,y0,x1,y1=B[n]
    m=np.zeros(F[0].shape[:2],np.uint8);m[y0:y1,x0:x1]=255;m[270:540,490:790]=0
    k0,d0=s.detectAndCompute(cv2.cvtColor(F[4],6),m);P=[]
    for f in F:
        k,d=s.detectAndCompute(cv2.cvtColor(f,6),None)
        g=[a for a,b in cv2.BFMatcher().knnMatch(d,d0,k=2) if a.distance<.7*b.distance]
        M,i=cv2.estimateAffinePartial2D(np.float32([k[a.queryIdx].pt for a in g]),np.float32([k0[a.trainIdx].pt for a in g]),ransacReprojThreshold=2)
        P.append([M[0,0],M[1,0],M[0,2],M[1,2],i.sum()])
    P=np.array(P);print(n,P[::30].round(3).tolist(),'min inl',P[:,4].min())
    q=P[:,:4].copy()
    for j in range(4):
        q[:,j]=np.convolve(np.pad(P[:,j],4,'edge'),np.ones(9)/9,'valid')
    print(' resid',np.abs(q-P[:,:4]).max(0).round(3)); np.save(n+'_T.npy',q)
