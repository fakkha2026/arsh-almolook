# المربع ٣٥: توحيد العشب (مزرق) وظلال الشجر، والنهر يبقى كما رسمه Gemini
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
a_=cv2.imread('/mnt/user-data/attachments/6af2e8a0-5104-51f7-80e4-93403d288a2f/9f439ec6-image.jpg'); h_,w_=a_.shape[:2]
orig=cv2.resize(a_[:h_-5,:w_-5],(2048,2048),interpolation=cv2.INTER_LANCZOS4)
hsv=cv2.cvtColor(orig,cv2.COLOR_BGR2HSV); lab=cv2.cvtColor(orig,cv2.COLOR_BGR2LAB).astype(np.float32)
# قناع النهر: الأزرق في أعلى اليسار
zone=np.zeros((2048,2048),np.uint8)
cv2.fillPoly(zone,[S([(0,0),(150,0),(260,200),(390,380),(480,560),(510,720),(660,1000),(730,1200),(820,1300),(980,1500),(1080,1932),(640,1932),(690,1700),(510,1300),(470,1150),(490,1060),(240,800),(240,600),(290,480),(150,300),(0,150)])],255)
river=((hsv[...,0]>=92)&(hsv[...,0]<=115)&(hsv[...,1]>105)&(zone>0)).astype(np.uint8)*255
river=cv2.morphologyEx(river,cv2.MORPH_CLOSE,np.ones((21,21),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(river); river=(np.isin(l,[i for i in range(1,n) if st[i,4]>8000])).astype(np.uint8)*255
river=cv2.dilate(river,np.ones((5,5),np.uint8))
g=((hsv[...,0]>32)&(hsv[...,0]<92)&(hsv[...,2]>100)&(lab[...,1]<118)&(river==0)).astype(np.float32)
low=cv2.GaussianBlur(lab*g[...,None],(0,0),60)/(cv2.GaussianBlur(g,(0,0),60)[...,None]+1e-6)
tgt=np.median(lab[g>0],axis=0)
lab+=(tgt-low)*cv2.GaussianBlur(g,(0,0),1.2)[...,None]
im=cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
# ظلال Gemini تحت الشجر
m=np.zeros((2048,2048),np.uint8)
hz=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
for ln in open('/tmp/p35_t.txt'):
    x,y,h,t=ln.split(); x,y,h=float(x)*K,float(y)*K,float(h)*K
    z=np.zeros_like(m); cv2.ellipse(z,(int(x+h*.40),int(y-h*.06)),(int(h*.62),int(h*.35)),8,0,360,255,-1)
    z[(hz[...,0]<28)|(hz[...,0]>95)]=0; m|=z
m[river>0]=0
gg=((hz[...,0]>32)&(hz[...,0]<92)&(hz[...,2]>100)&(cv2.dilate(m,np.ones((15,15),np.uint8))==0)).astype(np.float32)
base=cv2.GaussianBlur(im*gg[...,None],(0,0),40)/(cv2.GaussianBlur(gg,(0,0),40)[...,None]+1e-6)
p=im[int(600*K):int(750*K),int(1180*K):int(1660*K)]
det=np.clip(p-cv2.GaussianBlur(p,(0,0),7),-8,8)
det=np.hstack([det,det[:,::-1]]); det=np.vstack([det,det[::-1]]); det=np.tile(det,(2048//det.shape[0]+1,2048//det.shape[1]+1,1))[:2048,:2048]
al=cv2.GaussianBlur(m,(0,0),6).astype(np.float32)/255; al[river>0]=0
o=im*(1-al[...,None])+np.clip(base+det,0,255)*al[...,None]
cv2.imwrite('jadid/p35_raw.jpg',np.clip(o,0,255).astype(np.uint8),[1,97])
cv2.imwrite('/tmp/p35_river.png',river); cv2.imwrite('/tmp/p35_orig.png',orig)
