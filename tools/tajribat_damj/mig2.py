import sys;sys.argv=['x'];exec(open('/tmp/mig.py').read().split("if __name__")[0])
MUT="""(m)=>{const S=JSON.parse(localStorage.getItem('sahra_city'));const now=Date.now();
 if(m){const L=m===2?25:12;S.tut='done';S.wall=L;for(const b of S.blds)b.lv=L;let id=50;const add=(t,i,j,x={})=>S.blds.push({id:++id,t,i,j,lv:L,...x});
  add('arc',10,10);add('sta',20,10);add('sie',30,10);add('aca',40,10);add('tav',50,10);add('trade',60,10);add('qua',10,50);add('gold',10,60);add('sto',10,70);add('farm',20,70);add('farm',30,70);add('saw',40,70);add('gold',50,70);add('fount',60,60);add('fount',64,60);add('fount',68,60);add('statue',70,40);add('statue',70,50);for(let k=0;k<12;k++)add('d_tree',4+k,4);for(let k=0;k<20;k++)add('road',4+k,8);
  S.nid=id+1;S.res={food:3e6,wood:3e6,stone:2e6,gold:9e5};S.gems=12345;S.troops={inf:30000,arc:20000,cav:9000,sie:2000};S.away={inf:500};S.tiers={inf:[0,30000,0,0,0],arc:[0,20000,0,0,0],cav:[9000,0,0,0,0],sie:[2000,0,0,0,0]};
  S.heroes=['fr','joan','roland','khawla','othman'];S.hlv={fr:12,joan:4};S.team=['fr','joan'];S.items=Object.assign({key_s:7,key_g:3,book:20},S.items);S.st=Object.assign({kp:900,win:4},S.st);S.dark=null;
  S.jobs=[{key:'b:wall',kind:'build',bid:'wall',end:now+3600e3,dur:4000},{key:'t:2',kind:'train',bid:2,u:'inf',n:100,ti:1,end:now+600e3,dur:700},{key:'b:3',kind:'build',bid:3,end:now+900e3,dur:1000}];
  localStorage.setItem('sahra_map',JSON.stringify({w2:1,w3:1,w4:1,w5:1,w6:1,w7:1,home:m===2?[-215,345]:[655,455],name:S.name,exp:[[0,0,50,50]],kills:20}))}
 const o=localStorage.setItem.bind(localStorage);const t=JSON.stringify(S);o('sahra_city',t);sessionStorage.setItem('keep',t);return t.length}"""
try:
 with sync_playwright() as p:
  for civ,m in (('mn',1),('ar',2)):
    b,c,g,st,er,s=mk(p,civ,None)
    g.evaluate(MUT,m) ;keep=g.evaluate("sessionStorage.getItem('keep')")
    st['old']=False
    c.add_init_script("if(!sessionStorage.getItem('done1')&&sessionStorage.getItem('keep')){localStorage.setItem('sahra_city',sessionStorage.getItem('keep'));sessionStorage.setItem('done1','1')}")
    g.goto('http://127.0.0.1:8133/arsh-almolook/?v=2');g.wait_for_timeout(33000);
    try:g.click('#fskip',timeout=20000)
    except Exception as e:print('skip؟',str(e)[:80])
    g.wait_for_timeout(9000);g.screenshot(path=f'/tmp/mg{m}a.png')
    n=json.loads(g.evaluate("localStorage.getItem('sahra_city')"));o=json.loads(keep)
    f=lambda s:({x['t']+str(x['lv']):0 for x in s['blds']},len(s['blds']),s['gems'],s['troops'],s.get('res'),s['heroes'],[ (j['key'],j['kind']) for j in s['jobs']],{k:v for k,v in s['items'].items()},s.get('tut'),s.get('kp') )
    print('قبل',f(o));print('بعد',f(n));print('أخطاء',er[:5])
    g.evaluate("document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());WMap.open()");g.wait_for_timeout(8000);g.screenshot(path=f'/tmp/mg{m}b.png');print('خريطة',g.evaluate("(localStorage.getItem('sahra_map')||'').slice(0,160)"),er[:5]);b.close()
finally:sv.terminate()
