from PIL import Image,ImageDraw
N=84;TW=64;TH=37
def P(i,j,z=0):return ((i-j)*TW/2,(i+j)*TH/2-z)
def render(S,W,Hh,H=135,bg=(255,0,255),oy=0,part='all',col=((226,221,213),(188,182,174),(150,144,138))):
    ss=2;C=Image.new('RGBA',(W*ss,Hh*ss),bg+(255,) if bg else (0,0,0,0));d=ImageDraw.Draw(C)
    f=lambda p:((p[0]*S+W/2)*ss,(p[1]*S+oy)*ss)
    def box(i0,j0,i1,j1,z0,z1,k=1):
        top,R,L=[tuple(int(c*k) for c in q)+(255,) for q in col]
        q=lambda *a:d.polygon([f(P(*x)) for x in a],fill=top if a[0][-1]==a[2][-1] else None)
        d.polygon([f(P(i1,j0,z1)),f(P(i1,j1,z1)),f(P(i1,j1,z0)),f(P(i1,j0,z0))],fill=R)
        d.polygon([f(P(i0,j1,z1)),f(P(i1,j1,z1)),f(P(i1,j1,z0)),f(P(i0,j1,z0))],fill=L)
        d.polygon([f(P(i0,j0,z1)),f(P(i1,j0,z1)),f(P(i1,j1,z1)),f(P(i0,j1,z1))],fill=top)
        e=tuple(int(c*.62*k) for c in col[2])+(255,);w=max(1,int(S*5*ss))
        for a,b in(((i1,j0,z1),(i1,j1,z1)),((i0,j1,z1),(i1,j1,z1))):d.line([f(P(*a)),f(P(*b))],fill=e,width=w)
    a,b=1.2,2.8;o=N-b;p=N-a;B=[]
    def side(ax,lo,hi):# جدار بطول محور + شرفات
        n=6;L=(N-2*2)/n
        for s in range(n):
            u0=2+s*L;u1=u0+L
            m=8
            for k in range(m):
                B.append((ax,u0+L*k/m,u0+L*(k+1)/m,lo,hi,0,H*.72,1))
                v=u0+.9+(L-1.8)*k/m;B.append((ax,v+.15,v+(L-1.8)/m*.62,lo,hi,H*.72,H,1.03))
        for s in range(n+1):
            u=2+s*L;B.append((ax,u-1.15,u+1.15,lo-.3,hi+.3,0,H*1.12,1.05))
    if part in('all','b'):side('i',a,b);side('j',a,b)
    nb=len(B)
    if part in('all','f'):side('i',o,p);side('j',o,p)
    R=[]
    for ax,u0,u1,lo,hi,z0,z1,k in B:R.append((u0,lo,u1,hi,z0,z1,k) if ax=='i' else (lo,u0,hi,u1,z0,z1,k))
    R.sort(key=lambda r:((r[0]+r[2]+r[1]+r[3]),r[4]))
    for r in R:box(*r)
    return C.resize((W,Hh),Image.LANCZOS)
if __name__=='__main__':
    m=render(.44,2752,1548,oy=(1548-N*TH*.44)/2+20).convert('RGB')
    m.save('/home/claude/قالب السور.png');m.resize((1100,619),3).save('/tmp/q.png')
