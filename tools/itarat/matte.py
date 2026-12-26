import cv2,numpy as np,onnxruntime as ort
s=ort.InferenceSession('isnet.onnx')
def warp(n,idx):
    T=np.load(n+'_T.npy');c=cv2.VideoCapture(n+'.mp4');R=[];i=0
    while 1:
        o,f=c.read()
        if not o or i>max(idx):break
        if i in idx:
            a,b,tx,ty=T[i];R.append(cv2.warpAffine(f,np.float32([[a,-b,tx],[b,a,ty]]),(1280,720),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE))
        i+=1
    return np.array(R)
for n in ['wolf','dragon','sea']:
    med=np.median(warp(n,range(0,14)),0).astype(np.uint8);cv2.imwrite(n+'_med.png',med)
    x=cv2.resize(med[:, 270:1010],(1024,1024))[:,:,::-1].astype(np.float32)/255-.5
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0]
    m=(m-m.min())/(m.max()-m.min());m=cv2.resize(m,(740,720));M=np.zeros((720,1280),np.float32);M[:,270:1010]=m
    cv2.imwrite(n+'_net.png',(M*255).astype(np.uint8))
    if n!='sea':
        v=med.max(2).astype(int);d=(v<52).astype(np.uint8)
        d=cv2.morphologyEx(d,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
        k,l=cv2.connectedComponents(d,connectivity=4)
        hole=l==l[330,640]; out=l==l[10,10]
        print(n,hole.sum(),out.sum(),l[330,640]==l[10,10])
        sol=~(hole|out); 
        k,l,st,_=cv2.connectedComponentsWithStats(sol.astype(np.uint8),connectivity=8)
        sol=l==1+np.argmax(st[1:,4]); 
        cv2.imwrite(n+'_sol.png',sol.astype(np.uint8)*255)
        a=(M*1.0)[...,None]
    else:a=M[...,None]
    pk=np.array([200,60,230]);cv2.imwrite(n+'_v.png',(med*a+pk*(1-a)).astype(np.uint8)[:,270:1010])
