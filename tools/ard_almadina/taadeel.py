# ٢٩ ديسمبر ١:١٩ م: على الأرض النظيفة من جيمني (٢٠٠٠×١١٢٥): حذف شارع الدائرة، ومساواة شارع الحانة مع اللي بجنبه -> ard_final.png
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy.ndimage import binary_dilation,shift as sh
I=Image.open('ard_nazeefa_m3allama.jpg').convert('RGB');W,H=I.size;S0=I.copy()
def mask(poly,f=.8):
    m=Image.new('L',(W*2,H*2),0);ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in poly],fill=255);return m.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(f))
def clone(m,dx,dy,src=None):   # يعبي القناع من نفس الصورة: المصدر على بعد (dx,dy)
    t=Image.new('RGB',(W,H));t.paste(src or I,(-dx,-dy));I.paste(t,(0,0),m)
arr=lambda m:np.asarray(m)>40
def toM(b,d=3,f=1.5):return Image.fromarray((binary_dilation(b,iterations=d)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(f))
a=np.asarray(I).astype(int);red=(a[...,0]>140)&(a[...,1]<95)&(a[...,2]<95);yy,xx=np.mgrid[:H,:W]
R1=red&(xx>1490)&(yy<640)&(yy>470)&(xx<1710);R2=red&(xx>1170)&(xx<1495)&(yy>780)&(yy<990)
# الوتد الصغير على الشارع
clone(mask([(1488,766),(1500,768),(1500,790),(1491,790)]),16,9)
# ١) الدائرة وشارعها
stub=arr(mask([(1518,573),(1538,586),(1676,512),(1690,503),(1660,490),(1640,500)],.1))
clone(toM(R1|stub,6,2),-1150,25,S0)
clone(mask([(1594,440),(1677,488),(1697,500),(1721,514),(1721,541),(1680,517),(1594,466)],1),-142,-85,S0)
# ٢) الخط الأحمر والشارع القديم
clone(toM(R2,5,2),0,66)
clone(mask([(1452,793),(1489,772),(1489,779),(1452,801)],.6),-45,26,S0);C=I.copy();m=np.asarray(mask([(1170,962),(1490,782),(1468,762),(1171,934)],.1))>10;clone(toM(m&(xx<1489),3,1.2),0,48)
m=np.asarray(mask([(1042,858),(1172,936),(1176,962),(1168,964),(1042,890)],.1))>10
tip=np.asarray(mask([(1056,925),(1070,912),(1079,900),(1084,898),(1091,901),(1098,914),(1114,925),(1114,952),(1056,952)],.1))>40
b=binary_dilation(m,iterations=3)&(xx>=1041)&~tip;
q=lambda b:Image.fromarray((b*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))
clone(q(b&(xx>=1072)),0,-52);clone(q(b&(xx<1074)),110,-30)
# النافورة الصغيرة: ننسخ أختها اللي يسار (كانت راكبة على الشارع القديم)
clone(mask([(1052,890),(1118,890),(1122,930),(1116,958),(1050,956)],2),75,-65)
clone(mask([(1085,897),(1092,898),(1099,913),(1114,923),(1114,944),(1092,954),(1062,948),(1050,936),(1052,927),(1064,917),(1074,913),(1080,899)],1),932-1086,866-924,S0)
# حافة الشارع الكبير مكان الفتحة القديمة
clone(mask([(1460,753),(1494,772),(1494,784),(1488,785),(1460,769)],1),-36,-20,S0)
# الشارع الجديد: نفس شارع اليسار بالضبط (نفس المستوى) وعلى خط شارع الجيش
clone(mask([(1040,811),(1227,921.5),(1458,789),(1458,814.5),(1226,946.5),(1040,837)],.6),-486,0,S0)
J=I.copy();P=C
clone(mask([(1452,792),(1484,773),(1492,771),(1508,781),(1507,787),(1452,819)],.6),-16,-9,P)
I.save('ard_final.png')
I.crop((860,640,1660,1000)).resize((1600,720)).save('/tmp/a.png');I.crop((1380,280,1880,780)).resize((1000,1000)).save('/tmp/b.png')
