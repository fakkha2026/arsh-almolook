import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':402,'height':665},device_scale_factor=2,has_touch=True)
  c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script("localStorage.setItem('sahra_civ','ar');setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300)")
  g=c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:300]));g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(3000)
  g.evaluate("(()=>{const S=__ct.S();S.tut='done';document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());S.res={food:9e6,wood:9e6,stone:9e6,gold:9e6};S.gems=99999;S.items.sp_t60=9;S.blds.push({id:99,t:Object.keys({stable:1})[0],i:60,j:60,lv:5});})()")
  bid=g.evaluate("(()=>{const S=__ct.S();const b=S.blds.find(b=>['stb','stable','bar','brk','cav','inf','arc'].includes(b.t))||S.blds[0];return S.blds.map(b=>b.id+':'+b.t).join()})()");print(bid)
  import sys;T=sys.argv[1]
  g.evaluate("t=>{const S=__ct.S();S.blds=S.blds.filter(b=>b.id!=99);S.blds.push({id:99,t,i:60,j:60,lv:5});__ct.selB(99);__ct.act('train')}",T);g.wait_for_timeout(600)
  st=lambda k:(g.screenshot(path=f'/tmp/t{k}.png'),print(k,g.evaluate("(()=>{const q=x=>document.querySelector(x),v=x=>q(x)?getComputedStyle(q(x)).display:'-';return JSON.stringify({on:q('#cwin').className,own:(q('#tow')||{}).textContent,n:(q('#to')||{}).textContent,btns:v('#tbt'),run:v('#trun'),jobs:__ct.S().jobs.length})})()")))
  J=lambda x:(g.evaluate("x=>document.querySelector(x).click()",x),g.wait_for_timeout(700))
  g.evaluate("(()=>{const r=document.querySelector('#tr');r.value=50;r.oninput({target:r})})()");st(0)
  J('#tNow');st(1);J('#tNow');J('#tGo');g.evaluate("document.querySelector('#trun').scrollIntoView({block:'end'})");st(2)
  J('#tSp');st(3);J('#spG');st(4);J('#tGo');g.evaluate("__ct.S().jobs[0].end=Date.now()+1500");g.wait_for_timeout(3500);st(5);J('#tGo')
  g.evaluate("(()=>{document.querySelector('#cwin .on,#cwin').classList.remove('on');__ct.selB(99);__ct.act('tspeed')})()");g.wait_for_timeout(500);J('#spG');st(6);print(er)
finally:sv.terminate()
