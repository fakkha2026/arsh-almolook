import subprocess,re
from plan3 import R,NM,IM,RED,GR,BL
N=84;K=.5;W=3000;H=2000;CX=W/2;CY=1060
X=lambda i,j:CX+(i-j)*32*K
Y=lambda i,j:CY+(i+j-N)*18.5*K
L=[('aca',4,4,15),('trade',20,4,15),('tav',4,20,15),('st',21,21,9)]
L+=[('farm',4,36+10*k,9) for k in range(4)]+[('saw',14,36+10*k,9) for k in range(4)]+[(n,24,36+10*k,9) for k,n in enumerate(('qua','qua','gold','gold'))]+[('sto',34,66,9)]
L+=[('bar',36,5,12),('arc',49,5,12),('sta',62,5,12),('sie',42,19,12),('hos',55,19,12)]
L+=[('th',41,41,25),('fo',67,42,7),('fo',67,56,7),('fo',42,67,7),('fo',56,67,7),('st',67,67,7)]
s=open('/home/claude/arsh-almolook/dev/city.js').read()
import json
WS=json.loads(re.search(r'const WSQ=(\{.*?\});',s).group(1))['ar3']
def wl(p):
    a,b,w,h=WS[p];return f'<img src="{R}w_ar3_{p}.webp" style="left:{CX+a*K}px;top:{CY+b*K}px;width:{w*K}px;height:{h*K}px">'
sp=[];lb=[]
for n,i,j,k in L:
    x,b,w=X(i+k,j+k),Y(i+k,j+k),k*64*K
    sp.append((i+j+2*k,f'<img src="{R}{IM.get(n,f"b_{n}3.webp")}" style="width:{w}px;left:{x-w/2}px;bottom:{H-b}px">'))
    if NM[n]:lb.append(f'<div class="lb {"big" if n=="th" else ""}" style="left:{x}px;top:{b-(22 if n!="th" else 55)}px">{NM[n]}</div>')
sp.sort(key=lambda t:t[0])
h=f'''<meta charset=utf8><style>@font-face{{font-family:C;src:url({R}tools/fonts/BalooBhaijaan2-wght.ttf);font-weight:100 900}}body{{margin:0;width:{W}px;height:{H}px;overflow:hidden;font-family:C;direction:rtl;position:relative;background:url({R}cg_map.webp) 0 0/600px}}img{{position:absolute}}
.lb{{position:absolute;transform:translate(-50%,-50%);color:#fff;font-size:33px;font-weight:800;white-space:nowrap;text-shadow:0 0 7px #000,0 0 7px #000,0 3px 4px #000}}.lb.big{{font-size:50px}}</style>{wl('b')}{''.join(a[1] for a in sp)}{wl('f')}{''.join(lb)}'''
open('p5.html','w').write(h)
subprocess.run(['google-chrome','--headless','--no-sandbox','--hide-scrollbars','--allow-file-access-from-files',f'--window-size={W},{H}','--screenshot=me1.png','p5.html'],stderr=subprocess.DEVNULL)
