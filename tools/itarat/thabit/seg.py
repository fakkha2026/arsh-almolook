import onnxruntime as ort,cv2,numpy as np,json
s=ort.InferenceSession('/home/claude/vid/isnet.onnx');nm=s.get_inputs()[0].name
for k in json.load(open('r.json')):
    i=cv2.imread(f'u_{k}.png')[...,::-1];h,w=i.shape[:2]
    A=0
    for fl in(0,1):
        q=i[:,::-1] if fl else i
        x=cv2.resize(q,(1024,1024),interpolation=cv2.INTER_AREA)/255.-.5
        o=s.run(None,{nm:x.transpose(2,0,1)[None].astype(np.float32)})[0][0,0];o=(o-o.min())/(o.max()-o.min());A=A+(o[:,::-1] if fl else o)/2
    cv2.imwrite(f'a_{k}.png',cv2.resize((A*255).astype(np.uint8),(w,h),interpolation=cv2.INTER_CUBIC))
