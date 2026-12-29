import numpy as np,cv2
c=cv2.VideoCapture('nahr.mp4');A=[]
while 1:
    ok,f=c.read()
    if not ok:break
    A.append(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)[190:630] if f.shape[0]==720 else 0)
A=np.array(A,np.float32);med=np.median(A[::4],0);R=(A-med).clip(0);np.save('/tmp/R.npy',R.astype(np.float16));print(A.shape)
# شدة الموجات الكبيرة لكل نص ثانية
b=[cv2.erode(x,np.ones((9,5),np.uint8)) for x in R];print([round(float(np.mean(b[i])),2) for i in range(0,240,8)])
# سرعة
for i in range(20,220,30):
    a,d=R[i][:,:],R[i+6];best=max(range(-40,120,2),key=lambda k:(a[:,max(0,-k):1280-max(0,k)]*d[:,max(0,k):1280-max(0,-k)]).mean());print(i,best/6*24,'px/s',end=' ')
