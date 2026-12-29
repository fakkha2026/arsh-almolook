# يجهز المرحلتين ١ و٢ لجيمني: تكبير + خلفية وردية ١٥٣٦
src=open('../ard_almadina/takbeer.py').read();exec(src[:src.index("im=Image.open('ard_final.png')")])
from scipy.ndimage import distance_transform_edt as EDT,gaussian_filter as G
def up(rgb):
    a=torch.from_numpy(rgb).permute(2,0,1).float()[None]/255
    a=nn.functional.pad(a,(8,8,8,8),mode='replicate')
    with torch.no_grad():o=m(a).clamp(0,1)[0].permute(1,2,0).numpy()*255
    return o[32:-32,32:-32]
for f,n in (('th_u1c','الأولى'),('th_u2','الثانية')):
    p=np.asarray(Image.open(f'../../{f}.webp').convert('RGBA'));A=p[...,3].astype(float)
    ix=EDT(A<250,return_distances=False,return_indices=True);rgb=p[...,:3][ix[0],ix[1]]
    c=Image.fromarray(up(rgb).astype('uint8'))
    al=np.asarray(Image.fromarray(A.astype('uint8')).resize(c.size,Image.BICUBIC)).astype(float)/255
    if f=='th_u1c':al=np.clip((G(al,3)-.5)*4+.5,0,1)
    im=Image.fromarray(np.dstack([np.asarray(c),al*255]).astype('uint8'));k=1240/im.width;im=im.resize((1240,round(im.height*k)),Image.LANCZOS)
    o=Image.new('RGB',(1536,1536),(255,0,255));o.paste(im,(148,1536-im.height-160),im);o.save(f'/home/claude/قلعة المرحلة {n}.png');print(im.size)
