import cv2,numpy as np,sys
k=sys.argv[1]
S=cv2.imread(f'S_{k}.png').astype(np.float32);a=cv2.imread(f'new_{k}m.png',-1)[...,3].astype(np.float32)[...,None]/255
W=np.load(f'W_{k}.npy');ys,xs=np.where(W>0);h,w=W.shape
x0,x1,y0,y1=max(0,xs.min()-80),min(w,xs.max()+80),max(0,ys.min()-80),min(h,ys.max()+80)
cap=cv2.VideoCapture(f'new_{k}.mp4');fs=[];i=0
while True:
    ok,f=cap.read()
    if not ok:break
    if i in (0,10,20,167): fs.append((S*(1-a)+f*a).astype(np.uint8)[y0:y1,x0:x1])
    i+=1
cv2.imwrite(f'c_{k}.jpg',np.hstack(fs[:3]))
# gif for motion check
import subprocess
