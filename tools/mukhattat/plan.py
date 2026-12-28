import json,subprocess,os
from wall import render,P,N,TW,TH
R='/home/claude/arsh-almolook/'
S=.36;W=1960;H=1330;OY=150
NM=dict(th='قاعة المدينة',bar='الثكنات',arc='ميدان الرماة',sta='الإسطبل',sie='المجانيق',tav='الحانة',hos='المستشفى',farm='مزرعة',saw='منشرة',qua='محجر',gold='منجم ذهب',aca='الأكاديمية',sto='المستودع',trade='مركز التجارة',st='تمثال',fo='نافورة',nx='مبنى قادم')
IM=dict(th='b_th.webp',st='b_st_ar3.webp',fo='b_fount3.webp');Z={}
for k in('bar','arc','sta','sie','tav','hos'):Z[k]='a'
for k in('farm','saw','qua','gold','sto'):Z[k]='r'
for k in('aca','trade'):Z[k]='s'
Z.update(st='g',fo='g',nx='n',th='t')
C=dict(a='#d9534f',r='#5cb85c',s='#4a90e2',g='#e0b040',n='#8d93a8',t='#f4d58a')
A={}
A['١']=dict(t='القصر بالوسط، وكل قسم بحارة',th=(2,2),g={})
def put(D,cells,names):
    assert len(cells)==len(names),(len(cells),len(names))
    for c,n in zip(cells,names):assert c not in D['g'],c;D['g'][c]=n
