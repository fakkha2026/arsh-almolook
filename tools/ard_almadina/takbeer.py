# تكبير الأرض (ريال إسرجان) ثم مزجها بعشب الخريطة -> ct_ard_*.webp
import torch,torch.nn as nn,numpy as np
from PIL import Image,ImageDraw,ImageFilter
class N(nn.Module):
    def __init__(s,nf=64,nc=32):
        super().__init__();b=[nn.Conv2d(3,nf,3,1,1),nn.PReLU(nf)]
        for _ in range(nc):b+=[nn.Conv2d(nf,nf,3,1,1),nn.PReLU(nf)]
        b.append(nn.Conv2d(nf,48,3,1,1));s.body=nn.ModuleList(b);s.up=nn.PixelShuffle(4)
    def forward(s,x):
        o=x
        for l in s.body:o=l(o)
        return s.up(o)+nn.functional.interpolate(x,scale_factor=4,mode='nearest')
m=N();m.load_state_dict(torch.load('/home/claude/vid/x4v3.pth',map_location='cpu',weights_only=True)['params']);m.eval();torch.set_num_threads(2)
im=Image.open('ard_final.png').convert('RGB');a=torch.from_numpy(np.asarray(im)).permute(2,0,1).float()[None]/255
H,W=a.shape[2:];K=2;out=Image.new('RGB',(W*K,H*K));P=12;T=368
with torch.no_grad():
    for y in range(0,H,T):
        for x in range(0,W,T):
            y0,x0=max(0,y-P),max(0,x-P);y1,x1=min(H,y+T+P),min(W,x+T+P)
            o=(m(a[:,:,y0:y1,x0:x1]).clamp(0,1)[0].permute(1,2,0).numpy()*255).astype('uint8')
            o=Image.fromarray(o).resize(((x1-x0)*K,(y1-y0)*K),Image.LANCZOS).crop(((x-x0)*K,(y-y0)*K,(min(W,x+T)-x0)*K,(min(H,y+T)-y0)*K));out.paste(o,(x*K,y*K))
b=np.asarray(out).astype(float)*.6+np.asarray(im.resize(out.size,Image.LANCZOS)).astype(float)*.4  # نخلي ملمس الأصل
Image.fromarray(b.clip(0,255).astype('uint8')).resize((5152,2898),Image.LANCZOS).save('/home/claude/v3/ard2x.png')
