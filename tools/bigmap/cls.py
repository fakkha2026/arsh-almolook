import numpy as np, cv2
from sklearn.ensemble import HistGradientBoostingClassifier
Fo=np.load('Fo.npy'); Fn=np.load('Fn.npy'); G=np.load('gmk.npy')
def aug(F):
    out=[F]
    for k in (3,7):
        out.append(np.stack([cv2.blur(F[...,c],(k,k)) for c in range(F.shape[-1])],-1))
    return np.concatenate(out,-1)
Ao=aug(Fo)
X=Ao[:,40:].reshape(-1,Ao.shape[-1]); y=G[:,40:].reshape(-1)
idx=np.random.RandomState(0).permutation(len(y)); tr,te=idx[:150000],idx[150000:]
m=HistGradientBoostingClassifier(max_iter=200).fit(X[tr],y[tr]); print('acc',m.score(X[te],y[te]))
An=aug(Fn); P=m.predict_proba(An.reshape(-1,An.shape[-1]))[:,1].reshape(An.shape[:2])
np.save('Pn.npy',P)
v=cv2.resize((P*255).astype(np.uint8),(252*2,1000),interpolation=cv2.INTER_NEAREST)
C=cv2.imread('composite.png'); crop=cv2.resize(C[:, :2928+426],(504,1000))
ov=crop.copy(); ov[P.repeat(2,0).repeat(2,1)[:1000,:504]>0.5]=(0,0,255)
cv2.imwrite('cls.jpg',np.hstack([crop,cv2.addWeighted(crop,.5,ov,.5,0)]))
