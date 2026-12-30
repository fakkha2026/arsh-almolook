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

  g.evaluate("""(()=>{const S=__ct.S(),me=WMap.__t.WD().me,n=Date.now(),x=Math.round(me.x)+14,y=Math.round(me.y)+4;S.ally={n:'تجربة',nm:'تجربة',tag:'TST',tg:'TST',lead:1,mem:[],terr:{ar:0,flags:[],fort:{x:x-4,y:y-12,st:'done'},traps:[{x,y,st:'done',ev:{s:n,e:n+18e5,d:{me:5},n:{}},cd:n+1e8}]}};window.TR=[x,y];window.keep=setInterval(()=>{S.ally.terr.traps[0].ev.e=Date.now()+18e5},500)})()""")
  g.evaluate("__sc(TR[0],TR[1],36)");g.wait_for_timeout(4000)
  print(g.evaluate("JSON.stringify([!!__ct.S().ally,__ct.S().ally&&__ct.S().ally.terr])"))
  g.screenshot(path='/tmp/n_0.png');g.wait_for_timeout(4500);g.screenshot(path='/tmp/n_1.png')
  g.evaluate("__ct.S().ally.terr.traps[0].ev.d.me=9999");g.wait_for_timeout(1500);g.screenshot(path='/tmp/n_2.png');g.wait_for_timeout(1100);g.screenshot(path='/tmp/n_3.png')
  print(er)
finally:sv.terminate()
