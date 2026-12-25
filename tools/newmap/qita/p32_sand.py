# رقعتا الرمل الموجودتان بالمخطط
import cv2, numpy as np
K=2048/1932
o=cv2.imread('jadid/p32.jpg')
code=open('p25_autumn.py').read(); code=code[code.index('S=cv2.imread'):].split("cv2.imwrite")[0]
for cx,cy,fx,fy,flip in ((730,590,1.05,1.0,False),(372,1360,1.55,1.0,True)):
    c=code.replace("P=S[y0:y1,x0:x1].astype(np.float32); h,w=P.shape[:2]",
        "P=cv2.resize(S[y0:y1,x0:x1],None,fx=%s,fy=%s); P=(P[:,::-1] if %s else P).astype(np.float32); h,w=P.shape[:2]"%(fx,fy,flip))
    c=c.replace("int(1445*K),int(1312*K)","int(%d*K),int(%d*K)"%(cx,cy))
    exec(c)
# النهر كما رسمه Gemini
exec(open('p32_fix.py').read().split('im=cv2.cvtColor(np.clip(lab')[0].split('hsv=cv2.cvtColor')[0])
r=np.zeros((2048,2048),np.uint8); R2=[l for l in open('p32_fix.py') if l.startswith('RIVER=')][0]; exec(R2)
cv2.fillPoly(r,[(np.array(RIVER)*K).astype(np.int32)],255)
al=cv2.GaussianBlur(r,(0,0),3).astype(np.float32)[...,None]/255
o=(o*(1-al)+im*al).astype(np.uint8)
cv2.imwrite('jadid/p32.jpg',o,[1,97])
