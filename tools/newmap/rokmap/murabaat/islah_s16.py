import cv2,numpy as np
a=cv2.imread('s16_asl.jpg');b=cv2.resize(cv2.imread('saha16.jpg'),(2048,2048),interpolation=cv2.INTER_CUBIC);print(a.shape)
A=cv2.resize(a,(1024,1024),interpolation=cv2.INTER_AREA);B=cv2.imread('saha16.jpg')
g=lambda i:cv2.GaussianBlur(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY),(0,0),1.5).astype(np.float32)
for n,s in {'left':(0,1000,0,150),'bottom':(960,1024,100,1000),'mid':(400,850,200,650),'right':(300,850,970,1024)}.items():
    p=g(A)[s[0]:s[1],s[2]:s[3]];q=g(B)[s[0]:s[1],s[2]:s[3]];print(n,cv2.phaseCorrelate(q,p,cv2.createHanningWindow(p.shape[::-1],cv2.CV_32F)),(A[s[0]:s[1],s[2]:s[3]].mean((0,1))-B[s[0]:s[1],s[2]:s[3]].mean((0,1))).round(1))
k=2048/1932
P=np.array([(1932,300),(1822,300),(1822,366),(1838,380),(1851,392),(1862,410),(1878,424),(1888,446),(1903,462),(1908,486),(1915,500),(1932,506)],np.float32)*k
m=np.zeros((2048,2048),np.float32);cv2.fillPoly(m,[P.astype(np.int32)],1.);m=cv2.GaussianBlur(m,(0,0),2.2)[...,None]
# عشب من نفس الرسمة: فوق المكان مباشرة
T=np.roll(a,(260,-0),(0,1)).astype(np.float32);lo=lambda I:cv2.GaussianBlur(I.astype(np.float32),(0,0),40)
T=T-lo(T.astype(np.uint8))+lo(b)+ (a[600:900,1960:].mean((0,1))-b[600:900,1960:].mean((0,1)))
o=(a*(1-m)+T*m).clip(0,255).astype(np.uint8);cv2.imwrite('s16.jpg',o,[1,95])
cv2.imwrite('/tmp/w/z.jpg',np.hstack([a[200:750,1500:],o[200:750,1500:]]))
