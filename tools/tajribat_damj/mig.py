import subprocess,time,json,os
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8133','-d','/tmp/srv2'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
OLD=set(os.listdir('/tmp/old_root'));CT={'js':'text/javascript','css':'text/css','html':'text/html'}
def mk(p,civ,mut):
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':402,'height':860},has_touch=True)
  st={'old':True}
  def rt(r):
    u=r.request.url.split('?')[0]
    if '127.0.0.1' not in u and not u.startswith(('data:','blob:')):return r.abort()
    f=u.split('/')[-1] or 'index.html'
    if st['old'] and u.count('/')==4 and f in OLD:return r.fulfill(body=open('/tmp/old_root/'+f).read(),content_type=CT[f.split('.')[-1]])
    return r.continue_()
  c.route('**/*',rt);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e.stack)[:260]))
  g.goto('http://127.0.0.1:8133/arsh-almolook/');g.evaluate(f"localStorage.setItem('sahra_civ','{civ}')");g.reload();g.wait_for_timeout(19000);g.evaluate("window.City&&dispatchEvent(new Event('pagehide'))");g.wait_for_timeout(500)
  s=json.loads(g.evaluate("localStorage.getItem('sahra_city')") or 'null');print(civ,'قديم:',sorted(localStorage for localStorage in g.evaluate("Object.keys(localStorage)")),er[:2]);er.clear()
  return b,c,g,st,er,s
if __name__=='__main__':
 try:
  with sync_playwright() as p:
    b,c,g,st,er,s=mk(p,'fr',None);print({k:(v if len(str(v))<160 else str(v)[:160]) for k,v in s.items()});g.screenshot(path='/tmp/m0.png');json.dump(s,open('/tmp/old_s.json','w'));print(g.evaluate("localStorage.getItem('sahra_map')")and g.evaluate("localStorage.getItem('sahra_map')")[:300])
 finally:sv.terminate()
