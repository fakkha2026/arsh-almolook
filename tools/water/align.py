import cv2,numpy as np,sys
sys.path.insert(0,'.')
J={'wf':1,'r2':4,'r1':5,'r3':6,'sw':8,'r4':9}
for k,i in J.items():
    a=cv2.cvtColor(cv2.imread(f'v/c_{k}.jpg'),cv2.COLOR_BGR2GRAY).astype(np.float32)
    b=cv2.cvtColor(cv2.imread(f'v/f{i}_0.jpg'),cv2.COLOR_BGR2GRAY).astype(np.float32)
    a=cv2.GaussianBlur(a,(0,0),2);b=cv2.GaussianBlur(b,(0,0),2)
    M=np.eye(2,3,dtype=np.float32)
    try:
        cc,M=cv2.findTransformECC(a,b,M,cv2.MOTION_AFFINE,(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT,200,1e-6),None,5)
    except Exception as e: cc=None;print(k,'fail',e)
    np.save(f'v/M_{k}.npy',M)
    w=cv2.warpAffine(cv2.imread(f'v/f{i}_0.jpg'),M,(1280,720),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    d0=np.abs(cv2.imread(f'v/f{i}_0.jpg').astype(int)-cv2.imread(f'v/c_{k}.jpg').astype(int)).mean()
    d1=np.abs(w.astype(int)-cv2.imread(f'v/c_{k}.jpg').astype(int)).mean()
    print(k,'cc',cc and round(cc,3),'M',np.round(M,3).tolist(),'diff',round(d0,1),'->',round(d1,1))