D=A['١']
put(D,[(4,2),(5,2),(4,1),(5,1),(4,0),(5,0)],['bar','arc','sta','sie','hos','tav'])
put(D,[(0,2),(1,2),(0,3),(1,3),(0,4),(1,4),(0,5),(1,5),(2,4),(3,4),(2,5),(3,5)],['farm','farm','farm','farm','saw','saw','saw','saw','qua','qua','gold','gold'])
put(D,[(1,1),(2,1),(3,1),(1,0),(2,0),(3,0),(0,1),(0,0)],['st','aca','trade','fo','sto','nx','fo','nx'])
put(D,[(4,3),(4,4),(5,5),(5,3),(5,4),(4,5)],['fo','st','fo','nx','nx','nx'])
D=dict(t='القصر فوق وقدامه ساحة، الجيش يمين والموارد يسار',th=(0,0),g={});A['٢']=D
put(D,[(2,2),(3,3),(4,4),(5,5)],['fo','st','fo','st'])
put(D,[(2,1),(3,2),(4,3),(3,1),(4,2),(5,3),(2,0),(3,0),(4,1),(5,2),(4,0),(5,1),(5,0),(5,4)],['bar','arc','sta','sie','hos','tav','aca','trade','nx','nx','nx','nx','fo','nx'])
put(D,[(j,i) for i,j in [(2,1),(3,2),(4,3),(3,1),(4,2),(5,3),(2,0),(3,0),(4,1),(5,2),(4,0),(5,1),(5,0),(5,4)]],['farm','farm','farm','saw','saw','qua','farm','saw','saw','qua','gold','gold','fo','sto'])
D=dict(t='القصر بالوسط، حوله الجيش، والموارد على السور',th=(2,2),g={});A['٣']=D
put(D,[(4,1),(4,2),(4,3),(4,4),(3,4),(2,4),(1,4),(1,3),(1,2),(1,1),(2,1),(3,1)],['bar','arc','sta','st','sie','hos','tav','sto','aca','st','trade','fo'])
o=[(i,0) for i in range(6)]+[(5,j) for j in range(1,6)]+[(i,5) for i in range(4,-1,-1)]+[(0,j) for j in range(4,0,-1)]
put(D,o,['fo','nx','nx','qua','qua','nx','saw','saw','saw','saw','fo','farm','farm','farm','farm','nx','gold','gold','nx','nx'])
QQ=dict(all=0)
for key,D in A.items():
    b=render(S,W,H,bg=None,oy=OY,part='b',col=((222,196,158),(190,160,120),(154,126,92)));f=render(S,W,H,bg=None,oy=OY,part='f',col=((222,196,158),(190,160,120),(154,126,92)));b.save('wb.png');f.save('wf.png')
    X=lambda i,j,z=0:(P(i,j,z)[0]*S+W/2,P(i,j,z)[1]*S+OY)
    pol=lambda a,b,n,m=0:' '.join('%.1f,%.1f'%X(*q) for q in((a+m,b+m),(a+n-m,b+m),(a+n-m,b+n-m),(a+m,b+n-m)))
    cells=[('th',)+(3+13*D['th'][0],3+13*D['th'][1],26)]+[(n,3+13*i,3+13*j,13) for (i,j),n in D['g'].items()]
    from collections import Counter
    svg=f'<polygon points="{pol(3,3,78)}" fill="#c9b48c"/>';im=[];lb=[]
    for n,i,j,s in sorted(cells,key=lambda c:c[1]+c[2]+c[3]):
        c=C[Z[n]];svg+=f'<polygon points="{pol(i,j,s,.9)}" fill="{c}" fill-opacity=".55" stroke="{c}" stroke-width="3"/><polygon points="{pol(i,j,s,1.7)}" fill="#7f9c55"/>'
        x,y=X(i+s-1.2,j+s-1.2);cx=X(i+s/2,j+s/2);w=(s-2.6)*TW*S
        if n=='nx':lb.append(f'<div class="pl" style="left:{cx[0]}px;top:{cx[1]}px">🔨</div>')
        else:
            u=IM.get(n,f'b_{n}3.webp')
            if n in('fo','st'):w*=.78 if n=='st' else .8;y=cx[1]+(s*TH*S)*.36
            im.append(f'<img src="file://{R}{u}" style="width:{w:.0f}px;left:{cx[0]-w/2:.0f}px;bottom:{H-y:.0f}px">')
        if n!='nx':lb.append(f'<div class="lb" style="left:{cx[0]}px;top:{y-6 if n not in("fo","st") else y-2:.0f}px;border-color:{c};{"font-size:24px" if n=="th" else ""}">{NM[n]}</div>')
    h=f'''<meta charset=utf8><style>@font-face{{font-family:C;src:url(file://FONT)}}body{{margin:0;width:{W}px;height:{H}px;background:#5f7f3e;position:relative;overflow:hidden;font-family:C,Cairo,'Noto Sans Arabic',sans-serif;direction:rtl}}
    img,svg{{position:absolute}}.lb{{position:absolute;transform:translate(-50%,-50%);background:#1b2050ee;color:#fff;font-size:17px;font-weight:800;padding:2px 10px;border-radius:9px;border:2px solid;white-space:nowrap}}
    .pl{{position:absolute;transform:translate(-50%,-50%);font-size:34px;width:62px;height:62px;line-height:60px;text-align:center;border-radius:50%;background:#fff3;border:3px dashed #fff}}
    h1{{position:absolute;right:30px;top:14px;margin:0;color:#fff;font-size:44px;text-shadow:0 3px 6px #000}}h2{{position:absolute;right:30px;top:78px;margin:0;color:#ffe9a8;font-size:26px;max-width:560px;line-height:1.5;text-shadow:0 2px 4px #000}}
    .lg{{position:absolute;left:26px;top:20px;background:#1b2050dd;border-radius:16px;padding:12px 18px;color:#fff;font-size:21px;font-weight:800;line-height:1.75}}.lg i{{display:inline-block;width:20px;height:20px;border-radius:5px;margin-left:9px;vertical-align:-3px}}</style>
    <svg width={W} height={H}>{svg}</svg><img src="file://{os.getcwd()}/wb.png" style="left:0;top:0">{''.join(im)}<img src="file://{os.getcwd()}/wf.png" style="left:0;top:0">{''.join(lb)}
    <h1>المخطط {key}</h1><h2>{D['t']}</h2><div class=lg>{''.join(f'<div><i style="background:{C[a]}"></i>{b}</div>' for a,b in(('a','الجيش والتدريب'),('r','الموارد'),('s','العلوم والتجارة'),('g','الزينة'),('n','مكان فاضي لمبنى قادم')))}</div>'''
    ft=[x for x in subprocess.run("find /home/claude/arsh-almolook /usr/share/fonts -iname '*cairo*' -o -iname '*baloo*'",shell=True,capture_output=True,text=True).stdout.split('\n') if x.endswith(('ttf','woff2','otf'))]
    print(key,Counter(D['g'].values()),ft[:1]);open('p.html','w').write(h.replace('FONT',ft[0] if ft else ''))
    n={'١':1,'٢':2,'٣':3}[key]
    subprocess.run(['google-chrome','--headless','--no-sandbox','--hide-scrollbars','--allow-file-access-from-files',f'--window-size={W},{H}',f'--screenshot=mk{n}.png','p.html'],stderr=subprocess.DEVNULL)
