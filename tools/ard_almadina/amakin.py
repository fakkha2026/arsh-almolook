import re,os
os.chdir('/home/claude/arsh-almolook')
p='dev/city.js';s=open(p).read()
def r(x,y,n=1):
    global s
    assert s.count(x)==n,(x,s.count(x));s=s.replace(x,y)
Z=dict(th=29,bar=18,arc=18.25,sta=18,sie=18.25,hos=18.25,farm=14.5,saw=14.5,qua=14.5,gold=14.5,sto=14.5,tav=17.75,aca=17.75,trade=18,fount=10,statue=11)
SH=dict(bar=-1,arc=2,sta=-1,sie=2,hos=1,farm=0,saw=0,qua=0,gold=5,sto=5,tav=0,aca=0,trade=4)
N=180;K=4;C=(1288,745)
PX=dict(th=[(1302,572)],aca=[(1725,1007)],trade=[(1918,1194)],tav=[(1577,1092)],statue=[(1298,812),(1985,641)],fount=[(985,642),(1615,642),(665,746),(524,828)],
 farm=[(634,398),(490,483),(345,572),(196,661)],saw=[(950,937),(797,1013),(617,1122),(524,664)],qua=[(1116,1014),(957,1100)],gold=[(797,1215),(383,746)],sto=[(1116,1208)],
 bar=[(1981,424)],arc=[(1916,833)],sta=[(2171,526)],sie=[(2140,760)],hos=[(2359,646)])
q=lambda v:round(v*4)/4
def sl(k,x,y):
    a=(x-C[0])*K/32;b=(y+SH.get(k,0)-C[1])*K/18.5;n=Z[k];f=lambda v:int(v) if v==int(v) else v
    return [f(q((a+b)/2+N/2-n/2)),f(q((b-a)/2+N/2-n/2))]
S={k:[sl(k,*c) for c in v] for k,v in PX.items()}
for k,n in Z.items():
    s,c=re.subn(r"((?:\n|\{\n) "+k+r":\{nm:'[^\n]*?,n:)[\d.]+(,cat:)",r"\g<1>%s\2"%n,s,count=1);assert c==1,k
a=s.index("const SLT={");b=s.index("};",a)+2
s=s[:a]+"const SLT={"+",".join(k+":"+str(v).replace(' ','') for k,v in S.items())+"};"+s[b:]
s=s.replace('.webp?v=3" alt="" style="left:${x+(k-1)','.webp?v=4" alt="" style="left:${x+(k-1)');open(p,'w').write(s)
h=open('dev/index.html').read().replace('v=1799310000','v=1799320000');open('dev/index.html','w').write(h)
L=[(k,i,j,Z[k]) for k in S for i,j in S[k]]
for x in range(len(L)):
    k,i,j,n=L[x]
    for K2,I,J,M in L[x+1:]:
        if i<I+M and I<i+n and j<J+M and J<j+n:print('تداخل',L[x],K2,I,J,M)
