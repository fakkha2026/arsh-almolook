import cv2,numpy as np,subprocess,sys
R='/home/claude/arsh-almolook/'
k=sys.argv[1]
cap=cv2.VideoCapture(R+f'wv_{k}.mp4');fr=[]
while True:
    ok,f=cap.read()
    if not ok:break
    fr.append(f)
N=len(fr);h,w=fr[0].shape[:2]
S=cv2.imread(f'S_{k}.png');W=np.load(f'W_{k}.npy');D=cv2.imread(f'D_{k}.png',0)
al=cv2.imread(R+f'wv_{k}m.png',-1)[...,3].astype(np.float32)/255
# flow from video around the patch
P=cv2.dilate(D,np.ones((121,121),np.uint8))>0
ring=(al>0.9)&P
g=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in fr]
acc=np.zeros((h,w,2),np.float32)
for i in range(0,N-2,6):
    acc+=cv2.calcOpticalFlowFarneback(g[i],g[i+2],None,.5,3,21,3,5,1.1,0)/2
acc/=len(range(0,N-2,6))
wt=ring.astype(np.float32)
num=cv2.GaussianBlur(acc*wt[...,None],(0,0),40);den=cv2.GaussianBlur(wt,(0,0),40)[...,None]+1e-6
F=num/den
ys,xs=np.where(W>0)
print(k,'flow in patch mean',F[ys,xs].mean(0),'ring raw mean',acc[ring].mean(0), 'speed',np.linalg.norm(acc[ring],axis=1).mean())
np.save(f'F_{k}.npy',F)
# water-only texture
wat=cv2.dilate(W,np.ones((3,3),np.uint8))
x0,x1,y0,y1=max(0,xs.min()-80),min(w,xs.max()+80),max(0,ys.min()-80),min(h,ys.max()+80)
hsv=cv2.cvtColor(S,cv2.COLOR_BGR2HSV).astype(int)
waterall=(((hsv[...,0]>=78)&(hsv[...,0]<=112)&(hsv[...,1]>45))|((hsv[...,1]<60)&(hsv[...,2]>205))).astype(np.uint8)
waterall=cv2.morphologyEx(waterall,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
T=S.copy()
sub=T[y0:y1,x0:x1];m=(1-waterall[y0:y1,x0:x1]).astype(np.uint8)*255
m=cv2.dilate(m,np.ones((5,5),np.uint8))
T[y0:y1,x0:x1]=cv2.inpaint(sub,m,7,cv2.INPAINT_TELEA)
Tb=cv2.GaussianBlur(T,(0,0),6).astype(np.float32);T=np.clip(Tb+(T.astype(np.float32)-Tb)*1.8,0,255).astype(np.uint8);cv2.imwrite(f'T_{k}.png',T)
# advect
L=N;cyc=int(sys.argv[2]) if len(sys.argv)>2 else 4  # cycles per loop
per=L/cyc
gx,gy=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32))
Wf=cv2.GaussianBlur(cv2.erode(W,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),2.5)
Wf3=Wf[...,None]
out=[]
for t in range(L):
    acc_=np.zeros((h,w,3),np.float32)
    for off in (0,.5):
        p=((t/per)+off)%1
        wgt=1-abs(2*p-1)
        mx=gx-F[...,0]*p*per;my=gy-F[...,1]*p*per
        acc_+=wgt*cv2.remap(T,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    # keep base detail: mix with still to keep foam structure
    syn=0.9*acc_+0.1*S.astype(np.float32)
    f=fr[t].astype(np.float32)*(1-Wf3)+syn*Wf3
    out.append(np.clip(f,0,255).astype(np.uint8))
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','24','-pix_fmt','yuv420p','-g','48','-movflags','+faststart',f'new_{k}.mp4'],stdin=subprocess.PIPE)
for f in out:p.stdin.write(f.tobytes())
p.stdin.close();p.wait()
na=np.maximum(al,Wf)
m=cv2.imread(R+f'wv_{k}m.png',-1);m[...,3]=np.clip(na*255,0,255).astype(np.uint8)
cv2.imwrite(f'new_{k}m.png',m)
# preview strip of patch at 4 times
crop=lambda a:a[y0:y1,x0:x1]
cv2.imwrite(f'prev_{k}.jpg',np.hstack([crop(out[i]) for i in (0,12,24)]))
