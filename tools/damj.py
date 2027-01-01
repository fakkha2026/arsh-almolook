#!/usr/bin/env python3
# دمج تعديلات التطوير للاعبين: ينقل بس اللي تغيّر بـdev من آخر دمج، والمؤجل (التمايم، فعالية الحظ، نسخ التقدم) يبقى بالتطوير
# الاستخدام: python3 tools/damj.py <commit آخر دمج>   (محفوظ بـ tools/.akher_damj)
import subprocess,sys,os,re,tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));F=R+'/tools/.akher_damj'
B=sys.argv[1] if len(sys.argv)>1 else open(F).read().strip()
css=lambda s:re.sub(r'url\((["\']?)\.\./',lambda m:'url('+m.group(1),s);bad=0
for f in ('city.js','map.js','cloud.js','city.css','map.css','kbd.js','sandooq.js'):
    if not os.path.exists(f'{R}/dev/{f}'):continue
    b=subprocess.run(['git','-C',R,'show',f'{B}:dev/{f}'],capture_output=True,text=True).stdout;n=open(f'{R}/dev/{f}').read()
    if b==n:continue
    if f.endswith('css'):b,n=css(b),css(n)
    T=[]
    for x in (open(f'{R}/{f}').read(),b,n):
        t=tempfile.NamedTemporaryFile('w',delete=False,suffix='.txt');t.write(x);t.close();T.append(t.name)
    r=subprocess.run(['git','merge-file','-p',*T],capture_output=True,text=True)
    if r.returncode:print('✗ تعارض',f,r.returncode);bad=1;open(f'/tmp/damj_{f}','w').write(r.stdout);continue
    open(f'{R}/{f}','w').write(r.stdout);print('✓',f)
sys.exit(bad)
