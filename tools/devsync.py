#!/usr/bin/env python3
"""نسخة التطوير (dev/) ونسخة اللاعبين (الجذر).
  python3 tools/devsync.py make   -> ينسخ ملفات الكود من نسخة اللاعبين إلى dev/
  python3 tools/devsync.py merge  -> يدمج dev/ في نسخة اللاعبين (يطلع للكل)
الصور والفيديوهات مشتركة بالجذر — dev/ فيها الكود بس (html/js/css)."""
import os, re, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEV = os.path.join(ROOT, 'dev')
CODE = ['*.js', '*.css']
BASE = '<base href="/arsh-almolook/">'
BADGE = ('<div id="devTag" style="position:fixed;left:6px;bottom:6px;z-index:99999;'
         'background:#c0392b;color:#fff;font:700 11px sans-serif;padding:2px 6px;'
         'border-radius:6px;pointer-events:none;opacity:.85">نسخة التطوير</div>')


def code_files(d):
    out = []
    for p in CODE:
        out += [os.path.basename(f) for f in glob.glob(os.path.join(d, p))]
    return sorted(out)


def rd(p):
    with open(p, encoding='utf-8') as f:
        return f.read()


def wr(p, s):
    with open(p, 'w', encoding='utf-8') as f:
        f.write(s)


URL_RE = re.compile(r'url\((["\']?)(?!data:|https?:|/|\.\./|#)')


def css_to_dev(s):
    return URL_RE.sub(lambda m: 'url(' + m.group(1) + '../', s)


def css_to_root(s):
    return re.sub(r'url\((["\']?)\.\./', lambda m: 'url(' + m.group(1), s)


def html_to_dev(s, files):
    s = s.replace('<head>', '<head>\n' + BASE, 1)
    for f in files:
        s = re.sub(r'((?:src|href)=")' + re.escape(f) + r'\?', r'\1dev/' + f + '?', s)
    s = s.replace("fetch('index.html?t='", "fetch('dev/index.html?t='")
    s = s.replace('script[src^="city.js?v=', 'script[src^="dev/city.js?v=')
    s = s.replace('</body>', BADGE + '\n</body>', 1)
    return s


def html_to_root(s, files):
    s = s.replace('<head>\n' + BASE, '<head>', 1).replace(BASE, '')
    s = s.replace(BADGE + '\n', '').replace(BADGE, '')
    if '<div id="devTag"' in s:  # شارة التطوير وتقريرها
        s = s[:s.index('<div id="devTag"')] + s[s.index('</body>', s.index('<div id="devTag"')):]
    s = re.sub(r"\n if\(fvBad&&!lastC\).*", '', s)  # رسالة سبب الفيديو للتطوير بس
    for f in files:
        s = re.sub(r'((?:src|href)=")dev/' + re.escape(f) + r'\?', r'\1' + f + '?', s)
    s = s.replace("fetch('dev/index.html?t='", "fetch('index.html?t='")
    s = s.replace('script[src^="dev/city.js?v=', 'script[src^="city.js?v=')
    return s


def make():
    os.makedirs(DEV, exist_ok=True)
    files = code_files(ROOT)
    for f in files:
        s = rd(os.path.join(ROOT, f))
        wr(os.path.join(DEV, f), css_to_dev(s) if f.endswith('.css') else s)
    wr(os.path.join(DEV, 'index.html'), html_to_dev(rd(os.path.join(ROOT, 'index.html')), files))
    print('dev/ جاهزة:', len(files) + 1, 'ملف')


def merge():
    files = code_files(DEV)
    for f in files:
        s = rd(os.path.join(DEV, f))
        wr(os.path.join(ROOT, f), css_to_root(s) if f.endswith('.css') else s)
    wr(os.path.join(ROOT, 'index.html'), html_to_root(rd(os.path.join(DEV, 'index.html')), files))
    print('اندمجت dev/ في نسخة اللاعبين:', len(files) + 1, 'ملف')


if __name__ == '__main__':
    {'make': make, 'merge': merge}[sys.argv[1]]()
