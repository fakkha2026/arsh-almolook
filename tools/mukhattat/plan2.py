import subprocess,random,math,sys
R='file:///home/claude/arsh-almolook/'
NM=dict(th='قاعة المدينة',bar='الثكنات',arc='الرماة',sta='الإسطبل',sie='المجانيق',tav='الحانة',hos='المستشفى',farm='مزرعة',saw='منشرة',qua='محجر',gold='منجم ذهب',aca='الأكاديمية',sto='المستودع',trade='التجارة',st='',fo='',nx='',tr='')
C=dict(a='#d9534f',r='#4fae4f',s='#4a90e2',g='#e0b040',n='#8d93a8',t='#f4d58a')
Z={**{k:'a' for k in('bar','arc','sta','sie','tav','hos')},**{k:'r' for k in('farm','saw','qua','gold','sto')},'aca':'s','trade':'s','st':'g','fo':'g','nx':'n','th':'t'}
IM=dict(th='th_u3.webp',st='b_st_ar3.webp',fo='b_fount3.webp')
def dia(x,y,w,m=1):h=w*.578;return f'{x},{y-h/2*m} {x+w/2*m},{y} {x},{y+h/2*m} {x-w/2*m},{y}'
def make(fn,num,title,W,H,items,under='',over_road='',bw=335,lat=None,seed=3,avoid=lambda x,y:False,dens=900,pads=True):
    random.seed(seed);svg='';sp=[];lb=[]
    if lat:
        for n,x,y,w in items:
            svg+=f'<polygon points="{dia(x,y,lat*(2 if n=="th" else 1))}" fill="none" stroke="#a88b5c" stroke-width="40" stroke-linejoin="round"/>'
        for n,x,y,w in items:
            svg+=f'<polygon points="{dia(x,y,lat*(2 if n=="th" else 1))}" fill="none" stroke="url(#sd)" stroke-width="32" stroke-linejoin="round"/>'
    for n,x,y,w in items:
        c=C[Z[n]]
        if pads:svg+=f'<polygon points="{dia(x,y,w,1.02)}" fill="{c}" fill-opacity=".5" stroke="{c}" stroke-width="5" stroke-linejoin="round"/>'
        if n=='nx':
            svg+=f'<polygon points="{dia(x,y,w,.9)}" fill="#8aa65a" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-dasharray="12 9"/>';lb.append(f'<div class=pl style="left:{x}px;top:{y}px">🔨</div>');continue
        ww=w*(.86 if n in('st','fo') else .98);b=y+w*.578/2*(.9 if n in('st','fo') else 1.0)
        sp.append((b,f'<img src="{R}{IM.get(n,f"b_{n}3.webp")}" style="width:{ww:.0f}px;left:{x-ww/2:.0f}px;bottom:{H-b:.0f}px">'))
        if NM[n]:lb.append(f'<div class="lb {"big" if n=="th" else ""}" style="left:{x}px;top:{b-12:.0f}px;border-color:{c}">{NM[n]}</div>')
    T=[]
    def free(x,y):
        if avoid(x,y):return False
        for n,a,b,w in items:
            if (abs(x-a)/(w*.56)+abs(y-b)/(w*.34))<1.12:return False
        return True
    for _ in range(dens*9):
        x,y=random.uniform(-20,W+20),random.uniform(20,H+50)
        if not free(x,y) or not free(x,y-75) or not free(x,y-130) or any((x-a)**2+((y-b)*1.7)**2<46**2 for a,b in T):continue
        T.append((x,y));e=min(x,W-x,y,H-y)
        f,w=random.choice([('tr_pine',74),('tr_pine',84),('tr_bi1',62),('tr_bi3',80),('tr_bu1',50),('tr_bu2',58),('tr_rk2',56)] if e<150 else [('tr_bu1',46),('tr_fw2',52),('tr_fw3',52),('tr_bi1',56),('tr_bu2',50)])
        sp.append((y,f'<img src="{R}{f}.webp" style="width:{w}px;left:{x-w/2:.0f}px;bottom:{H-y:.0f}px">'))
        if len(T)>dens:break
    sp.sort(key=lambda s:s[0])
    h=f'''<meta charset=utf8><style>@font-face{{font-family:C;src:url({R}tools/fonts/BalooBhaijaan2-wght.ttf);font-weight:100 900}}body{{margin:0;width:{W}px;height:{H+110}px;background:#232a5e;position:relative;overflow:hidden;font-family:C;direction:rtl}}
    .m{{position:absolute;left:0;top:110px;width:{W}px;height:{H}px;overflow:hidden;background:url({R}cg_map.webp) 0 0/420px}}.m img,.m svg{{position:absolute}}
    .lb{{position:absolute;transform:translate(-50%,-50%);background:#1b2050ee;color:#fff;font-size:25px;font-weight:800;line-height:1.35;padding:1px 13px;border-radius:12px;border:3px solid;white-space:nowrap}}.lb.big{{font-size:36px}}
    .pl{{position:absolute;transform:translate(-50%,-50%);font-size:40px;width:74px;height:74px;line-height:72px;text-align:center;border-radius:50%;background:#fff5;border:3px solid #fff}}
    h1{{position:absolute;right:34px;top:0;line-height:110px;margin:0;color:#fff;font-size:50px;white-space:nowrap}}h1 span{{color:#ffd977;font-size:36px;margin-right:22px}}</style>
    <h1>المخطط {num}<span>{title}</span></h1><div class=m><svg width={W} height={H}><defs><pattern id=sd width=200 height=200 patternUnits=userSpaceOnUse><rect width=200 height=200 fill="#d9c295"/><image href="{R}fl_sand.webp" width=200 height=200 opacity=.55 /></pattern>
    <pattern id=tl width=150 height=150 patternUnits=userSpaceOnUse patternTransform="matrix(.866 .5 -.866 .5 0 0)"><image href="{R}fl_tile.webp" width=150 height=150 /></pattern><linearGradient id=wt x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color="#4db7dc"/><stop offset=1 stop-color="#2f8fc4"/></linearGradient></defs>{under}{svg}{over_road}</svg>{''.join(s[1] for s in sp)}{''.join(lb)}</div>'''
    open('p2.html','w').write(h)
    subprocess.run(['google-chrome','--headless','--no-sandbox','--hide-scrollbars','--allow-file-access-from-files',f'--window-size={W},{H+110}',f'--screenshot={fn}','p2.html'],stderr=subprocess.DEVNULL)
