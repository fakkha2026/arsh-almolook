# ٢٦ ديسمبر: يحول كل الأزرق بملفات CSS (dev) إلى كحلي بنفسجي بنفس تدرج لعبتنا. python3 tools/alwan.py file...
import re,sys,colorsys
def mp(r,g,b):
    h,l,s=colorsys.rgb_to_hls(r/255,g/255,b/255);H=h*360
    if not(193<=H<=231) or s<.18 or (max(r,g,b)-min(r,g,b))<14: return None
    if l>.86: return None
    L=.115+.80*l if l<.5 else .515+(l-.5)*.95
    S=min(s,.46) if l<.45 else min(s,.40+(l-.45)*1.4)
    r,g,b=colorsys.hls_to_rgb(235/360,L,S);return tuple(round(x*255) for x in (r,g,b))
def hx(m):
    t=m.group(1)
    f=t if len(t)>=6 else ''.join(c*2 for c in t)
    v=mp(*(int(f[i:i+2],16) for i in (0,2,4)))
    return m.group(0) if not v else '#%02x%02x%02x'%v+f[6:8]
def rg(m):
    v=mp(*(int(float(x)) for x in m.group(2,3,4)));return m.group(0) if not v else '%s(%d,%d,%d'%(m.group(1),*v)
def conv(s):
    out=[]
    for part in re.split(r'(url\("data:.*?"\)|/\*.*?\*/)',s,flags=re.S):
        if part.startswith(('url("data','/*')): out.append(part);continue
        part=re.sub(r'#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])',hx,part)
        out.append(re.sub(r'(rgba?)\((\d+),\s*(\d+),\s*(\d+)',rg,part))
    return ''.join(out)
if __name__=='__main__':
    for f in sys.argv[1:]:
        s=open(f).read();t=conv(s);open(f,'w').write(t);print(f,sum(a!=b for a,b in zip(s.split('\n'),t.split('\n'))))
