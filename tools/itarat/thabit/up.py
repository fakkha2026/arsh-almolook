import torch,torch.nn as nn,torch.nn.functional as F,cv2,json,numpy as np
class D(nn.Module):
    def __init__(s,n=64,g=32):
        super().__init__()
        for i in range(5): setattr(s,f'conv{i+1}',nn.Conv2d(n+i*g,g if i<4 else n,3,1,1))
    def forward(s,x):
        c=[x]
        for i in range(4): c.append(F.leaky_relu(getattr(s,f'conv{i+1}')(torch.cat(c,1)),.2))
        return s.conv5(torch.cat(c,1))*.2+x
class RR(nn.Module):
    def __init__(s): super().__init__();s.rdb1,s.rdb2,s.rdb3=D(),D(),D()
    def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class N(nn.Module):
    def __init__(s):
        super().__init__();c=lambda a,b:nn.Conv2d(a,b,3,1,1)
        s.conv_first=c(3,64);s.body=nn.Sequential(*[RR() for _ in range(6)]);s.conv_body=c(64,64);s.conv_up1=c(64,64);s.conv_up2=c(64,64);s.conv_hr=c(64,64);s.conv_last=c(64,3)
    def forward(s,x):
        l=lambda v:F.leaky_relu(v,.2);f=s.conv_first(x);f=f+s.conv_body(s.body(f))
        f=l(s.conv_up1(F.interpolate(f,scale_factor=2)));f=l(s.conv_up2(F.interpolate(f,scale_factor=2)));return s.conv_last(l(s.conv_hr(f)))
n=N();n.load_state_dict(torch.load('m/esr.pth')['params_ema']);n.eval()
for k in json.load(open('r.json')):
    i=cv2.imread(f'c_{k}.png')
    with torch.no_grad(): o=n(torch.from_numpy(i[...,::-1].copy()).permute(2,0,1)[None].float()/255)[0].permute(1,2,0).numpy()
    o=(o*255).clip(0,255).astype(np.uint8)[...,::-1]
    if max(o.shape)>1500:o=cv2.resize(o,None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'u_{k}.png',o)