U,V=190,110;LT=380
def cells(W,Y0,d):return [(n,W/2+u*U,Y0+v*V,LT*.86) for (u,v),n in d.items()]
which=sys.argv[1:] or ['1','2','3']
if '1' in which:
    W=1500;d={(2,2):'aca',(3,3):'trade',(2,4):'bar',(1,5):'arc',(3,5):'sta',(2,6):'sie',(1,7):'hos',(3,7):'tav',(2,8):'nx',(3,9):'nx',(1,9):'nx',
    (-2,2):'farm',(-3,3):'farm',(-2,4):'farm',(-1,5):'farm',(-3,5):'saw',(-2,6):'saw',(-1,7):'saw',(-3,7):'saw',(-2,8):'qua',(-3,9):'qua',(-1,9):'sto',(0,6):'fo',(0,8):'st',(0,10):'fo',(-2,10):'gold',(-1,11):'gold',(2,10):'nx',(1,11):'nx'}
    make('mb1.png','١','القصر فوق، الجيش يمين والموارد يسار',W,1600,[('th',W/2,190+3*V,LT*1.9)]+cells(W,190,d),lat=LT)
if '2' in which:
    W=1500;d={(0,2):'fo',(1,1):'nx',(2,2):'aca',(3,1):'nx',(1,3):'trade',(0,4):'st',(2,4):'bar',(3,3):'arc',(1,5):'sta',(-1,5):'sie',(-3,5):'nx',(0,6):'hos',(-2,6):'tav',(-1,7):'nx',
    (3,7):'farm',(2,8):'farm',(1,9):'farm',(0,10):'farm',(3,9):'saw',(2,10):'saw',(1,11):'saw',(0,12):'saw',(-1,11):'sto',(3,11):'qua',(2,12):'qua',(1,13):'gold',(-1,13):'gold',(-2,12):'nx',(3,13):'nx'}
    Y0=170;f=lambda u,v:(W/2+u*U,Y0+v*V)
    a=f(5.5,2.5);b=f(-6.5,14.5);riv=f'M{a[0]},{a[1]} L{b[0]},{b[1]}'
    bank=f'<path d="{riv}" stroke="#b79a68" stroke-width="172" fill="none"/><path d="{riv}" stroke="url(#wt)" stroke-width="142" fill="none"/>'+''.join(f'<path d="M{a[0]+(b[0]-a[0])*t+o*.5:.0f},{a[1]+(b[1]-a[1])*t+o*.87:.0f} q13,-9 26,0 t26,0" stroke="#d8f4ff" stroke-opacity=".6" stroke-width="4" fill="none"/>' for t,o in [((i+.5)/46,((i*37)%5-2)*24) for i in range(46)])
    def br(u,v):
        x,y=f(u,v);return f'<path d="M{x-105},{y-61} L{x+105},{y+61}" stroke="#7d5b35" stroke-width="74"/><path d="M{x-105},{y-61} L{x+105},{y+61}" stroke="#c89a5f" stroke-width="60"/>'+''.join(f'<path d="M{x-105+t*21+17},{y-61+t*12.2-26} l-34,52" stroke="#8c673c" stroke-width="3"/>' for t in range(11))
    un=lambda x,y:abs((x-a[0])*(b[1]-a[1])-(y-a[1])*(b[0]-a[0]))/math.hypot(b[0]-a[0],b[1]-a[1])<100
    make('mb2.png','٢','نهر يفصل الجيش والقصر عن الموارد',W,1800,[('th',*f(-2,3),LT*1.9)]+cells(W,Y0,d),lat=LT,over_road=bank+br(2,6)+br(-1,9),avoid=un,seed=5)
