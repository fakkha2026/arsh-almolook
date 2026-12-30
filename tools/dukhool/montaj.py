# مونتاج فيديو الدخول: يقص مقاطع جيمني (١٢٨٠×٧٢٠) بالطول ويوصلها -> dkh_fid.mp4
# المصادر /tmp/hv/v1..v9.mp4 بالترتيب: سيف فريدا فالنتينا أولاف لوسيان كارمن تيمور باستيان غانزو
import os,sys,subprocess,numpy as np,torch
from PIL import Image
S='/tmp/hv/';O=S+'out/';src=open(os.path.dirname(os.path.abspath(__file__))+'/../ard_almadina/takbeer.py').read();exec(src[:src.index("im=Image.open('ard_final.png')")])
# (بداية، نهاية، سرعة) ثم مركز القصة بالعرض (وقت، نسبة)
V={1:([(0,.55,1),(2,5.5,1.65)],[(0,.5),(3,.52),(4.5,.49),(5.5,.5)]),
 2:([(0,.55,1),(1.4,4.9,1.65)],[(0,.49),(1.5,.53),(2,.55),(2.5,.55),(3,.5),(5,.5)]),
 3:([(0,.55,1),(1.4,5.3,1.75)],[(0,.5),(1.5,.44),(2,.52),(3.4,.5),(3.9,.42),(5.3,.42)]),
 4:([(0,.55,1),(1.4,5,1.7)],[(0,.5),(2,.5),(2.5,.52),(3,.5),(5,.5)]),
 5:([(0,.55,1),(1.4,4.9,1.65)],[(0,.5),(1.5,.53),(2,.5),(2.5,.54),(3,.55),(3.5,.58),(4,.55),(5,.52)]),
 6:([(0,.55,1),(1.4,5.2,1.7)],[(0,.5),(2,.51),(3,.51),(3.5,.49),(4,.48),(5.2,.5)]),
 7:([(.6,1.2,1),(2.3,5.9,1.65)],[(0,.48),(2.3,.49),(3,.5),(6,.5)]),
 8:([(0,.55,1),(1.4,5,1.7)],[(0,.5),(1.5,.5),(2.5,.52),(3,.5),(5,.5)]),
 9:([(0,.55,1),(1.4,5,1.7)],[(0,.5),(5,.5)])}
ORD=[k for k in range(1,10) if os.path.exists(f'{S}v{k}.mp4')];clips=[]
for k in ORD:
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'{S}v{k}.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    F=np.frombuffer(raw,np.uint8).reshape(-1,720,1280,3);seg,key=V[k];c=[]
    for a,b,sp in seg:
        for i in range(int((b-a)/sp*24)):
            t=a+i*sp/24;x=int(round(np.interp(t,*zip(*key))*1280-203));x=max(0,min(1280-406,x));c.append(F[min(len(F)-1,int(t*24)),:,x:x+406])
    clips.append(np.stack(c));print(k,len(c),flush=True)
from PIL import ImageFilter
def up(f):
    if 'fast' in sys.argv:return np.asarray(Image.fromarray(f).resize((812,1440),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2,70,2))).astype(float)# سريع بدون نموذج
    a=torch.from_numpy(f.copy()).permute(2,0,1).float()[None]/255
    with torch.no_grad():o=m(a).clamp(0,1)[0].permute(1,2,0).numpy()
    o=np.asarray(Image.fromarray((o*255).astype('uint8')).resize((812,1440),Image.LANCZOS)).astype(float);l=np.asarray(Image.fromarray(f).resize((812,1440),Image.LANCZOS)).astype(float)
    return o*.7+l*.3
import time;t0=time.time();n=0
P=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','812x1440','-r','24','-i','-','-an','-c:v','libx264','-profile:v','high','-pix_fmt','yuv420p','-crf','25','-preset','slow','-movflags','+faststart',S+'dkh_fid.mp4'],stdin=subprocess.PIPE)
for j,c in enumerate(clips):
    L=len(c)
    for i,f in enumerate(c):
        g=up(f);w=0
        if j and i<4:w=.85*(1-i/4)
        if j<len(clips)-1 and i>=L-3:w=max(w,.85*(i-L+4)/4)
        g=g+(np.array([255,246,222])-g)*w # ومضة بين الأبطال
        P.stdin.write(g.clip(0,255).astype('uint8').tobytes());n+=1
        if n==10:print('s/frame',(time.time()-t0)/10,flush=True)
P.stdin.close();P.wait();print('تم',n/24,os.path.getsize(S+'dkh_fid.mp4')/1e6)
