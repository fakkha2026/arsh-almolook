# صورة بطل واحد على أبيض ١٥٣٦ لجيمني: python3 batal.py frida فريدا
import os,sys;from PIL import Image
f,n=sys.argv[1:3];im=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),f'../../lead_{f}.webp')).convert('RGBA');im=im.crop(im.getbbox());s=1350/max(im.size);im=im.resize((round(im.width*s),round(im.height*s)),3)
o=Image.new('RGB',(1536,1536),'white');o.paste(im,((1536-im.width)//2,(1536-im.height)//2),im);o.save(f'/tmp/{n}.png')