if '3' in which:
    W=1800;H=1960;cx,cy=900,960;it=[('th',cx,cy,620)]
    r1=['fo','trade','arc','sta','st','sie','bar','aca'] 
    for k,n in enumerate(['aca','trade','arc','bar','st','sta','sie','hos']):
        t=math.radians(-90+k*45+0);it.append((n,cx+455*math.cos(t)*1.0,cy+375*math.sin(t),300 if n!='st' else 270))
    r2=['fo','tav','qua','qua','gold','gold','nx','fo','nx','saw','saw','saw','saw','farm','farm','farm','farm','sto']
    r2=['nx','tav','nx','qua','qua','gold','gold','fo','saw','saw','saw','saw','farm','farm','farm','farm','sto']
    for k,n in enumerate(r2):
        t=2*math.pi*(k/len(r2))-math.pi/2;it.append((n,cx+735*math.cos(t),cy+(770 if math.sin(t)<0 else 780)*math.sin(t),272))
    e=lambda a,b,w,s:f'<ellipse cx="{cx}" cy="{cy}" rx="{a}" ry="{b}" fill="none" stroke="{s}" stroke-width="{w}"/>'
    un=f'<ellipse cx="{cx}" cy="{cy}" rx="640" ry="590" fill="#a88b5c"/><ellipse cx="{cx}" cy="{cy}" rx="632" ry="582" fill="url(#sd)"/><ellipse cx="{cx}" cy="{cy}" rx="575" ry="525" fill="#86a457"/><ellipse cx="{cx}" cy="{cy+20}" rx="372" ry="262" fill="#a88b5c"/><ellipse cx="{cx}" cy="{cy+20}" rx="362" ry="252" fill="url(#tl)"/>'
    make('mb3.png','٣','القصر بالوسط والمباني حلقات حوله',W,H,it,under=un,seed=8,dens=700,avoid=lambda x,y:((x-cx)/650)**2+((y-cy)/600)**2<1 and not ((x-cx)/560)**2+((y-cy)/510)**2<1 or ((x-cx)/385)**2+((y-cy-20)/275)**2<1)
