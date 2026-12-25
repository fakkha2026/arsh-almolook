# يقص كتل الجبال من تصميمه ١٥ (الإحداثيات على مقاس ١٠٠٠×٢٠٠٠)
import numpy as np,cv2
im=cv2.resize(cv2.imread('15.jpg'),(1000,2000),interpolation=cv2.INTER_AREA)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); H,S,V=[hsv[...,i].astype(int) for i in range(3)]
m=((S<105)|(V<95)).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
P=[[(462,700),(590,540),(765,420),(880,570),(920,640),(850,700),(790,830),(690,880),(590,830),(500,760)],
   [(485,1140),(630,990),(770,895),(900,1040),(960,1160),(880,1230),(720,1220),(640,1290),(540,1230)],
   [(465,1560),(600,1450),(715,1350),(830,1470),(880,1570),(760,1650),(640,1690),(540,1660)]]
tiles=[]
for i,p in enumerate(P):
    pm=np.zeros(m.shape,np.uint8); cv2.fillPoly(pm,[np.array(p)],255)
    a=cv2.bitwise_and(m,pm)
    c,_=cv2.findContours(a,0,2); a[:]=0; cv2.drawContours(a,[x for x in c if cv2.contourArea(x)>500],-1,255,-1)
    x,y,w,h=cv2.boundingRect(a); st=np.dstack([im,cv2.GaussianBlur(a,(5,5),0)])[y:y+h,x:x+w]
    cv2.imwrite(f'jabal{i+1}.png',st)
    al=st[...,3:]/255.; tiles.append(cv2.resize((st[...,:3]*al+np.array([255,0,255])*(1-al)).astype(np.uint8),(450,420)))
cv2.imwrite('/tmp/claude-0/s/376963773880/scratchpad/st.jpg',np.hstack(tiles))
# شجرة صنوبر لأطراف السلاسل
roi=im[172:305,418:492].copy(); g=np.zeros(roi.shape[:2],np.uint8)
cv2.grabCut(roi,g,(5,5,64,122),np.zeros((1,65)),np.zeros((1,65)),8,cv2.GC_INIT_WITH_RECT)
cv2.imwrite('shajara.png',np.dstack([roi,np.where((g==1)|(g==3),255,0).astype(np.uint8)]))
