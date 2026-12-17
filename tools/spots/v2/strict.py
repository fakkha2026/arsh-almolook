# ١٧ ديسمبر: ولا قلعة تركب على شجر/حجر/ماء — نشيّك مساحة أكبر قلعة (عرض ±١٤، فوق ١٨، تحت ٦) على كل خانة
import numpy as np,math,sys
P=np.load('P.npy');Wt=np.load('W.npy');F=np.load('final.npy')
O=P>0.45
def clear(c,cy):
    x=c*10+5;y=cy*10+5  # عرض الخريطة من XMIN، ١ = ٢ وحدات
    if O[max(0,(y-18)//2):(y+6)//2+1,max(0,(x-14)//2):(x+14)//2+1].any():return False
    if Wt[max(0,(y-22)//2):(y+8)//2+1,max(0,(x-18)//2):(x+18)//2+1].any():return False
    return True
S=F.copy();rm=0
for cy,c in zip(*np.nonzero(F)):
    if not clear(c,cy):S[cy,c]=0;rm+=1
np.save('final.npy',S);print('removed',rm,'left',S.sum())
