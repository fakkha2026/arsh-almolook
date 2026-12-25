# المربع ٢٢: جزيرة العرش مسطحة مثل المخطط (شيل الممر والحواف الداخلية اللي زادها Gemini)
import cv2, numpy as np
K=2048/1932
def S(p): return (np.array(p)*K).astype(np.int32)
im=cv2.resize(cv2.imread('jadid/p22_orig.jpg'),(2048,2048),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
m=np.zeros((2048,2048),np.uint8)
cv2.polylines(m,[S([(570,505),(520,470),(455,455),(410,410),(395,370),(350,340),(325,305)])],False,255,int(130*K))
for p in ([(615,185),(668,230),(665,295),(598,355),(548,398),(490,398),(472,362),(412,340),(428,312),(498,318),(555,295),(598,245)],
          [(0,372),(70,388),(135,422),(148,398),(205,445),(300,428),(342,392),(405,438),(410,470),(335,488),(295,528),(195,545),(135,505),(105,478),(0,482)],
          [(352,75),(392,30),(435,60),(432,112),(385,108)]):
    cv2.fillPoly(m,[S(p)],255)
for p in ([(70,375),(150,375),(150,425),(70,425)],[(355,60),(470,60),(475,125),(380,115)]):
    cv2.fillPoly(m,[S(p)],255)
m=cv2.dilate(m,np.ones((17,17),np.uint8))
br=np.zeros_like(m); cv2.fillPoly(br,[S([(490,518),(562,470),(692,585),(610,642)])],255); m[br>0]=0
a=cv2.GaussianBlur(m,(0,0),5).astype(np.float32)[...,None]/255
# لون العشب من المحيط، وملمسه من أرض عشب سليمة
h=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
g=((h[...,0]>30)&(h[...,0]<80)&(h[...,2]>135)&(cv2.dilate(m,np.ones((31,31),np.uint8))==0)).astype(np.float32)
low=cv2.GaussianBlur(im*g[...,None],(0,0),60)/(cv2.GaussianBlur(g,(0,0),60)[...,None]+1e-6)
det=im-cv2.GaussianBlur(im,(0,0),8)
c=det[int(1000*K):int(1360*K),int(850*K):int(1300*K)]  # عشب فاضي من وسط المربع
c=np.vstack([c,c[::-1]]); c=np.hstack([c,c[:,::-1]])
tex=np.tile(c,(2048//c.shape[0]+1,2048//c.shape[1]+1,1))[:2048,:2048]
out=np.clip(im*(1-a)+(low+np.clip(tex,-22,22))*a,0,255)
p=S([(752,752),(850,850),(985,855),(1045,975)]).astype(float); t=np.linspace(0,1,300)[:,None]
path=((1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]).astype(np.int32)
r=np.zeros((2048,2048),np.float32)
for i in range(len(path)-1):
    f=i/len(path); v=1.0 if f<.72 else max(0,(1-f)/.28)
    cv2.line(r,tuple(map(int,path[i])),tuple(map(int,path[i+1])),float(v),int(50*K))
nz=cv2.GaussianBlur(np.random.default_rng(22).standard_normal((2048,2048)).astype(np.float32),(0,0),4)*55
ra=np.clip(cv2.GaussianBlur(r+nz*.02*(r>0),(0,0),4),0,1)[...,None]
y,x=S([(330,1045)])[0][::-1]; col=np.median(im[y-10:y+11,x-10:x+11].reshape(-1,3),0)
ln=np.zeros((2048,2048),np.float32)
for off,v in ((-12,-12),(3,9),(13,-9)): cv2.polylines(ln,[path+np.array([0,off])],False,v,4,cv2.LINE_AA)
tx=cv2.GaussianBlur(ln,(0,0),1.5)+nz*.4
cv2.imwrite('jadid/p22_raw.jpg',(out*(1-ra)+np.clip(col+tx[...,None],0,255)*ra).astype(np.uint8),[1,97])
