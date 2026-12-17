import cv2,numpy as np,glob,json,sys
U=sys.argv[1:]
def prep(im):
    g=cv2.cvtColor(cv2.resize(im,(256,256),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY).astype(np.float32)
    g=g-cv2.GaussianBlur(g,(0,0),8)
    return (g-g.mean())/(g.std()+1e-6)
D={n:prep(cv2.imread(f'nahar_{n:02d}.png')) for n in range(1,25)}
res={}
for u in U:
    im=cv2.imread(u);p=prep(im)
    sc=sorted(((float((p*D[n]).mean()),n) for n in D),reverse=True)
    res[u]=(sc[0][1],sc[0][0],sc[1][0],im.shape[:2])
    print(u.split('/')[-1],'-> piece',sc[0][1],'score %.2f next %.2f'%(sc[0][0],sc[1][0]),im.shape[:2])
json.dump({k:v[0] for k,v in res.items()},open('match.json','w'))
