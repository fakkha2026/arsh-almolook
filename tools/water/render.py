import cv2,numpy as np,json,subprocess
R=json.load(open('repo/tools/water/regions.json'));B=json.load(open('repo/tools/water/river_boxes.json'))
box={'wf':R['الشلال'],'sw':R['المستنقع']}
for i in range(6): box[f'r{i+1}']=B[i]
J={'wf':1,'r1':5,'r2':4,'r3':6,'r4':9,'sw':8}
ROT={'r1','r2'};F=24;out={}
for k,vi in J.items():
    m=cv2.imread(f'v/m_{k}.png',0)
    if k in ROT: m=cv2.rotate(m,cv2.ROTATE_90_COUNTERCLOCKWISE)
    ys,xs=np.where(m>4);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    x0-=x0%2;y0-=y0%2;x1+=(x1-x0)%2;y1+=(y1-y0)%2
    cap=cv2.VideoCapture(f'v/v{vi}.mp4');fr=[]
    while True:
        ok,f=cap.read()
        if not ok:break
        if k in ROT: f=cv2.rotate(f,cv2.ROTATE_90_COUNTERCLOCKWISE)
        fr.append(f[y0:y1,x0:x1])
    N=len(fr);L=N-F;h,w=fr[0].shape[:2]
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r','24','-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','24','-pix_fmt','yuv420p','-g','48','-movflags','+faststart',f'repo/wv_{k}.mp4'],stdin=subprocess.PIPE)
    for i in range(L):
        if i<F:
            a=i/F;f=cv2.addWeighted(fr[N-F+i],1-a,fr[i],a,0)
        else: f=fr[i]
        p.stdin.write(f.tobytes())
    p.stdin.close();p.wait()
    mm=m[y0:y1,x0:x1];rgba=np.dstack([np.full_like(mm,255)]*3+[mm])
    cv2.imwrite(f'repo/wv_{k}m.png',rgba)
    bx=box[k];H0,W0=m.shape;sx=(bx[2]-bx[0])/W0;sy=(bx[3]-bx[1])/H0
    out[k]=[round(bx[0]+x0*sx,2),round(bx[1]+y0*sy,2),round(bx[0]+x1*sx,2),round(bx[1]+y1*sy,2)]
    print(k,N,'->',L,'frames',w,'x',h,out[k])
json.dump(out,open('v/wv_boxes.json','w'))
