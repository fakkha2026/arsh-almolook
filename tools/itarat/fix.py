import cv2,numpy as np
def L(n):return cv2.imread(n+'_M.png',0),cv2.imread(n+'_med.png')
def sv(n,m):cv2.imwrite(n+'_M.png',m)
def cut(m,med,x0,y0,x1,y1,thr=None,cond=None):
    r=m[y0:y1,x0:x1];c=np.ones(r.shape,bool) if cond is None else cond(med[y0:y1,x0:x1].astype(int));r[cv2.dilate(c.astype(np.uint8),np.ones((2,2),np.uint8))>0]=0
dk=lambda t:(lambda p:p.max(2)<t)
m,d=L('wolf')
cut(m,d,752,78,800,112,cond=dk(105));cut(m,d,440,92,492,112,cond=dk(110))
sv('wolf',m)
m,d=L('dragon')
grey=lambda p:(p[...,2]-p[...,0]<28)&(p.max(2)<110)
cut(m,d,398,415,440,500,cond=grey);cut(m,d,490,515,525,560,cond=grey);cut(m,d,455,118,482,146,cond=grey)
sv('dragon',m)
m,d=L('sea')
cut(m,d,330,293,407,340);cut(m,d,872,288,960,330);cut(m,d,877,420,960,466)
cv2.fillConvexPoly(m,np.array([[612,205],[668,205],[641,264]]),255)
p=d[535:625,490:570].astype(int);r=m[535:625,490:570];q=((p.max(2)>78)).astype(np.uint8);q=cv2.morphologyEx(q,2,np.ones((2,2),np.uint8));r[:]=np.maximum(r,cv2.GaussianBlur(q*255,(0,0),.8))

pg=np.zeros(m.shape,np.uint8);cv2.fillPoly(pg,[np.array([[0,0],[1279,0],[1279,560],[925,598],[888,606],[890,635],[880,655],[850,672],[790,680],[640,684],[520,684],[440,684],[404,668],[390,648],[388,622],[366,606],[355,560],[0,560]])],255)
m=np.minimum(m,cv2.GaussianBlur(pg,(0,0),1.5))
sv('sea',m)
V=[]
for n in ['wolf','dragon','sea']:
    m,d=L(n);A=m[...,None]/255.;V.append((d*A+np.array([200,60,230])*(1-A)).astype(np.uint8)[:,270:1010])
cv2.imwrite('v.png',np.hstack(V))
