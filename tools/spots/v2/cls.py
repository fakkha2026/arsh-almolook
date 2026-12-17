import numpy as np, cv2
from sklearn.ensemble import HistGradientBoostingClassifier
F=np.load('F.npy');G=np.load('../GMK.npy').reshape(500,500)
def aug(F):
    o=[F]
    for k in (3,7): o.append(np.stack([cv2.blur(F[...,c],(k,k)) for c in range(F.shape[-1])],-1))
    return np.concatenate(o,-1)
A=aug(F)
X=A[:,260:].reshape(-1,A.shape[-1]);y=G[:,40:].reshape(-1)
idx=np.random.RandomState(0).permutation(len(y));tr,te=idx[:150000],idx[150000:]
m=HistGradientBoostingClassifier(max_iter=250).fit(X[tr],y[tr]);print('acc',m.score(X[te],y[te]))
P=m.predict_proba(A.reshape(-1,A.shape[-1]))[:,1].reshape(500,720);np.save('P.npy',P)
