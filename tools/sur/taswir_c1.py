import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  c=b.new_context(viewport={'width':402,'height':860},device_scale_factor=1.5,has_touch=True)
  c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script("localStorage.setItem('sahra_civ','ar')")
  g=c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:300]))
  U='http://127.0.0.1:8123/arsh-almolook/dev/?night=0'
  g.goto(U);g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  g.wait_for_timeout(4000);print(er);g.screenshot(path='/tmp/c_0.png')
  print('new',g.evaluate("JSON.stringify(__ct.S().blds.map(b=>[b.t,b.i,b.j,b.lv]))"))
  g.screenshot(path='/tmp/c_tut.png')
  g.evaluate("document.querySelectorAll('.wz,.tut').forEach(e=>e.remove());__ct.S().tut='done';document.querySelectorAll('#tdlg,#tblock,#tarr').forEach(e=>e.remove())")
  g.wait_for_timeout(800);g.screenshot(path='/tmp/c_new.png')
  # بناء من علامة
  n0=g.evaluate("__ct.S().blds.length")
  def tap(sel):
    r=g.evaluate("s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",sel);print(sel,r);g.mouse.click(*r);g.wait_for_timeout(900)
  tap('.slt[data-sl="tav"] polygon');g.screenshot(path='/tmp/c_pick.png')
  g.evaluate("document.querySelector('#pyes').click()");g.wait_for_timeout(3500)
  print('built',n0,g.evaluate("JSON.stringify(__ct.S().blds.filter(b=>b.t===\'tav\'))"));g.screenshot(path='/tmp/c_built.png')
  # حساب كامل قديم: أماكن عشوائية
  g.evaluate("""()=>{const S=__ct.S();let id=500;const R=()=>10+Math.floor(Math.random()*55),q={th:1,aca:1,trade:1,tav:1,statue:2,fount:4,farm:4,saw:4,qua:2,gold:2,sto:1,bar:1,arc:1,sta:1,sie:1,hos:1,d_lamp:4,d_tree:3,f_tile:8};
   S.blds=[];S.jobs=[];S.wall=17;for(const k in q)for(let x=0;x<q[k];x++)S.blds.push({id:id++,t:k,i:R(),j:R(),lv:/^[df]_/.test(k)?1:20+x});S.nid=900;localStorage.setItem('sahra_city',JSON.stringify(S));window._keep=JSON.stringify(S);localStorage.setItem('_k',window._keep)}""")
  c.add_init_script("if(localStorage.getItem('_k')){localStorage.setItem('sahra_city',localStorage.getItem('_k'))}")
  g.goto(U);g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  print('old',g.evaluate("JSON.stringify(__ct.S().blds.map(b=>[b.t,b.i,b.j,b.lv]))"),g.evaluate("__ct.S().wall"))
  g.evaluate("document.querySelectorAll('.wz,.tut,#tdlg,#tblock').forEach(e=>e.remove())");g.wait_for_timeout(500)
  g.screenshot(path='/tmp/c_full.png')
  g.mouse.move(200,430)
  for i in range(16):g.mouse.wheel(0,200);g.wait_for_timeout(50)
  g.wait_for_timeout(700);g.screenshot(path='/tmp/c_far.png')
  print(g.evaluate("""()=>{const o=[],S=__ct.S();const L=S.blds.filter(b=>!/^f_/.test(b.t));return document.querySelectorAll('#blds .bld').length+' '+L.length}"""))
  g.evaluate("__ct.selB(__ct.S().blds.find(b=>b.t==='th').id)");g.wait_for_timeout(400);g.screenshot(path='/tmp/c_th.png')
  g.evaluate("__ct.act('wall')");g.wait_for_timeout(300);g.evaluate("__ct.act('up')");g.wait_for_timeout(700);g.screenshot(path='/tmp/c_wall.png')
  print(er)
finally:sv.terminate()
