import subprocess,time,sys
from playwright.sync_api import sync_playwright
NI=sys.argv[1] if len(sys.argv)>1 else '0'
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
def rt(r):
  u=r.request.url
  if '/dev/map.js' in u:
    s=open('/home/claude/arsh-almolook/dev/map.js').read().replace("window.WMap={","window.__sc=(x,y,s)=>{cam.x=x;cam.y=y;cam.s=s;clampCam();need=true};window.__nw=NW;window.__scs=scSend;window.__scl=()=>SCL;window.__sp=scoutPos;window.__dc=()=>window.__dn||0;window.WMap={",1).replace("{draw();LDR=t}","{window.__dn=(window.__dn||0)+1;draw();LDR=t}")
    return r.fulfill(body=s,content_type='text/javascript')
  return r.continue_() if '127.0.0.1' in u or u.startswith(('data:','blob:')) else r.abort()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  c=b.new_context(viewport={'width':402,'height':860},device_scale_factor=2,has_touch=True);c.route('**/*',rt)
  c.add_init_script("localStorage.setItem('sahra_civ','ar');setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300)")
  g=c.new_page();g.on('response',lambda r:r.status==404 and 'wn' in r.url and print(r.url));g.on('pageerror',lambda e:er.append(str(e.stack)[:300]));g.on('console',lambda m:'nw' in m.text and print('C',m.text[:200]))
  g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night='+NI);g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(6000)
  g.evaluate("__ct.S().tut='done';document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());WMap.open()");g.wait_for_timeout(5000)

  print(g.evaluate("(()=>{const W=WMap.__t.WD();return Object.keys(W).map(k=>k+':'+(Array.isArray(W[k])?W[k].length:typeof W[k])).join()})()"))
  print(g.evaluate("""(()=>{const W=WMap.__t.WD(),me=W.me,all=Object.values(W).filter(Array.isArray).flat().filter(o=>o&&o.x!=null);const near=f=>all.filter(f).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));
   const ids=['qdub','qmalik','ghaima','okhtoboot','thalj','tenneen','shajara','serk'];const C=near(o=>o.civ&&o!==me);C.slice(0,60).forEach((o,i)=>{o.sk=ids[i%8];o.fsk=-1});window.V=[C[0],C[1],near(o=>['food','wood'].includes(o.t))[0],near(o=>['stone','gold'].includes(o.t))[0],near(o=>o.f)[0],me];return JSON.stringify(V.map(o=>o&&[o.k,o.x|0,o.y|0,o.t,o.sk]))})()"""))
  for i in range(6):
    g.evaluate("i=>{const o=V[i];o&&__sc(o.x,o.y,i==5?14:20)}",i);g.wait_for_timeout(2500);g.screenshot(path=f'/tmp/n_{i}.png')
  print(er)
finally:sv.terminate()
