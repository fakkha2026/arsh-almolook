import numpy as np,cv2,json,sys,os
R='/home/claude/arsh-almolook/';O='/home/claude/fix/old/'
WV=json.load(open(R+'tools/water/wv_boxes.json'));SC=13312/1000
def crop(x0,y0,x1,y1,old=False):
    X0,Y0,X1,Y1=[int(round(v*SC)) for v in (x0,y0,x1,y1)]
    out=np.zeros((Y1-Y0,X1-X0,3),np.uint8)
    for i in range(X0//832,(X1-1)//832+1):
      for j in range(Y0//832,(Y1-1)//832+1):
        f=f'gmu_{i}_{j}.webp'; p=O+f if old and os.path.exists(O+f) else R+f
        t=cv2.imread(p)
        ax0,ay0=max(X0,i*832),max(Y0,j*832);ax1,ay1=min(X1,(i+1)*832),min(Y1,(j+1)*832)
        out[ay0-Y0:ay1-Y0,ax0-X0:ax1-X0]=t[ay0-j*832:ay1-j*832,ax0-i*832:ax1-i*832]
    return out
for k in ['r1','r5']:
    b=WV[k];cap=cv2.VideoCapture(R+f'wv_{k}.mp4');ok,f0=cap.read();h,w=f0.shape[:2]
    S=cv2.resize(crop(*b),(w,h),interpolation=cv2.INTER_AREA);So=cv2.resize(crop(*b,old=True),(w,h),interpolation=cv2.INTER_AREA)
    d=cv2.GaussianBlur(np.abs(S.astype(np.float32)-So).mean(2),(0,0),3)
    D=(d>12).astype(np.uint8)
    cv2.imwrite(f'/home/claude/fix/S_{k}.png',S);cv2.imwrite(f'/home/claude/fix/D_{k}.png',D*255);cv2.imwrite(f'/home/claude/fix/f0_{k}.png',f0)
    print(k,D.sum())
