# يشيل ورش الخشب والسياجات ويحط مكانها أرضيات حجر من نفس الصورة -> ard.png
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
S=Image.open('ard_asli.jpg').convert('RGB');W,H=S.size;I=S.copy()
def mask(poly,f=1.2,size=(W,H)):
    m=Image.new('L',(size[0]*2,size[1]*2),0);ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in poly],fill=255)
    return m.resize(size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(f))
# عشب داخلي (أغمق): نقشة العشب نفسها من فوق الصورة بلون العشب الداخلي
A=np.asarray(S).astype(float)
def grass(box_mean,con=.55):
    t=A[0:190,150:770];t=np.concatenate([t,t[::-1]],0);t=np.tile(t,(5,6,1))[:H,:W]
    m=np.array([A[b[1]:b[3],b[0]:b[2]].reshape(-1,3).mean(0) for b in box_mean]).mean(0)
    return Image.fromarray(((t-t.mean((0,1)))*con+m).clip(0,255).astype('uint8'))
GI=grass([(690,630,715,680),(1860,690,1900,720),(1345,1040,1350,1050)])
def fill(poly,src,f=3):I.paste(src,(0,0),mask(poly,f))
def pad(src,corn,dst,w):  # corn: يسار، فوق، يمين، تحت + سماكة
    l,t,r,b=corn;x0,y0,x1,y1=l[0]-6,t[1]-6,r[0]+6,b[1]+8
    c=src.crop((x0,y0,x1,y1));m=mask([(p[0]-x0,p[1]-y0) for p in corn],.8,c.size)
    k=w/(r[0]-l[0]);n=(round(c.width*k),round(c.height*k));c=c.resize(n,Image.LANCZOS);m=m.resize(n,Image.LANCZOS)
    cx=((l[0]+r[0])/2-x0)*k;cy=((l[1]+r[1])/2-y0)*k
    I.paste(c,(round(dst[0]-cx),round(dst[1]-cy)),m)
PS=[(484,1118),(619,1042),(750,1118),(615,1202)]      # أرضية صغيرة نظيفة
PB=[(1715,1118),(1874,1030),(2023,1116),(1865,1212)]  # أرضية كبيرة نظيفة
from scipy.ndimage import map_coordinates
def road(x0,x1,yl,w=26):  # شارع يمين-فوق منسوخ من الشارع النظيف (يمين تحت). yl(x)= حافته السفلى
    global I
    O=np.asarray(I).astype(float).copy();src=lambda x:935-(x-2050)*.567
    for X in range(x0,x1):
        k=(X-x0)%262;sX=2060+k;y=yl(X);ys=np.arange(int(y)-w-1,int(y)+3)
        al=np.clip(np.minimum(ys-(y-w)+.5,y-ys+.5),0,1)
        for c in range(3):
            v=map_coordinates(A[:,sX,c],[src(sX)-(y-ys)],order=1);O[ys,X,c]=O[ys,X,c]*(1-al)+v*al
    I=Image.fromarray(O.clip(0,255).astype('uint8'))
def road2(x0,x1,d,yl,w=27):  # شارع يمين-تحت: ننسخ من نفس الشارع على بعد d
    global I
    O=np.asarray(I).astype(float).copy()
    for X in range(x0,x1):
        y=yl(X);ys=np.arange(int(y)-w-1,int(y)+3);al=np.clip(np.minimum(ys-(y-w)+.5,y-ys+.5),0,1)*min(1,(X-x0+1)/6,(x1-X)/6)
        for c in range(3):O[ys,X,c]=O[ys,X,c]*(1-al)+map_coordinates(A[:,X+d,c],[yl(X+d)-(y-ys)],order=1)*al
    I=Image.fromarray(O.clip(0,255).astype('uint8'))
def under(poly,src,yl,f=4):  # تعبئة عشب بس تحت خط الشارع
    m=np.asarray(mask(poly,f)).astype(float);yy,xx=np.mgrid[:H,:W];m*=np.clip(yy-yl(xx)+1,0,1);I.paste(src,(0,0),Image.fromarray(m.astype('uint8')))
