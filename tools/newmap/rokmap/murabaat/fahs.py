import sys;from PIL import Image;import numpy as np,cv2
n=int(sys.argv[1])
p=np.array(Image.open(f'r{n:02d}.jpg').convert('RGB').resize((1024,1024)));g=np.array(Image.open(f'm{n:02d}.jpg').convert('RGB'))
hsv=cv2.cvtColor(p,cv2.COLOR_RGB2HSV);rock=((hsv[...,1]<60)&(hsv[...,2]>90)).astype(np.uint8);rock=cv2.morphologyEx(rock,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
ridge=(cv2.cvtColor(g,cv2.COLOR_RGB2HSV)[...,1]<70).astype(np.uint8)
o=(p*0.6).astype(np.uint8);o[ridge>0]=(o[ridge>0]*0.45+np.array([255,0,0])*0.55).astype(np.uint8)
pas=((g[...,0]>150)&(g[...,1]<170)&(g[...,1]>120)&(g[...,2]<120)).astype(np.uint8);o[pas>0]=[0,120,255]
Image.fromarray(o).save(f'/tmp/ov{n:02d}.jpg',quality=85)
print('فوق المخطط',round((rock&ridge).sum()/ridge.sum(),2),'برا',round((rock&(1-cv2.dilate(ridge,np.ones((60,60),np.uint8)))).sum()/max(rock.sum(),1),2))
