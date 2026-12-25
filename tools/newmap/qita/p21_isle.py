# المربع ٢١: جزيرة العرش مسطحة مثل المخطط (شيل الممر والحواف الداخلية اللي زادها Gemini)
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
im=cv2.resize(cv2.imread('jadid/p21_orig.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
m=np.zeros((2048,2048),np.uint8)
cv2.polylines(m,[S([(1675,232),(1590,245),(1505,285),(1525,355),(1460,420),(1400,472)])],False,255,int(105*K))
for p in ([(1232,235),(1285,205),(1330,285),(1440,345),(1432,392),(1335,378),(1250,318)],
          [(1505,438),(1600,425),(1700,440),(1800,405),(1932,350),(1932,495),(1850,525),(1750,545),(1640,520),(1525,480)],
          [(1495,100),(1540,45),(1575,70),(1525,115)]):
    cv2.fillPoly(m,[S(p)],255)
br=np.zeros_like(m); cv2.fillPoly(br,[S([(1215,575),(1345,455),(1410,505),(1315,625)])],255); m[br>0]=0
a=cv2.GaussianBlur(m,(0,0),5).astype(np.float32)[...,None]/255
# لون العشب من المحيط، وملمسه من أرض عشب سليمة
h=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
g=((h[...,0]>30)&(h[...,0]<80)&(h[...,2]>135)&(cv2.dilate(m,np.ones((31,31),np.uint8))==0)).astype(np.float32)
low=cv2.GaussianBlur(im*g[...,None],(0,0),60)/(cv2.GaussianBlur(g,(0,0),60)[...,None]+1e-6)
det=im-cv2.GaussianBlur(im,(0,0),8)
tex=np.roll(det,(-int(1000*K),int(850*K)),axis=(0,1))  # من العشب الفاضي في وسط المربع
cv2.imwrite('jadid/p21_raw.jpg',np.clip(im*(1-a)+(low+np.clip(tex,-22,22))*a,0,255).astype(np.uint8),[1,97])
