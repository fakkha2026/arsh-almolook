# يذوّب قاعدة الحجر في العشب: يقص سماكة القاعدة ويخفي أطرافها بتدرج متعرج
from PIL import Image,ImageFilter
import numpy as np
from scipy.ndimage import gaussian_filter as G, zoom
R='/home/claude/arsh-almolook/'
def noise(H,W,s,seed):
    r=np.random.default_rng(seed);n=sum(G(r.standard_normal((H,W)),k)*k for k in(s,s/2.2,s/5));return n/n.std()
def soft(name,d0=26,d1=74):
    im=Image.open(R+name).convert('RGBA');a=np.asarray(im).astype(float);H,W=a.shape[:2];al=a[...,3]
    b=np.where((al>140).any(1))[0].max();yy,xx=np.mgrid[:H,:W].astype(float)
    m=.578;k=.32*W  # ميل الحافة وارتفاع الزاوية فوق أسفل نقطة
    cx=W/2;edge=b-k/(W/2)*np.abs(xx-cx)      # الحافة السفلى للقاعدة (قدام)
    dist=(edge-yy)*.86                        # بعد كل بكسل عن الحافة القدامية
    side=np.minimum(xx,W-1-xx)*.62            # زوايا اليمين واليسار
    back=(yy-(b-k*2+k/(W/2)*np.abs(xx-cx)))   # الحافة الخلفية
    n=noise(H,W,14,3)*7
    r,g,bl=a[...,0],a[...,1],a[...,2];mx=a[...,:3].max(2);mn=a[...,:3].min(2)
    f=np.clip((dist+n-d0)/(d1-d0),0,1);f=f*f*(3-2*f)
    sf=np.clip((side+n-8)/44,0,1);f=np.minimum(f,np.where(yy>b-k-.06*W,sf,1))
    o=a.copy();o[...,3]=al*f
    return Image.fromarray(o.clip(0,255).astype('uint8')),im
if __name__=='__main__':
    g=Image.open(R+'ct_grass.webp').convert('RGB').resize((900,900));W=1800;o=Image.new('RGB',(W,1500))
    for x in range(0,W,900):
        for y in range(0,1500,900):o.paste(g,(x,y))
    for i,n in enumerate(('b_bar3','b_sta3','b_hos3')):
        s,im=soft(n+'.webp');w=560;h=int(im.height*w/im.width)
        for j,p in enumerate((im,s)):
            p=p.resize((w,h),Image.LANCZOS);o.paste(p,(30+i*590,700+j*740-h),p)
    from PIL import ImageDraw,ImageFont
    d=ImageDraw.Draw(o);f=ImageFont.truetype(R+'tools/fonts/BalooBhaijaan2-wght.ttf',70);f.set_variation_by_axes([800])
    for t,y in (('قبل',40),('بعد',790)):d.text((W-60,y),t,font=f,fill='white',anchor='ra',stroke_width=6,stroke_fill='#23350c',direction='rtl')
    o.save('/home/claude/تجربة تذويب القاعدة.png')
