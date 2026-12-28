from plan3 import make,RED,GR,BL
def P(o,l,w0=330):return [(n,o[0]+(a-b)*172,o[1]+(a+b)*99.5,w) for n,a,b,w in l]
PAL=[('th',0,0,690)]+[('fo',1.42,t,225) for t in(-.68,.46)]+[('fo',t,1.42,225) for t in(-.68,.46)]+[('st',1.42,1.42,235)]
def res(a0,b0):
    R=[['farm']*4+['sto'],['saw']*4+['nx'],['qua','qua','gold','gold','nx']]
    return [(n,a0+i*1.12,b0+j*1.12,330) for i,r in enumerate(R) for j,n in enumerate(r)]
C=1.27
def arm(a0,b0):
    R=[['bar','arc'],['sta','sie'],['hos','nx']]
    return [(n,a0+i*C,b0+j*C,410) for i,r in enumerate(R) for j,n in enumerate(r)]
def civ(a0,b0):return [(n,a0+i*C,b0+j*C,410) for n,i,j in(('aca',0,0),('trade',1,0),('tav',0,1),('nx',1,1))]
W=3160;o=(1660,560)
make('md1.png','الجديد','كل قسم حارة لحاله حول القصر',W,1720,P(o,PAL+res(-1.0,2.85)+arm(2.9,-.75)+civ(2.9,2.9)),
 [('القصر والنوافير',o[0],70,'#b8862b'),('الموارد',800,560,GR),('الجيش والتدريب والمستشفى',2790,590,RED),('العلوم والتجارة',o[0],1640,BL)])
