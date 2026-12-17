import cv2,numpy as np
R='/home/claude/arsh-almolook/'
N=cv2.imread('night_full.png');D=cv2.imread('day_full.png')
H,W=N.shape[:2];OX=2928
# extend to tile grid: canvas index of tile-coord t = t+OX ; grid from -3328..6656
def ext(img,fill):
    E=fill.copy();E[:,400:400+W]=img;return E
Dg=np.zeros((6656,9984,3),np.uint8)
for i in range(-4,8):
  for j in range(8):Dg[j*832:(j+1)*832,(i+4)*832:(i+5)*832]=cv2.imread(R+f'gmt_{i}_{j}.webp')
Ng=Dg.copy();Ng[:,:400]=(Dg[:,:400]*0.6).astype(np.uint8);Ng[:,400:400+W]=N
for i in range(-4,8):
  for j in range(8):
    cv2.imwrite(R+f'gmtn_{i}_{j}.webp',Ng[j*832:(j+1)*832,(i+4)*832:(i+5)*832],[cv2.IMWRITE_WEBP_QUALITY,88])
# ratio
f=lambda a:cv2.GaussianBlur(a.astype(np.float32),(0,0),1.5)
Rt=np.clip((f(Ng)+3)/(f(Dg)+3),0.15,2.5)
for i in range(-8,16):
  for j in range(16):
    t=cv2.imread(R+f'gmu_{i}_{j}.webp').astype(np.float32)
    ci,cj=(i+8)*416,j*416
    r=cv2.resize(Rt[cj:cj+416,ci:ci+416],(832,832),interpolation=cv2.INTER_CUBIC)
    cv2.imwrite(R+f'gmun_{i}_{j}.webp',np.clip(t*r,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86])
g=cv2.imread(R+'gm_3.webp');print(g.shape)
cv2.imwrite(R+'gm_3n.webp',cv2.resize(N,(g.shape[1],g.shape[0]),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88])
# compare gmun sample vs gmtn upscale
i,j=-1,3
a=cv2.imread(R+f'gmun_{i}_{j}.webp');b=cv2.resize(Ng[(j//2)*832+ (j%2)*416:(j//2)*832+(j%2)*416+416,((i+8)//1)*416:((i+8))*416+416],(832,832))
cv2.imwrite('cmp_u.jpg',np.hstack([a,b,cv2.imread(R+f'gmu_{i}_{j}.webp')]))
