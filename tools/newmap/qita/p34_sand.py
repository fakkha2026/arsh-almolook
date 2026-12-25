# رقعة الرمل الموجودة بالمخطط
import cv2, numpy as np
K=2048/1932
o=cv2.imread('jadid/p34.jpg')
code=open('p25_autumn.py').read(); code=code[code.index('S=cv2.imread'):].split("cv2.imwrite")[0]
for cx,cy,fx,fy,flip in ((725,1648,1.05,0.8,False),):
    c=code.replace("P=S[y0:y1,x0:x1].astype(np.float32); h,w=P.shape[:2]",
        "P=cv2.resize(S[y0:y1,x0:x1],None,fx=%s,fy=%s); P=(P[:,::-1] if %s else P).astype(np.float32); h,w=P.shape[:2]"%(fx,fy,flip))
    c=c.replace("int(1445*K),int(1312*K)","int(%d*K),int(%d*K)"%(cx,cy))
    exec(c)
cv2.imwrite('jadid/p34.jpg',o,[1,97])
