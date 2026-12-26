import cv2,numpy as np
def big(s):
    k,l,st,_=cv2.connectedComponentsWithStats(s.astype(np.uint8),connectivity=4);return l==1+np.argmax(st[1:,4])
def fillsmall(s,mx):
    k,l,st,_=cv2.connectedComponentsWithStats((~s).astype(np.uint8),connectivity=4);o=s.copy()
    for i in range(1,k):
        if st[i,4]<mx:o[l==i]=1
    return o
V=[]
for n in ['wolf','dragon','sea']:
    med=cv2.imread(n+'_med.png');net=cv2.imread(n+'_net.png',0)/255.;v=med.max(2)
    if n!='sea':
        s=cv2.imread(n+'_sol.png',0)>0
        nb=cv2.GaussianBlur(net,(0,0),3)
        s&=~((net<.10)&(v<95)&(nb<.13))
        if n=='wolf': s[60:112,790:850]&=(net[60:112,790:850]>.75)
        s=cv2.morphologyEx(s.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)))>0
        s=fillsmall(big(s),500)
    else:
        g=np.full(net.shape,cv2.GC_PR_BGD,np.uint8);g[net>.12]=cv2.GC_PR_FGD;g[net>.5]=cv2.GC_FGD;g[cv2.GaussianBlur(net,(0,0),4)<.03]=cv2.GC_BGD
        g[:,:355]=0;g[:,922:]=0;g[694:]=0
        # sure frame geometry (pillars + coral base)
        for x0,y0,x1,y1 in [(410,300,470,560),(810,300,868,560),(385,600,890,672),(395,560,470,640),(800,560,880,640)]:g[y0:y1,x0:x1]=1
        pane=np.zeros(net.shape,np.uint8);cv2.rectangle(pane,(474,238),(806,600),1,-1)
        d=((v<112)&(med[...,2]<70)&(pane>0)).astype(np.uint8);d=cv2.morphologyEx(d,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
        k,l=cv2.connectedComponents(d,connectivity=4);hole=l==l[330,640];print('pane',hole.sum())
        hole=~fillsmall(~hole,1) 
        k,l,st,_=cv2.connectedComponentsWithStats((~hole).astype(np.uint8));
        for i in range(1,k):
            if st[i,4]<2500:hole[l==i]=1
        g[hole]=0
        b=np.zeros((1,65));f=b.copy();cv2.grabCut(med,g,None,b,f,6,cv2.GC_INIT_WITH_MASK)
        s=((g==1)|(g==3))&~hole;s=cv2.morphologyEx(s.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0;s=fillsmall(big(s),150)
    a=cv2.GaussianBlur(cv2.erode(s.astype(np.uint8)*255,cv2.getStructuringElement(1,(3,3))),(0,0),.9)
    cv2.imwrite(n+'_M.png',a);A=a[...,None]/255.
    V.append((med*A+np.array([200,60,230])*(1-A)).astype(np.uint8)[:,270:1010])
cv2.imwrite('v.png',np.hstack(V))
