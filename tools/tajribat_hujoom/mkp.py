import subprocess,shutil
src=open('/tmp/idx0.js').read();pv=open('/tmp/pvp_srv.js').read()
def ap(s):
    a="export default {";assert s.count(a)==1;s=s.replace(a,pv+a)
    a="      if (url.pathname.startsWith('/aly/'))";assert s.count(a)==1
    return s.replace(a,"      if (url.pathname.startsWith('/pvp/')) return json({ ok: true, now: Date.now(), ...(await apiPvp(env, uid, url.pathname.slice(5), b)) }, 200, o);\n"+a)
open('/tmp/idx1.js','w').write(ap(src))
import os
os.makedirs('/tmp/gg/a/server/src',exist_ok=True);os.makedirs('/tmp/gg/b/server/src',exist_ok=True)
shutil.copy('/tmp/idx0.js','/tmp/gg/a/server/src/index.js');shutil.copy('/tmp/idx1.js','/tmp/gg/b/server/src/index.js')
d=subprocess.run(['diff','-u','a/server/src/index.js','b/server/src/index.js'],cwd='/tmp/gg',capture_output=True,text=True).stdout
open('/home/claude/arsh-almolook/tools/server_hujoom.patch','w').write(d)
