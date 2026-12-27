import cv2,numpy as np,json
from PIL import Image
N=dict(valhalla='قاعة فالهالا',ninja='نينجا الظلال',phoenix='الفينيق الذهبي',steel='التنين الفولاذي',jaguar='محارب الجاكوار',elf='غابة الإلف',bolt='صاعقة البرق',pinkc='الكريستال الوردي',coral='العرش المرجاني',light='النور السماوي',shadow='لورد الظلال',volcano='العرش البركاني',fort='حصن البلورات',icelord='لورد الجليد المظلم',pumpkin='حصاد الرعب',icephx='الفينيق الجليدي')
G={'ninja','pinkc','coral','shadow','fort','pumpkin'};S=1536
sh=Image.new('RGB',(1600,1600))
for i,(k,n) in enumerate(N.items()):
    im=cv2.imread(f'v_{k}.png');m=cv2.imread(f'w_{k}.png',0);ys,xs=np.where(m>0);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    m=cv2.copyMakeBorder(m,4,4,4,4,0);m=cv2.erode(m,np.ones((3,3)))[4:-4,4:-4]
    im,m=im[y0:y1,x0:x1],m[y0:y1,x0:x1];s=.76*S/max(m.shape)
    im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC);a=cv2.resize(cv2.GaussianBlur(m,(3,3),0),im.shape[1::-1])[...,None]/255.
    bg=np.zeros((S,S,3));bg[:]=(0,255,0) if k in G else (255,0,255)
    h,w=a.shape[:2];Y,X=(S-h)//2,(S-w)//2;bg[Y:Y+h,X:X+w]=im*a+bg[Y:Y+h,X:X+w]*(1-a)
    p=Image.fromarray(bg.astype(np.uint8)[...,::-1]);p.save(f'out/{i+1:02d} {n}.png');sh.paste(p.resize((396,396),3),(i%4*400,i//4*400))
sh.save('s.png')
