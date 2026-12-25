# python3 clean.py N "cx,cy,a,b;..."  — يمسح بقع صغيرة (إحداثيات 1932) ويحدّث المقارنة
import cv2, numpy as np, sys
n=int(sys.argv[1]); K=2048/1932
x=cv2.imread(f'jadid/p{n:02d}_t.jpg'); m=np.zeros(x.shape[:2],np.uint8)
for q in sys.argv[2].split(';'):
    cx,cy,a,b=map(float,q.split(',')); cv2.ellipse(m,(int(cx*K),int(cy*K)),(int(a*K),int(b*K)),0,0,360,255,-1)
x=cv2.inpaint(x,m,9,cv2.INPAINT_TELEA)
for p in (f'jadid/p{n:02d}_t.jpg',f'/mnt/user-data/outputs/المربع {n} بالشجر الجديد.jpg'): cv2.imwrite(p,x,[1,95])
P=cv2.imread(f'/mnt/user-data/outputs/مخطط المربع {n}.jpg')
cv2.imwrite(f'/mnt/user-data/outputs/مقارنة المربع {n}.jpg',np.hstack([cv2.resize(P,(1200,1200)),np.full((1200,16,3),(0,0,255),np.uint8),cv2.resize(x,(1200,1200))]),[1,93])
