import json,sys,numpy as np
from PIL import Image
n=int(sys.argv[1]); src=sys.argv[2]; S=2048/357
g=Image.open(src).convert('RGB'); inp=Image.open(f'input/madkhal_{n:02d}.jpg').convert('RGB'); d=Image.open(f'input/dalil_{n:02d}.jpg').convert('RGB')
print('size',g.size,'expected',inp.size)
g2=g.resize(inp.size,Image.LANCZOS); A=np.asarray(g2).astype(int); I=np.asarray(inp).astype(int)
mask=(I.min(2)<250)
print('done-area diff',abs(A-I)[mask].mean() if mask.any() else None, 'vs guide',abs(A-np.asarray(d.resize(inp.size)).astype(int)).mean())
w=1024; h=round(w*inp.size[1]/inp.size[0])
s=Image.new('RGB',(3*w,h)); s.paste(inp.resize((w,h)),(0,0)); s.paste(d.resize((w,h)),(w,0)); s.paste(g2.resize((w,h)),(2*w,0)); s.save('/tmp/chk.jpg',quality=82)
