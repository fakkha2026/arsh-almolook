import cv2,numpy as np,json,sys,os
R='/home/claude/arsh-almolook/'
WV=json.load(open(R+'tools/water/wv_boxes.json'));SC=13312/1000
def crop(x0,y0,x1,y1,pre):
    X0,Y0,X1,Y1=[int(round(v*SC)) for v in (x0,y0,x1,y1)]
    out=np.zeros((Y1-Y0,X1-X0,3),np.uint8)
    for i in range(X0//832,(X1-1)//832+1):
      for j in range(Y0//832,(Y1-1)//832+1):
        t=cv2.imread(R+f'{pre}{i}_{j}.webp')
        ax0,ay0=max(X0,i*832),max(Y0,j*832);ax1,ay1=min(X1,(i+1)*832),min(Y1,(j+1)*832)
        out[ay0-Y0:ay1-Y0,ax0-X0:ax1-X0]=t[ay0-j*832:ay1-j*832,ax0-i*832:ax1-i*832]
    return out
mul=np.array([.78,.47,.26],np.float32)  # BGR
outs=[]
for k in sys.argv[1:]:
    vid=f'new_{k}.mp4' if os.path.exists(f'new_{k}.mp4') and k in('r1','r5') else R+f'wv_{k}.mp4'
    mk=f'new_{k}m.png' if k in('r1','r5') else R+f'wv_{k}m.png'
    cap=cv2.VideoCapture(vid);ok,f=cap.read();h,w=f.shape[:2]
    a=cv2.imread(mk,-1)[...,3].astype(np.float32)[...,None]/255
    N=cv2.resize(crop(*WV[k],'gmun_'),(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)
    v=f.astype(np.float32)*mul
    o=N*(1-a)+v*a
    outs.append(np.hstack([N,o]).astype(np.uint8))
    cv2.imwrite(f'nc_{k}.jpg',np.hstack([N,o]).astype(np.uint8))
