import cv2, numpy as np
K=2048/1932
x=cv2.imread('jadid/p13_t.jpg'); m=np.zeros(x.shape[:2],np.uint8)
for cx,cy,a,b in [(975,195,48,20),(1422,228,45,20),(190,1785,52,24),(440,1612,52,24),(1352,150,14,16)]:
    cv2.ellipse(m,(int(cx*K),int(cy*K)),(int(a*K),int(b*K)),0,0,360,255,-1)
# رقعة عشب نظيفة من فوقها
s=np.roll(x,int(60*K),axis=0); w=cv2.GaussianBlur(m,(0,0),6).astype(np.float32)[...,None]/255
x=(x*(1-w)+s*w).astype(np.uint8)
for p in ('jadid/p13_t.jpg','/mnt/user-data/outputs/المربع 13 بالشجر الجديد.jpg'): cv2.imwrite(p,x,[1,95])
P=cv2.imread('/mnt/user-data/outputs/مخطط المربع 13.jpg')
cv2.imwrite('/mnt/user-data/outputs/مقارنة المربع 13.jpg',np.hstack([cv2.resize(P,(1200,1200)),np.full((1200,16,3),(0,0,255),np.uint8),cv2.resize(x,(1200,1200))]),[1,93])
