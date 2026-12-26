# يدمج فيديوهات الأبطال الثلاثة بمشهد واحد: python3 mashhad.py → fx_mashhad.mp4 + fx_mashhad.jpg
import cv2,numpy as np,subprocess,os
D=os.path.dirname(os.path.abspath(__file__))+'/';C=[('saif',0,204,660),('lucien',47,204,640),('carmen',47,206,640)];X=8;CW=740;W,H=720,700
T=np.array([76,53,42],np.float32);B=np.array([124,97,77],np.float32);y=np.arange(H)
at=np.clip(1-y/70,0,1);ab=np.clip((y-(H-60))/60,0,1);at=(at*at*(3-2*at))[:,None,None];ab=(ab*ab*(3-2*ab))[:,None,None]
def rd(n,a,b,cx):
    c=cv2.VideoCapture(D+f'mashhad_{n}.mp4');c.set(1,a);x=cx-CW//2;R=[]
    for _ in range(b-a):
        f=c.read()[1][:,x:x+CW];f=cv2.resize(f,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32);R.append((f*(1-at-ab)+T*at+B*ab).clip(0,255).astype(np.uint8))
    return R
O=[]
for c in C:
    R=rd(*c)
    if O:
        for k in range(X):q=(k+1)/(X+1);O[-X+k]=cv2.addWeighted(O[-X+k],1-q,R[k],q,0)
        R=R[X:]
    O+=R
A=[]
for i,(n,a,b,_) in enumerate(C):A+=['-ss',str(a/24),'-t',str((b-a)/24),'-i',D+f'mashhad_{n}.mp4']
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','24','-i','-',*A,'-filter_complex',f'[1:a][2:a]acrossfade=d={X/24}[x];[x][3:a]acrossfade=d={X/24}[a];[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]','-map','[v]','-map','[a]','-c:v','libx264','-preset','slow','-crf','27','-maxrate','1800k','-bufsize','3600k','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','96k','-movflags','+faststart',D+'../../fx_mashhad.mp4'],stdin=subprocess.PIPE)
for f in O:p.stdin.write(cv2.cvtColor(f,cv2.COLOR_BGR2RGB).tobytes())
p.stdin.close();p.wait();cv2.imwrite(D+'../../fx_mashhad.jpg',O[0],[1,88]);print(len(O),len(O)/24)
