# المربع ٢٦: حذف الشكل اللي يشبه الكتابة في النهر (المربع ٢٥ المجاور ما فيه)
import cv2, numpy as np
K=2048/1932
a=cv2.imread('/mnt/user-data/attachments/6af2e8a0-5104-51f7-80e4-93403d288a2f/c367d93e-image.jpg'); h,w=a.shape[:2]
im=cv2.resize(a[:h-5,:w-5],(2048,2048),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
m=np.zeros((2048,2048),np.uint8)
cv2.fillPoly(m,[(np.array([(12,438),(60,408),(105,378),(135,362),(182,385),(178,420),(150,448),(90,462),(40,482),(15,476)])*K).astype(np.int32)],255)
al=cv2.GaussianBlur(m,(0,0),5).astype(np.float32)[...,None]/255
# مجرى النهر: نعيد رسمه بلون الماء السليم وخطوط التيار
def sp(p): return (np.array(p)*K).astype(np.int32)
src=np.roll(im,(int(66*K),int(-145*K)),axis=(0,1))
w=np.zeros((2048,2048),np.uint8); cv2.fillPoly(w,[sp([(0,425),(70,390),(130,368),(210,345),(240,420),(150,442),(95,468),(45,505),(0,545)])],255)
col=np.median(im[int(395*K):int(415*K),int(215*K):int(245*K)].reshape(-1,3),0)
rng=np.random.default_rng(26)
flat=col+cv2.GaussianBlur(rng.standard_normal((2048,2048)).astype(np.float32),(0,0),9)[...,None]*60
for pts,v,t in (([(0,470),(60,425),(130,395),(215,372)],38,7),([(10,510),(70,455),(140,425),(225,400)],24,5),([(20,450),(75,412),(120,392)],30,4)):
    ln=np.zeros((2048,2048),np.float32); cv2.polylines(ln,[sp(pts)],False,1,int(t*K),cv2.LINE_AA)
    flat+=cv2.GaussianBlur(ln,(0,0),2)[...,None]*v
flat=np.clip(flat,0,255)
hsv=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2HSV)
al2=cv2.GaussianBlur(cv2.bitwise_and(w,cv2.dilate(m,np.ones((45,45),np.uint8))),(0,0),7).astype(np.float32)[...,None]/255
cv2.imwrite('jadid/p26_raw.jpg',np.clip(im*(1-al2)+flat*al2,0,255).astype(np.uint8),[1,97])
