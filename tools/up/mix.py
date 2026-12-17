import sys,numpy as np,cv2
from PIL import Image
src,upf,out,S=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4])
o=np.asarray(Image.open(src).convert('RGB').resize((S,S),Image.LANCZOS)).astype(np.float32)
u=np.asarray(Image.open(upf).convert('RGB').resize((S,S),Image.LANCZOS)).astype(np.float32)
g=cv2.cvtColor(u.astype(np.uint8),cv2.COLOR_RGB2GRAY).astype(np.float32)
e=np.hypot(cv2.Sobel(g,cv2.CV_32F,1,0,ksize=3),cv2.Sobel(g,cv2.CV_32F,0,1,ksize=3))
m=cv2.GaussianBlur(np.clip((e-25)/50,0,1),(0,0),3*S/1664)[...,None]
Image.fromarray(np.clip(o*(1-m)+u*m,0,255).astype(np.uint8)).save(out)
