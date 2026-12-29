# ٣٠ ديسمبر: صور البداية لفيديوهات ماء خريطة الـ٣٦ (نهر مستقيم + الشلالات). قبله /tmp/mapfull.png = المربعات مجمعة ٩٢١٦
src=open('../../ard_almadina/takbeer.py').read();exec(src[:src.index("im=Image.open('ard_final.png')")])
import cv2
from scipy.ndimage import gaussian_filter1d as G1
def up(rgb):
    a=torch.from_numpy(rgb.copy()).permute(2,0,1).float()[None]/255;a=nn.functional.pad(a,(8,8,8,8),mode='replicate')
    with torch.no_grad():return (m(a).clamp(0,1)[0].permute(1,2,0).numpy()*255)[32:-32,32:-32].astype('uint8')
M=np.asarray(Image.open('/tmp/mapfull.png').convert('RGB'))
def save(a,n):
    b=Image.fromarray(up(a)).resize((1920,1080),Image.LANCZOS);c=Image.fromarray(a).resize((1920,1080),Image.BICUBIC);Image.blend(c,b,.75).save(f'/home/claude/{n}.png')
# النهر: نفرد نهر المربع ٣٥
y0,y1,x0,x1=8480,9216,6150,6900;c=M[y0:y1,x0:x1];h,s,v=cv2.split(cv2.cvtColor(c,cv2.COLOR_RGB2HSV));w=((h>=86)&(h<=114)&(s>80)).astype(np.uint8);w=cv2.morphologyEx(cv2.morphologyEx(w,cv2.MORPH_OPEN,np.ones((7,7))),cv2.MORPH_CLOSE,np.ones((15,15)))
k,l,st,_=cv2.connectedComponentsWithStats(w);w=l==1+np.argmax(st[1:,4])
L=np.array([np.flatnonzero(r)[0] for r in w]);R=np.array([np.flatnonzero(r)[-1] for r in w]);C=G1((L+R)/2.,25);Y=np.arange(len(C),dtype=float)
dx=np.gradient(C);n=np.hypot(dx,1);tx,ty=dx/n,1/n;W=G1((R-L)*ty,30);S=np.cumsum(n);print('عرض',W.min(),W.max(),'طول',S[-1])
H0=330;N=int(H0*16/9);s=np.linspace(S[-1]-N-90,S[-1]-90,N);i=np.interp(s,S,Y)
f=lambda a:np.interp(i,Y,a);u=(np.arange(H0)/H0-.5)*1.5
mx=f(C)[None]+f(ty)[None]*(-u[:,None])*f(W)[None]*-1;my=i[None]-f(tx)[None]*u[:,None]*f(W)[None]
strip=cv2.remap(c,mx.astype('float32'),my.astype('float32'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT);save(strip,'ماء 1 النهر')
def crop(cx,cy,ww):
    hh=round(ww*9/16);X,Yy=int(cx-ww/2),int(cy-hh/2);return M[Yy:Yy+hh,X:X+ww],(X,Yy,X+ww,Yy+hh)
for (cx,cy,ww,nm) in ((5955,1890,700,'ماء 2 الشلال الكبير'),(3060,7700,480,'ماء 3 الشلال اليسار'),(6105,7690,480,'ماء 4 الشلال اليمين')):
    a,b=crop(cx,cy,ww);print(nm,b);save(a,nm)
o=Image.new('RGB',(1920,1080))
for i,nm in enumerate(('ماء 1 النهر','ماء 2 الشلال الكبير','ماء 3 الشلال اليسار','ماء 4 الشلال اليمين')):o.paste(Image.open(f'/home/claude/{nm}.png').resize((960,540)),(i%2*960,i//2*540))
o.save('/tmp/a.png')
