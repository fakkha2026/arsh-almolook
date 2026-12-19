# صورة تكميل: المخطط + شريط من الجيران المرسومين (يسار/فوق) في مكانه — عشان جيمني يكمل الرسم بدل ما ينسخ
import sys,numpy as np
from PIL import Image
n=int(sys.argv[1]);PX=1024;ov=int(PX*.194);i,j=(n-1)%6,(n-1)//6
g=np.array(Image.open(f'm{n:02d}.jpg').convert('RGB')).astype(np.float32)
def put(nb,side):
  try:J=np.array(Image.open(f'r{nb:02d}.jpg').convert('RGB').resize((PX,PX),Image.LANCZOS)).astype(np.float32)
  except FileNotFoundError:return
  w=np.ones(ov,np.float32);w[-30:]=np.linspace(1,0,30)
  if side=='L':g[:,:ov]=J[:,PX-ov:]*w[None,:,None]+g[:,:ov]*(1-w[None,:,None])
  else:g[:ov]=J[PX-ov:]*w[:,None,None]+g[:ov]*(1-w[:,None,None])
if i>0:put(n-1,'L')
if j>0:put(n-6,'T')
Image.fromarray(g.clip(0,255).astype(np.uint8)).save(f'tak{n:02d}.jpg',quality=93)