if __name__=='__main__':
    GI=grass([(1631,905,1653,921),(1448,1001,1500,1027),(1905,556,1975,560)],.75);GO=grass([(1700,1230,1800,1290),(300,960,400,1010)],1)
    ln=lambda x:744-(x-235)*.577
    fill([(240,742),(690,482),(712,474),(735,498),(752,545),(756,550),(756,583),(738,592),(716,600),(716,712),(800,728),(832,790),(848,800),(846,822),(745,872),(708,872),(600,930),(597,960),(236,753)],GI,1.6)
    G2=Image.new('RGB',(W,H));G2.paste(S,(60,-170))
    l2=lambda x:755+(x-177)*.565
    under([(130,880),(140,840),(215,775),(262,785),(380,850),(390,905),(255,985),(230,975)],G2,l2,6)
    fill([(x,ln(x)-24-h) for x,h in ((395,0),(695,0),(695,18),(395,18))],GI,2)
    road(236,692,ln)
    road2(236,312,95,l2);road2(385,465,-75,l2)
    for c in [(634,398),(490,483),(345,572)]:pad(S,PS,c,266)
    for c in [(524,664),(383,746),(665,746),(524,828)]:pad(S,PS,c,262)
    fill([(1905,705),(1960,735),(1975,752),(2130,850),(2112,868),(1970,951),(1727,812),(1738,790)],GI,1.5)
    fill([(1858,585),(1880,560),(1985,559),(2012,568),(2030,580),(2100,627),(2112,645),(1980,735),(1930,735),(1850,650)],GI,1.5)
    pad(S,PB,(1985,641),255);pad(S,PB,(1916,833),318)
    pad(S,PB,(1681,1003),336)
    l3=lambda x:1237-(x-1500)*.578
    under([(1515,1190),(1700,1090),(1700,1180),(1650,1200),(1530,1235)],GO,l3,4);road(1512,1700,l3)
    pad(S,[(1341,1108),(1512,1010),(1677,1107),(1500,1206)],(1509,1107),336)
    # ٤) نشيل كل الأرضيات من الأرض (المبنى له قاعدته)، والأرضية تنرسم باللعبة بس على المكان الفاضي: ct_pad.webp
    I.save('ard_ma_ardiyat.png')
    c=S.crop((1700,1015,2040,1225));m=mask([(x-1700,y-1015) for x,y in PB],.7,c.size);c.putalpha(m);c.resize((680,420),Image.LANCZOS).crop((20,20,656,404)).save('../../ct_pad.webp',quality=88)
    def erase(p,src,d=5):
        cx=sum(q[0] for q in p)/4;cy=sum(q[1] for q in p)/4
        fill([(x+(d*1.6 if x>cx+60 else -d*1.6 if x<cx-60 else 0),y+(d if y>cy+30 else -d if y<cy-30 else 0)) for x,y in p],src,1.6)
    ZN=[((634,398),300),((490,483),300),((345,572),300),((196,661),300),((950,937),290),((797,1013),290),((1116,1014),290),((957,1101),290),((617,1122),300),((797,1215),300),((1116,1208),300),((1981,424),360),((2171,526),360),((2359,646),360),((1509,1107),350),((1681,1003),350),((1870,1121),345)]
    dm=lambda c,w:[(c[0]-w/2,c[1]),(c[0],c[1]-w*.295),(c[0]+w/2,c[1]),(c[0]-2,c[1]+w*.315)]
    for c in [(634,398),(490,483),(345,572)]:erase(dm(c,266),GO)
    erase([(65,660),(196,583),(327,655),(190,741)],GO)
    for c in [(524,664),(383,746),(665,746),(524,828)]:erase(dm(c,262),GI)
    erase([(815,937),(951,860),(1086,937),(950,1018)],GI,2)
    for c in [(797,1013),(1116,1014),(957,1101)]:erase(dm(c,264),GI)
    for c in [(617,1122),(797,1215),(1116,1208)]:erase(dm(c,264),GO)
    for p in [[(1820,421),(1985,326),(2142,421),(1974,521)],[(2005,533),(2172,419),(2336,528),(2165,633)],[(2194,646),(2362,546),(2523,645),(2350,748)]]:erase(p,GO)
    erase([(1977,760),(2146,659),(2300,757),(2131,860)],GI);erase(dm((1985,641),256),GI);erase(dm((1916,833),320),GI)
    erase(dm((1681,1003),338),GI);erase(dm((1509,1107),338),GI,4);erase(PB,GO)
    # خيوط الحجر الباقية (قطع صغيرة غير متصلة بالشوارع) -> عشب
    from scipy.ndimage import label,binary_dilation,find_objects
    X=np.asarray(I).astype(int);ng=(X[...,1]-np.maximum(X[...,0],X[...,2]))<14
    z=np.zeros((H,W),bool)
    for c,w in ZN:z|=np.asarray(mask(dm(c,w),.1))>10
    lb,n=label(ng,np.ones((3,3)));cnt=np.bincount(lb.ravel());ok=(cnt<330)&(cnt>5);ok[0]=False
    t=np.asarray(I.filter(ImageFilter.GaussianBlur(1)));b=ok[lb]&z
    I.paste(GO,(0,0),Image.fromarray((binary_dilation(b,iterations=2)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)))
    # بقايا أوتاد السياج على الشارع
    import cv2
    z=np.asarray(mask([(2005,545),(2125,625),(2125,655),(2005,585)],.1))>10;X=np.asarray(I).astype(int)
    b=z&(X[...,0]-X[...,2]>55)&(X[...,0]>=X[...,1]);b=binary_dilation(b,iterations=2)
    I=Image.fromarray(cv2.inpaint(np.asarray(I),(b*255).astype('uint8'),4,cv2.INPAINT_TELEA))
    I.save('ard.png');I.crop((40,230,2550,1330)).save('/tmp/a.png')
