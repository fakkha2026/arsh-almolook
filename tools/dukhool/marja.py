# مرجع القادة الأسطوريين التسعة (٣×٣ على أبيض) لصورة شاشة الدخول الثانية
import os;from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../')
L=['frida','valentina','olaf','lucien','saif','carmen','timur','bastian','ganzo'];o=Image.new('RGB',(2100,2160),'white')
for i,f in enumerate(L):
    im=Image.open(f'{R}lead_{f}.webp').convert('RGBA');im=im.crop(im.getbbox());s=min(660/im.width,680/im.height);im=im.resize((round(im.width*s),round(im.height*s)),3)
    o.paste(im,(i%3*700+(700-im.width)//2,i//3*720+700-im.height),im)
o.save('/tmp/مرجع الأساطير.png')
