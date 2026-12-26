# مشهد كل قائد لحاله للجوال: python3 mashhad_qaed.py [اسم …] → fx_h_<اسم>.mp4 + .jpg ، والألوان بـ qaed.json
# K = منتصف الكادر كل ١/١٫٢ ثانية (بعرض ٢٣٠)، t0 = بداية القص
import cv2,numpy as np,subprocess,os,sys,json
D=os.path.dirname(os.path.abspath(__file__))+'/';CW=740;W,H=720,700
K={'saif':(0,[115,115,115,117,119,119,119,119,119,119,119]),'lucien':(0,[115]*11),'carmen':(0,[115]*11),
'thorgan':(.8,[118,117,112,115,122,120,120,120,113,115,115]),'faris':(0,[118,118,117,107,110,107,107,103,86,86,86]),
'bulat':(0,[118,118,115,120,120,120,117,127,125,120,120]),'pedro':(0,[118,118,118,120,120,120,120,115,115,112,112]),
'sarna':(0,[115,115,115,123,123,110,100,84,138,150,150]),'reem':(0,[120,120,120,115,113,110,115,115,113,113,113]),
'ganzo':(.6,[117,117,117,115,130,130,138,115,102,102,72,100,105]),'gonzalo':(0,[118,115,120,125,130,120,115,120,115,115,115]),
'elodie':(0,[118,118,118,120,132,116,116,128,108,115,115]),'frida':(0,[117,115,120,125,120,117,122,130,130,142,142]),
'valentina':(0,[117,115,115,120,130,116,120,116,119,115,115]),'olaf':(.3,[118,118,118,122,120,115,118,118,120,120,120]),
'timur':(0,[115,118,115,110,125,130,130,117,117,112,112]),'bastian':(0,[115,115,115,115,115,112,112,108,108,126,126,126])}
BOT={'bastian':(92,70,52)}  # لون تحت ثابت (أزرق غامق) لأن أرضية الفيديو تتغير
sm=lambda q:q*q*(3-2*q)
HH=1600;Y0=450;E0=Y0;E1=HH-Y0-H  # المشهد بالوسط، وفوقه وتحته امتداد بلون خلفية كل إطار مع توهج الأطراف
def dec(n,r):return np.exp(-np.arange(n)/r).astype(np.float32)[:,None,None]
J=D+'qaed.json';C=json.load(open(J)) if os.path.exists(J) else {}
def one(n_):
    n=n_
    t0,ks=K[n];c=cv2.VideoCapture(D+f'mashhad_{n}.mp4');F=[]
    while 1:
        ok,f=c.read()
        if not ok:break
        F.append(f)
    a=round(t0*24);X=np.interp(np.arange(len(F))/24,np.arange(len(ks))/1.2,ks)*1280/230;X=np.convolve(np.pad(X,12,'edge'),np.ones(25)/25,'valid')
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{HH}','-r','24','-i','-','-ss',str(a/24),'-t',str((len(F)-a)/24),'-i',D+f'mashhad_{n}.mp4','-map','0:v','-map','1:a','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','27','-maxrate','1700k','-bufsize','3400k','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','96k','-movflags','+faststart',D+f'../../fx_h_{n}.mp4'],stdin=subprocess.PIPE)
    O=[]
    for i in range(a,len(F)):
        f=F[i];rows=f[:,::40].max((1,2))>22;y0=int(np.argmax(rows)) if i<60 else 0;y1=720-(int(np.argmax(rows[::-1])) if i<60 else 0)
        if y0 or y1<720:y0+=3;y1-=3
        z=(y1-y0)/720;w=CW*z;x=np.clip(X[i]-w/2,0,1280-w)
        M=np.float32([[W/w,0,-x*W/w],[0,H/(y1-y0),-y0*H/(y1-y0)]]);O.append(cv2.warpAffine(f,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE))
    # لون الحافة = الوسيط عبر ثانيتين (يتجاهل اللمعات العابرة)
    eg=np.array([[np.percentile(o[:6],40,(0,1)),np.percentile(o[-6:],40,(0,1))] for o in O]);L=len(O)
    md=np.array([np.median(eg[max(0,q-24):q+25],0) for q in range(L)]);md=np.stack([np.stack([np.convolve(np.pad(md[:,u,v],24,'edge'),np.ones(49)/49,'valid') for v in range(3)],1) for u in (0,1)],1).astype(np.float32)
    ref=np.median(eg,0);
    if n in BOT:ref[1]=BOT[n];md[:,1]=BOT[n]
    md=(ref+np.clip(md-ref,-7,7)).astype(np.float32)  # ما يبعد عن لون الخلفية الأصلي
    dT,dB=dec(E0,70)[::-1],dec(E1,70)
    for q,o in enumerate(O):
        T,B=md[q];g=np.empty((HH,W,3),np.uint8);g[Y0:Y0+H]=o
        t=cv2.GaussianBlur(o[:14],(0,0),7,borderType=cv2.BORDER_REPLICATE)[0].astype(np.float32);b=cv2.GaussianBlur(o[-14:],(0,0),7,borderType=cv2.BORDER_REPLICATE)[-1].astype(np.float32)
        t2=cv2.GaussianBlur(t[None],(0,0),45)[0];b2=cv2.GaussianBlur(b[None],(0,0),45)[0]
        for d,e1,e2,c0,ys,near in((dT,t,t2,T,slice(0,Y0),dec(E0,18)[::-1]),(dB,b,b2,B,slice(Y0+H,HH),dec(E1,18))):
            g[ys]=np.clip(c0+(e2-c0)*d+(e1-e2)*near,0,255)
        if q==0:cv2.imwrite(D+f'../../fx_h_{n_}.jpg',g,[1,82])
        p.stdin.write(cv2.cvtColor(g,cv2.COLOR_BGR2RGB).tobytes())
    p.stdin.close();p.wait();T,B=md[0];C[n]=['#%02x%02x%02x'%tuple(int(v) for v in q[::-1]) for q in (T,B)];json.dump(C,open(J,'w'));print(n,C[n],flush=True)
for n in sys.argv[1:] or [k for k in K if os.path.exists(D+f'mashhad_{k}.mp4')]:one(n)
