import re,os
os.chdir('/home/claude/arsh-almolook')
p='dev/city.js';s=open(p).read()
def r(x,y,n=1):
    global s
    assert s.count(x)==n,(x,s.count(x));s=s.replace(x,y)
Z=dict(th=29,bar=19,arc=19,sta=19,sie=19,hos=19,farm=15.5,saw=15.5,qua=15.5,gold=15.5,sto=15.5,tav=19,aca=18,trade=18,fount=10,statue=11)
SH=dict(bar=-1,arc=2,sta=-1,sie=2,hos=1,farm=0,saw=0,qua=0,gold=5,sto=5,tav=0,aca=0,trade=0)
N=180;K=4;C=(1288,745)
PX=dict(th=[(1302,572)],aca=[(1725,1007)],trade=[(1577,1090)],tav=[(2005,661)],statue=[(1298,812),(1918,1198)],fount=[(985,642),(1615,642),(617,1122),(797,1215)],
 farm=[(634,398),(490,483),(345,572),(196,661)],saw=[(950,937),(797,1013),(665,746),(524,664)],qua=[(1116,1014),(957,1100)],gold=[(524,828),(383,746)],sto=[(1116,1208)],
 bar=[(1979,432)],arc=[(1985,860)],sta=[(2159,541)],sie=[(2175,757)],hos=[(2330,652)])
q=lambda v:round(v*4)/4
def sl(k,x,y):
    a=(x-C[0])*K/32;b=(y+SH.get(k,0)-C[1])*K/18.5;n=Z[k];f=lambda v:int(v) if v==int(v) else v
    return [f(q((a+b)/2+N/2-n/2)),f(q((b-a)/2+N/2-n/2))]
S={k:[sl(k,*c) for c in v] for k,v in PX.items()}
for k,n in Z.items():
    s,c=re.subn(r"((?:\n|\{\n) "+k+r":\{nm:'[^\n]*?,n:)[\d.]+(,cat:)",r"\g<1>%s\2"%n,s,count=1);assert c==1,k
a=s.index("const SLT={");b=s.index("};",a)+2
s=s[:a]+"const SLT={"+",".join(k+":"+str(v).replace(' ','') for k,v in S.items())+"};"+s[b:]
open(p,'w').write(s)
pass
L=[(k,i,j,Z[k]) for k in S for i,j in S[k]]
for x in range(len(L)):
    k,i,j,n=L[x]
    for K2,I,J,M in L[x+1:]:
        if i<I+M and I<i+n and j<J+M and J<j+n:print('تداخل',L[x],K2,I,J,M)
