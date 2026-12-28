import subprocess
R='file:///home/claude/arsh-almolook/'
NM=dict(th='قاعة المدينة',bar='الثكنات',arc='ميدان الرماة',sta='الإسطبل',sie='المجانيق',tav='الحانة',hos='المستشفى',farm='مزرعة',saw='منشرة',qua='محجر',gold='منجم ذهب',aca='الأكاديمية',sto='المستودع',trade='مركز التجارة',st='',fo='',nx='')
IM=dict(th='th_u3.webp',st='b_st_ar3.webp',fo='b_fount3.webp')
HX,HY=172,99.5   # نصف خلية
def ring(cx,cy,rows):
    o=[('th',cx,cy,690)]
    for n,a,b in rows:o.append((n,cx+(a-b)*HX,cy+(a+b)*HY,330 if n not in('fo','st') else 250))
    return o
def make(fn,num,title,W,H,items,zones,sf=1):
    sp=[];lb=[];svg='';cnt={}
    for n,x,y,w in items:
        if n=='nx':
            h=w*.578;svg+=f'<polygon points="{x},{y-h*.42} {x+w*.42},{y} {x},{y+h*.42} {x-w*.42},{y}" fill="#c9a86a" fill-opacity=".55" stroke="#fff" stroke-width="5" stroke-dasharray="20 13" stroke-linejoin="round"/>'
            lb.append(f'<div class=pl style="left:{x}px;top:{y}px">🔨</div>');continue
        b=y+w*.578/2
        svg+=f'<ellipse cx="{x+14}" cy="{y+16}" rx="{w*.5}" ry="{w*.25}" fill="url(#sh)"/>'
        sp.append((b,f'<img src="{R}{IM.get(n,f"b_{n}3.webp")}" style="width:{w}px;left:{x-w/2:.0f}px;bottom:{H-b:.0f}px">'))
        if NM[n]:lb.append(f'<div class="lb {"big" if n=="th" else ""}" style="left:{x}px;top:{b-(26 if n!="th" else 60):.0f}px">{NM[n]}</div>')
    for t,x,y,c in zones:lb.append(f'<div class=zn style="left:{x}px;top:{y}px;background:{c}">{t}</div>')
    sp.sort(key=lambda s:s[0])
    h=f'''<meta charset=utf8><style>@font-face{{font-family:C;src:url({R}tools/fonts/BalooBhaijaan2-wght.ttf);font-weight:100 900}}body{{margin:0;width:{W}px;height:{H+130}px;background:#1b2050;position:relative;overflow:hidden;font-family:C;direction:rtl}}
    .m{{position:absolute;left:0;top:130px;width:{W}px;height:{H}px;overflow:hidden;background:url({R}cg_map.webp) 0 0/760px}}.m img,.m svg{{position:absolute}}
    .lb{{position:absolute;transform:translate(-50%,-50%);color:#fff;font-size:36px;font-weight:800;white-space:nowrap;text-shadow:0 0 7px #000,0 0 7px #000,0 3px 4px #000,0 0 3px #000}}.lb.big{{font-size:54px}}
    .zn{{position:absolute;transform:translate(-50%,-50%);color:#fff;font-size:46px;font-weight:800;line-height:1.5;padding:0 34px;border-radius:40px;border:5px solid #fff;white-space:nowrap;box-shadow:0 6px 14px #0006}}
    .pl{{position:absolute;transform:translate(-50%,-50%);font-size:52px;width:92px;height:92px;line-height:90px;text-align:center;border-radius:50%;background:#fffd;border:4px solid #7a5a2c}}
    h1{{position:absolute;right:44px;top:0;line-height:130px;margin:0;color:#fff;font-size:64px;white-space:nowrap}}h1 span{{color:#ffd977;font-size:46px;margin-right:28px}}</style>
    <h1>المخطط {num}<span>{title}</span></h1><div class=m><svg width={W} height={H}><defs><radialGradient id=sh><stop offset=.5 stop-color="#1c2a08" stop-opacity=".5"/><stop offset=1 stop-color="#1c2a08" stop-opacity="0"/></radialGradient></defs>{svg}</svg>{''.join(s[1] for s in sp)}{''.join(lb)}</div>'''
    open('p3.html','w').write(h)
    subprocess.run(['google-chrome','--headless','--no-sandbox','--hide-scrollbars','--allow-file-access-from-files',f'--window-size={W},{H+130}',f'--screenshot={fn}','p3.html'],stderr=subprocess.DEVNULL)
RED,GR,BL,GO='#c8443f','#3f9a45','#3778c9','#b8862b'
g=2.12;k=1.06;e=.54
# حي الموارد حول القصر: كل ضلع نوع
RES=[('saw',-g,-e),('saw',-g,e),('saw',-g-k,-e),('saw',-g-k,e),('farm',-e,g),('farm',e,g),('farm',-e,g+k),('farm',e,g+k),
     ('gold',-e,-g),('gold',e,-g),('qua',g,-e),('qua',g,e),('sto',-g,-g),('fo',g,g)]
A2=430
def army(cx,cy,s=1):  # معسكرات حول ساحة تدريب
    return [('sta',cx-330*s,cy-60,A2),('bar',cx,cy-250,A2),('arc',cx+330*s,cy-60,A2),('sie',cx,cy+130,A2)]
if __name__=='__main__':
    W=2000
    it=ring(1060,860,RES)+[('trade',420,1610,A2),('aca',960,1690,A2),('tav',1560,1590,A2),('nx',480,2010,380),('hos',1640,2060,A2)]+army(1010,2350)+[('nx',360,2620,380),('nx',1640,2640,380)]
    make('mc1.png','١','القصر فوق والموارد حوله، والجيش تحت',W,2850,it,[('القصر والموارد',1060,95,GR),('العلوم والتجارة',1640,1290,BL),('الجيش والتدريب',480,1850,RED)])
    W=2900
    it=ring(1010,960,RES)+army(2330,1130)+[('hos',1900,1500,A2),('tav',2520,1610,A2),('aca',1960,420,A2),('trade',2480,560,A2),('nx',1240,1760,380),('nx',620,1700,380),('nx',1800,1890,380),('st',1560,1690,300)]
    make('mc2.png','٢','القصر والموارد يسار، والجيش يمين',W,2100,it,[('القصر والموارد',1010,130,GR),('العلوم والتجارة',2220,120,BL),('الجيش والتدريب',1900,830,RED)])
    W=2300
    r=lambda n,x,y,d:[(m,x+(a-b)*HX,y+(a+b)*HY,330) for m,(a,b) in zip(n,d)]
    sq=[(0,0),(1.06,0),(0,1.06),(1.06,1.06)]
    it=[('th',1150,1130,760),('fo',1150,1500,270),('st',760,1290,260),('st',1540,1290,260),('aca',620,960,A2),('trade',1680,960,A2)]+army(1150,440)\
     +[('hos',420,430,A2),('tav',1880,430,A2)]+r(['farm']*4,400,1620,sq)+r(['saw']*4,1150,1920,sq)+r(['gold','qua','gold','qua'],1900,1620,sq)+[('sto',690,2190,330),('nx',1600,2230,350),('nx',330,2230,350),('nx',1960,2230,350)]
    it=[(n,x,y+230,w) for n,x,y,w in it]
    make('mc3.png','٣','الجيش فوق، القصر بالوسط، والموارد تحت',W,2690,it,[('الجيش والتدريب',1150,80,RED),('العلوم والتجارة',1690,905,BL),('المزارع والمناجم',1150,1862,GR)])
