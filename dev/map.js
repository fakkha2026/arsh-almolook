/* ===== خريطة العالم ===== */
{
const $=id=>document.getElementById(id);
const NMAP=1/* ١٩ ديسمبر: خريطة كلاش الجديدة (٣٦ مربع جيمني) بنسخة التطوير بس — مربعة ١٠٠٠×١٠٠٠ */,NMW='1ux3,4,dp,a,z,3,cj,d,u,a,cf,k,e,7,2,b,ce,k,f,j,cb,n,f,k,c3,u,f,p,bx,v,f,s,bt,w,f,t,bs,w,d,w,bq,x,d,x,bo,y,d,6,3,p,bm,z,d,6,3,q,bl,p,3,7,d,5,4,r,bj,n,r,3,d,j,bj,k,1a,k,bi,h,1g,h,bj,e,1k,f,bj,d,1m,f,bi,c,1o,e,bi,c,1p,d,bh,c,1q,d,bd,g,1r,d,bb,g,1s,d,bb,f,1u,d,b9,f,1v,d,b9,d,1y,c,b8,a,23,c,b7,a,23,d,b4,c,23,d,b0,g,23,f,aw,j,22,j,aq,n,20,m,al,o,22,m,ai,o,25,o,ae,n,28,n,ad,o,29,m,2,3,a7,l,2f,q,a5,m,2h,p,a3,m,2k,o,a1,l,2n,o,a0,h,2t,n,a1,e,2x,k,a2,c,2z,k,a1,a,33,j,a0,9,35,i,a0,8,38,g,9t,e,3a,e,9t,e,3c,d,9t,d,3e,c,9t,d,3e,e,9r,c,3g,d,9r,c,3g,d,9o,e,3i,d,9m,f,3i,d,9n,e,3i,d,9n,d,3j,d,9n,d,3k,c,9n,d,3k,c,9n,d,3k,b,77,2,2g,c,3k,9,79,3,2f,c,3k,8,2q,1,4j,3,2g,b,3k,8,2p,3,4i,3,2g,b,3k,9,2o,5,4g,2,2i,b,3j,b,2m,5,4g,1,2j,b,3j,b,2m,3,4i,1,2j,b,3j,b,77,1,2j,c,3i,b,9r,c,3i,b,9r,c,3i,b,9s,b,3i,b,9s,b,3i,b,9s,b,3i,b,9s,a,3k,9,4wq,1,3t,2,9q,4,3,5,3i,c,9q,c,3i,c,9q,c,3i,c,9r,b,3i,d,9q,b,3i,d,9q,b,3i,d,9o,c,3k,c,9o,c,3k,c,9n,d,3k,d,9m,d,3k,d,9m,d,3k,d,9l,e,3k,d,9l,e,3k,d,9l,e,3k,d,9l,e,3j,d,9m,e,3j,d,9m,e,3i,e,9n,e,3h,e,9n,e,3g,e,9q,c,3g,b,9t,d,3e,c,9t,e,3c,d,9v,d,3b,e,9u,e,38,g,9u,g,35,g,9w,h,31,i,9w,j,2w,k,9x,p,2o,m,9x,r,2j,o,9y,s,2h,o,a0,t,2d,p,a2,t,2c,o,2b,2,7s,s,2b,m,2c,5,7t,q,26,o,2d,6,7u,q,24,o,2e,7,7v,o,24,m,2g,7,7y,m,23,k,2h,8,83,h,23,h,2k,3,2,3,85,f,23,f,2l,3,3,3,86,f,1z,g,2n,3,3,3,87,e,1z,e,2p,3,4,2,88,d,1x,d,2s,3,4,2,89,d,1w,c,2t,2,8g,d,1w,c,bc,c,1w,a,bf,b,1v,b,bf,c,1u,b,bg,b,1t,c,bg,c,1s,d,bf,c,1r,e,bg,c,1q,e,bg,d,1n,f,bh,f,1k,g,2o,3,8r,f,1h,h,2p,3,8r,g,1f,h,2q,3,8r,i,7,6,2,3,t,j,2q,4,8r,z,f,6,3,n,2r,4,8r,z,f,v,2s,4,8s,y,g,u,2s,6,8r,x,g,t,2u,6,8q,x,g,s,30,2,8r,v,e,t,31,2,8s,u,d,k,4,5,by,s,d,j,6,3,c0,r,d,j,ca,q,d,j,cc,o,e,h,cg,b,t,a,dr,3,1u5e',NMB='0,3v6,o,9,4z,9,k,1,2m,9,1b,9,27,k,o,9,4z,9,i,5,2k,9,1b,9,27,k,n,b,4y,9,i,5,2k,9,1b,9,27,k,o,9,4y,b,3,v,m,1,1k,b,19,b,x,1,18,k,o,9,1b,1,3n,1j,8,7,1i,9,1b,9,v,7,15,k,o,9,g,1,r,7,3e,25,1h,9,1b,9,u,9,i,1,l,k,p,7,e,7,n,9,1i,1,1a,1,d,2b,i,1,y,9,1b,9,u,9,f,7,i,k,s,1,g,9,m,9,s,1,m,7,14,7,4,2l,c,5,x,7,1d,7,v,9,e,9,h,k,19,9,m,9,p,7,i,9,j,1,i,31,8,5,10,1,1j,1,x,b,d,9,h,k,19,9,l,b,n,9,h,9,g,7,f,36,2,7,3i,9,e,9,h,k,18,b,l,9,o,9,h,9,f,9,d,3f,33,1,f,9,d,b,g,k,19,9,m,9,o,9,g,b,e,9,a,3i,30,7,c,9,e,9,h,k,19,9,m,9,n,b,g,9,f,9,6,3p,2w,9,c,7,f,9,h,k,19,9,n,7,p,9,h,9,e,b,2,3v,2t,9,f,1,i,9,h,k,1a,7,r,1,s,9,h,9,f,4b,2p,9,z,7,i,k,1d,1,1n,9,i,7,g,4e,3,1,2h,b,11,1,l,k,32,7,m,1,j,4k,2g,9,1o,k,h,1,2n,1,19,4k,2g,9,1o,k,e,7,3r,4p,1a,1,13,9,1o,k,d,9,3o,4t,16,5,12,7,1p,k,d,9,3l,4z,j,1,j,5,15,1,1s,k,d,9,3j,53,f,5,g,7,2x,k,c,b,3f,59,c,5,h,5,2y,k,d,9,3e,5d,9,7,g,5,2y,k,d,9,3c,5h,8,5,j,1,2u,1,5,k,d,9,3a,5l,6,5,3b,7,2,k,e,7,38,5r,5,1,3c,9,1,k,h,1,39,5v,3g,9,1,k,3j,1,5,5z,2d,1,10,9,1,k,2k,1,w,5,1,63,28,7,w,v,2i,5,u,6a,26,9,w,9,1,k,1w,1,l,5,t,6d,16,1,x,9,w,9,1,k,1t,7,h,7,t,6e,11,7,u,9,w,9,1,k,1s,9,h,5,t,6h,y,9,s,b,w,7,2,k,1s,9,h,5,r,6l,w,9,t,9,10,1,5,k,1s,9,j,1,s,6n,v,9,t,9,16,k,1r,b,19,6r,s,b,s,9,16,k,11,1,q,9,18,6v,r,9,u,7,17,k,z,5,o,9,17,6x,q,9,x,1,1a,k,z,5,o,9,15,71,o,9,28,k,y,7,o,7,14,75,1,1,l,7,29,k,z,5,s,1,16,7a,m,1,2c,k,c,1,m,5,1x,7c,2h,1,h,k,9,7,l,1,1y,7e,2d,7,e,k,8,9,2h,7h,2b,9,d,k,8,9,2g,7j,2a,9,d,k,8,9,2e,7n,28,9,d,k,7,b,2c,7p,26,b,c,k,8,9,2c,7r,26,9,d,k,8,9,2a,7v,24,9,d,k,8,9,29,7x,23,9,d,k,9,7,29,7z,1j,1,j,7,e,k,c,1,2a,83,m,1,r,7,j,1,h,k,2m,85,i,7,n,9,10,k,2l,87,g,9,m,9,10,k,2k,89,f,9,m,9,10,k,2e,1,3,8d,d,9,l,b,z,k,12,1,19,8k,b,b,l,9,10,k,z,7,16,8l,b,9,m,9,10,k,y,9,l,1,i,8n,a,9,m,9,10,k,y,9,j,5,h,8n,9,9,n,7,11,k,y,9,j,5,h,8p,8,7,r,1,14,k,x,b,h,7,f,8r,a,1,1z,k,y,9,j,5,f,8t,29,k,y,9,j,5,e,8v,28,k,y,9,l,1,f,8x,27,k,z,7,11,8z,26,k,12,1,13,91,25,k,25,93,24,k,24,95,23,k,23,97,19,1,s,k,22,99,15,7,p,k,21,9b,13,9,o,k,20,9d,12,9,o,k,d,1,1l,9f,11,9,o,k,b,5,1i,9h,z,b,n,k,b,5,1h,9j,z,9,k,1,3,k,a,7,1f,9l,y,9,h,r,b,5,1f,9n,x,9,g,s,b,5,1e,9p,x,7,h,s,d,1,1f,9r,f,1,j,1,k,s,1s,9t,c,5,11,t,1a,1,g,9v,b,5,12,s,18,5,d,9x,9,7,11,s,18,5,c,9z,9,5,12,s,17,7,b,9z,9,5,13,r,18,5,b,a1,a,1,18,1,3,k,18,5,a,a3,1m,k,1a,1,b,a5,1l,k,1l,a7,1k,k,1k,a9,1j,k,1k,a9,1j,k,1j,ab,1i,k,1i,ad,1h,k,1h,af,1g,k,1g,ah,1f,k,1g,ah,1f,k,1f,aj,1e,k,1e,al,1d,k,1d,an,1c,k,1d,an,1c,k,1c,ap,1b,k,1b,ar,1a,k,1a,at,15,1,3,k,1a,av,10,r,b,1,x,aw,z,s,8,7,t,ay,y,s,7,9,s,ax,z,s,7,9,r,az,h,1,f,t,7,9,q,b1,d,7,d,s,6,b,p,b1,c,9,c,s,7,9,p,b3,b,9,c,s,7,9,j,1,4,b5,a,9,d,r,7,9,g,7,1,b5,9,b,f,1,3,k,8,7,g,bf,9,9,k,k,b,1,j,bf,9,9,k,k,v,bg,8,9,k,k,u,bi,8,7,l,k,v,bh,b,1,o,k,v,bi,z,k,v,bi,z,k,w,bi,y,k,y,bh,x,k,y,bh,x,k,x,bj,w,k,x,bj,w,k,w,bl,v,k,w,bl,v,k,v,bn,u,k,v,bn,u,k,u,bp,t,k,t,br,s,k,t,br,s,k,s,bt,g,1,a,k,p,1,2,bt,e,5,8,k,m,c0,d,5,8,k,l,c1,c,7,7,k,l,c2,c,5,8,k,l,c2,c,5,8,k,5,1,e,c3,e,1,a,k,2,7,c,c3,o,k,1,9,b,c3,o,k,1,9,b,c4,n,k,1,9,c,c3,n,v,c,c3,m,k,1,9,d,c3,m,k,1,9,c,c5,l,k,1,9,c,c5,l,k,2,7,d,c5,l,k,5,1,f,c7,k,k,l,c7,k,k,k,c9,j,k,k,c9,j,k,k,c9,j,k,j,cb,i,k,j,cb,i,k,i,cd,h,k,i,cd,h,k,i,cd,h,k,f,1,1,cf,4,1,b,k,c,ck,1,7,8,k,b,cu,7,k,b,cu,7,k,b,cu,7,k,a,cw,6,k,b,cu,7,k,b,cu,7,k,b,cu,7,k,c,cs,8,k,e,cl,1,1,b,k,e,cl,d,k,d,cn,c,k,d,cn,c,k,d,cn,c,k,c,cp,b,k,c,cp,b,k,c,cp,b,k,c,cp,b,k,b,cr,a,k,b,cr,a,k,2,1,8,cr,a,q,4,ct,9,r,3,ct,9,r,3,ct,9,r,3,ct,9,s,1,cv,8,r,2,cx,6,r,2,cx,6,r,2,cy,5,q,3,cx,6,k,2,1,5,cy,6,k,8,cx,7,k,8,cx,7,k,8,cx,7,k,7,cz,6,k,7,cz,6,k,7,cz,6,k,7,cz,6,k,7,cz,6,k,7,cz,6,k,6,d1,5,k,6,d1,5,k,6,d1,5,k,5,d2,5,k,2,d5,5,k,1,d6,5,k,1,d7,4,k,1,d7,4,ds,4,k,1,d8,3,k,1,dv,1,dv,2,du,5,dr,4,ds,4,ds,4,ds,4,ds,4,ds,4,d5,3,k,4,d5,3,k,4,d5,3,k,4,d5,3,k,4,d5,3,k,4,d5,3,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,d7,2,k,3,dt,3,dt,3,dt,3,dt,3,dt,3,dt,1,1iw,3,dt,3,dt,3,dt,3,dt,3,k,1,d8,3,k,4,d5,3,k,4,d5,3,k,4,d5,3,k,4,d5,3,k,5,d3,4,k,5,d3,4,k,5,d3,4,k,5,d3,4,k,5,d3,4,k,5,d4,3,k,5,dr,5,dr,6,dq,5,dr,4,ds,4,ds,4,ds,3,dt,4,ds,4,d2,2,1,3,k,4,d2,6,k,5,d1,6,k,7,cz,6,k,7,cz,6,k,8,cx,7,k,8,cx,7,k,8,cx,7,k,8,cx,7,k,9,cv,8,k,9,cv,8,k,9,cv,8,k,9,cv,8,k,9,cv,8,k,a,ct,9,k,a,ct,9,k,a,ct,9,k,a,ct,9,k,b,cr,a,k,a,cs,a,k,b,cr,a,k,b,cq,b,k,c,cp,3,1,7,k,c,cp,1,5,5,k,c,cp,1,5,5,k,d,cn,1,7,4,k,d,cn,2,5,5,k,d,cn,2,5,5,k,e,cl,5,1,7,k,e,cl,d,k,e,cl,d,k,e,cl,d,k,f,cj,e,k,f,cj,e,k,f,cj,e,k,g,ch,f,k,g,ch,f,k,h,cf,g,k,h,cf,g,k,h,cf,g,k,i,cd,h,k,i,cd,h,k,3,1,e,cd,h,r,c,cb,i,s,b,cb,i,s,c,ca,i,s,c,ca,i,t,b,cb,h,s,d,c9,i,s,d,c9,i,s,e,c6,k,r,f,c5,l,k,3,1,i,c5,l,k,n,c3,m,k,n,c3,m,k,o,c1,n,k,o,c1,n,k,p,bz,o,k,p,bz,o,k,q,bx,p,k,q,bx,p,k,q,bx,p,k,b,1,f,bv,l,1,4,k,8,7,c,bv,j,5,2,k,7,9,c,bt,k,5,2,k,7,9,c,bt,j,7,1,k,7,9,d,br,l,5,2,k,6,b,c,bt,j,5,2,k,7,9,e,bt,k,1,4,k,7,9,f,bs,p,k,7,9,f,bs,p,k,8,7,h,bs,o,k,b,1,k,br,p,k,x,bq,p,k,x,bq,p,k,y,bo,q,k,y,bh,3,1,t,k,z,bf,y,k,10,bd,z,k,10,bd,z,k,11,bb,10,k,11,bb,10,k,3,1,y,b9,11,r,o,1,7,b7,t,1,8,s,k,7,4,b7,r,5,6,s,j,9,4,b5,s,5,6,s,j,9,4,b5,r,7,5,t,i,9,5,b3,t,5,6,s,i,b,5,b1,u,5,6,s,j,9,6,b1,w,1,8,s,j,9,7,az,16,r,k,9,8,ax,8,1,y,k,3,1,o,7,9,ax,6,5,w,k,v,1,d,av,7,5,w,k,1a,at,7,7,v,k,1a,at,8,5,w,k,1b,ar,9,5,w,k,1c,ap,c,1,y,k,1d,an,1c,k,1d,an,1c,k,1e,al,1d,k,1f,aj,1e,k,1g,ah,1f,k,1g,ah,1f,k,1h,ag,1f,k,a,1,17,af,1f,k,7,7,15,ae,1f,k,6,9,12,ah,1e,k,6,9,11,ah,1f,k,6,9,i,1,i,ah,1f,k,5,b,f,5,g,ah,1f,k,6,9,g,5,f,ah,y,1,h,k,6,9,f,7,f,a9,3,1,y,7,e,k,6,9,g,5,g,a8,12,9,d,k,7,7,h,5,g,a8,12,9,d,k,a,1,m,1,j,7,2,9x,13,9,d,k,1k,1,6,9v,13,b,c,k,1s,9t,15,9,d,k,1t,9r,16,9,d,k,1u,9p,17,9,d,k,1v,9n,19,7,e,k,1w,9l,1d,1,h,k,1x,9j,1w,k,1y,9h,1x,k,1z,9f,1y,k,20,9d,1z,k,21,9e,h,1,1f,k,o,1,1d,9e,d,7,1c,k,l,7,1b,9d,c,9,1b,k,k,9,1b,9c,c,9,14,1,6,k,k,9,1c,9c,b,9,11,7,3,k,k,9,1d,9a,b,b,z,9,2,k,j,b,1d,8z,1,9,c,9,10,9,2,k,k,9,1f,8x,2,9,c,9,10,9,2,k,k,9,1g,8v,4,7,d,9,z,b,1,k,3,1,g,9,u,1,m,8t,8,1,h,7,11,9,2,k,1,5,f,7,s,7,k,8r,u,1,14,9,2,k,1,5,i,1,u,9,k,8p,20,9,2,r,1c,9,m,8l,23,7,3,k,1,5,1d,9,n,8j,27,1,6,k,1,5,1c,b,n,8h,2f,k,3,1,1f,9,p,8f,2g,k,1j,9,q,8d,2h,k,1j,9,p,8c,2j,k,1k,7,r,8a,2k,k,1n,1,u,89,1y,1,m,k,2i,88,1w,7,j,k,2j,85,1x,9,i,k,2m,1,3,7x,1y,9,i,k,2r,7v,1z,9,i,k,2t,7r,20,b,h,k,2u,7p,15,1,w,9,i,k,2v,7n,14,5,u,9,i,k,20,1,w,7l,14,5,u,9,i,k,1x,7,u,7j,14,7,u,7,j,k,1w,9,v,7h,15,5,y,1,m,k,17,1,o,9,w,7b,2,1,17,5,1l,k,15,5,m,9,y,77,1e,1,1n,k,a,1,u,5,l,b,y,75,33,k,7,7,q,7,l,9,11,71,r,1,2d,k,6,9,q,5,m,9,13,6x,q,7,2a,k,6,9,q,5,m,9,14,6v,q,9,29,k,6,9,s,1,p,7,17,6r,s,9,29,k,5,b,1k,1,1c,6n,u,9,29,k,6,9,2z,6l,u,b,28,k,6,9,30,6i,x,9,29,k,6,9,32,6e,z,9,29,k,7,7,2f,1,q,69,11,9,1l,1,n,k,a,1,2f,7,p,66,13,7,1j,7,k,k,2p,9,p,65,16,1,1l,9,j,k,2p,9,r,63,2s,9,j,k,2p,9,t,60,2t,9,j,k,2o,b,u,5r,3,1,2v,b,i,k,2p,9,y,5l,33,9,j,k,2p,9,10,5h,35,9,j,k,2p,9,12,5d,37,9,j,k,2q,7,15,59,3a,7,k,k,2t,1,1b,53,3g,1,n,k,47,4z,x,1,38,k,m,1,31,1,k,4u,x,7,35,k,j,7,1k,1,1a,7,h,4s,y,9,34,k,i,9,1g,7,16,9,f,4q,11,9,1x,1,16,k,i,9,q,1,o,9,15,9,g,5,4,4d,14,9,1v,5,14,k,i,9,n,7,l,9,15,9,g,5,6,49,15,b,1u,5,14,k,h,b,l,9,k,9,14,b,h,1,b,44,18,9,1u,7,13,k,i,9,m,9,j,b,14,9,y,40,18,9,1v,5,u,1,9,k,i,9,m,9,k,9,15,9,11,3y,17,9,1v,5,r,7,6,k,i,9,l,b,j,9,15,9,15,3h,3,9,19,7,16,1,r,1,s,9,5,k,j,7,n,9,k,9,16,7,19,3b,6,9,1c,1,16,7,1h,9,5,k,2,1,j,1,q,9,l,7,1a,1,1g,33,a,9,2i,9,1g,9,5,q,17,9,o,1,2z,2t,g,7,1w,1,m,9,1f,b,4,r,17,7,3o,1,4,2l,n,1,k,1,1b,7,j,9,1g,9,5,r,1a,1,3p,5,8,29,1c,5,18,9,h,b,1f,9,5,r,50,5,d,22,1e,5,18,9,i,9,1g,9,5,s,4y,7,d,1p,7,5,1d,7,17,9,i,9,1h,7,6,r,50,5,e,9,a,v,k,1,1g,5,17,b,h,9,1k,1,9,r,50,5,e,9,j,9,2e,5,18,9,j,7,1v,r,52,1,h,7,l,7,2h,1,1a,9,m,1,1y,3v6',nmDec=r=>{const a=new Uint8Array(250000);let p=0,v=0;for(const x of r.split(',')){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return a};
const MS=1000,XMIN=NMAP?0:-440/* ١٧ ديسمبر: الخريطة كبرت يسار ٤٤٠ (قطع اليسار الثمان) — الإحداثيات القديمة ما تغيرت، والعرض للاعب X+٤٤٠ */,DX=v=>Math.round(v)-(document.documentElement.classList.contains('tall')?XMIN:0),KID=1,REG=100,AF=(MS/600)*(MS/600)*.6,FSC=MS/300,CAF=6;/* ١٤ ديسمبر ليلاً: ٨٠٠←٢٠٠٠ (×٢٫٥) *//* ١٤ ديسمبر مساءً: ٣٦٠٠←٨٠٠ (×٢/٩) لسيرفر ٥٠٠–١٠٠٠ لاعب *//* ١٤ ديسمبر عصراً: ٢٤٠٠←٣٦٠٠ (×١٫٥) *//* ١٤ ديسمبر ظهراً: ١٢٠٠←٢٤٠٠ (كل مكان ×٢)، والمدن الوهمية بنفس عددها القديم (CAF) عشان تتباعد *//* ١٤ ديسمبر: الخريطة كبرت ٦٠٠←١٢٠٠ (كل مكان قديم ×٢+٣٨) */
const DET0=14,DETV=()=>document.documentElement.classList.contains('tall')?4.2:DET0/* ١٧ ديسمبر: بالطول أقصى زوم ٨، فالبرابرة والموارد تطلع بأشكالها من ٤٫٢ مثل القلاع */,MID=3,CDET=5,WVMIN=2;let WVFX=0;/* ١٦ ديسمبر: فيديوهات الماء تشتغل من زوم WVMIN (أبعد) */
/* ١٥ ديسمبر: ظهور القلاع بالتدريج — بين زوم CF0 و CF1 القلعة تطلع وتكبر شوي شوي، والأيقونة البعيدة تختفي بنفس الوقت */
/* ١٨ ديسمبر: التبعيد بثلاث مراحل مثل لعبة الثلج — قريب (≥ZN) تفاصيل كاملة، وسط (ZF–ZN) أرض مسطحة من تصميمه + أيقونات برقم المستوى، بعيد (<ZF) بس القلاع والحصون وقلعة الظلام + حدود المملكة والمناطق المظللة برا */
const ZN=3.6,ZF=2.2;let FLA=0,FAR=0;
/* ١٨ ديسمبر: الممالك اللي جنبنا (مثل المقاطعات بلعبة الثلج) — ٨ ممالك حول مملكتنا، بينها ممر غامق، وداخلها سحاب لين تنفتح */
const NG=0/* ١٨ ديسمبر ١١:٥٨: الممالك ملاصقة بخط أصفر واحد (بدون ممر غامق) */,NBR=[[-1,-1,2],[0,-1,3],[1,-1,4],[-1,0,5],[1,0,6],[-1,1,7],[0,1,8],[1,1,9]],kRect=(i,j)=>{const w=MS-XMIN;return [XMIN+i*(w+NG),j*(MS+NG),XMIN+i*(w+NG)+w,j*(MS+NG)+MS]},kAt=(x,y)=>{if(x>=XMIN&&x<=MS&&y>=0&&y<=MS)return KID;for(const [i,j,n] of NBR){const [a,b,c,d]=kRect(i,j);if(x>=a&&x<=c&&y>=b&&y<=d)return n}return 0};const smz=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
const CF0=3.8,CF1=4.2;const MF0=1.7,MF1=2.4;const mfA=s=>{const t=Math.min(1,Math.max(0,(s-MF0)/(MF1-MF0)));return t*t*(3-2*t)};/* قلعتي: تصغر مع الكاميرا لين زوم MF1، بعدها تختفي بالتدريج وتطلع القلعة الخضراء الصغيرة *//* ١٦ ديسمبر: القلعة تصغر عادي مع الكاميرا، وتتحول لقلعة رمادية بس لما تبعد أكثر */let CFA=1;const cfA=s=>mfA(s);/* ١٧ ديسمبر ١١:٤٣ م: بطلبه قلاع الكل تطلع بصورتها الكاملة من نفس زوم قلعتي (كانت تتحول لأيقونة من ٤٫٢)، وحجمها حسب مستواها */               /* حدود الزوم: تفاصيل / أيقونات / بعيد */
let cv,ctx,W=0,H=0,dpr=1,cam={x:0,y:0,s:40},civ,lv=1,on=false,need=true,raf=0,hits=[],P=null,mmCv,mmBg;
let filt={ally:true,exp:false,res:true,mark:false,bar:true,elite:true},fpOpen=true;
const TL=()=>document.documentElement.classList.contains('tall');
/* ١٥ ديسمبر: حجم القلاع ×٣ بالطول (طلبه) */
const SPC=()=>TL()?40:3.2;/* ١٧ ديسمبر ١١:٣٣ م: بطلبه ٤٠ بين كل شي (بأرقام الإحداثيات X/Y = ١٠ كيلو بفقاعة المسافة) — الموارد والبرابرة والقلاع الوهمية *//* ١٧ ديسمبر ١١:٣٠ م: بطلبه بين كل مورد/برابرة والثاني ٥ كيلو (الكيلو = ٤ وحدات) عشان ما يركبون على بعض */
const CSZ=()=>TL()?3:1,OSZ=()=>TL()?2.8:1,RSZ=()=>TL()?4.5:1;/* ١٧ ديسمبر ١١ م: بطلبه صارت بحجم الشجر بالخريطة (~١٤ وحدة عرض): البرابرة ×٢٫٨ والموارد ×٤٫٥ *//* ١٧ ديسمبر: الموارد والبرابرة بالطول كانت صغيرة مرة جنب القلاع (القلاع ×٣) — صارت ×٢٫٢ */
let MKS=null;const mks=()=>{if(!MKS){try{MKS=JSON.parse(localStorage.getItem('sahra_marks')||'[]')}catch(e){MKS=[]}}return MKS},mksSave=()=>{try{localStorage.setItem('sahra_marks',JSON.stringify(MKS))}catch(e){}};
const IMG={};
/* GMV يزيد لما تكتمل صورة من صور الخريطة (gm*) عشان الأرض تنعاد على طول بدل ما تنتظر تحريك الكاميرا */
let GMV=0;function img(src){let i=IMG[src];if(!i){i=new Image();i.onload=()=>{need=true;if(src.startsWith('gm')){GMV++;if(src.startsWith('gm_3'))try{buildMini()}catch(e){}}};i.src=src;IMG[src]=i}return i}
const ready=i=>i.complete&&i.naturalWidth>0;
function rng(seed){let s=seed>>>0||1;return()=>(s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296}
function hsh(x,y,k=0){let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(k,2246822519);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296}
const AR=n=>String(n);

/* ---------- حفظ ---------- */
/* مناطق الحضارات: ٥ بحيرات كبيرة على شكل نجمة حول نص الخريطة (النص للقصر الكبير). مكان البحيرة = نص القطعة (الخانة ٨٠×٨٠) */
const ZCELL={ar:[3,1],fr:[5,2],es:[5,5],mn:[1,5],vk:[1,2]},ZONE={};for(const k in ZCELL)ZONE[k]=[ZCELL[k][0]*133.33+99.35,ZCELL[k][1]*133.33+99.5];
/* قصر الملوك بنص النجمة (تصميمه palace.webp) */
const PALX=NMAP?486:245,PALY=NMAP?478:550/* ١٨ ديسمبر: انتقلت جنب منعطف النهر (كانت ٥٠٠،٥٠٠) */,PHW=24,PALO={k:'pal',x:PALX,y:PALY},THW=12,THRC=[]/* ١٦ ديسمبر: العروش الخمسة (عرب/فرنسيين/إسبان/مغول/فايكنج) انشالت — يظل قصر الملوك بس */,
 /* القلاع الصغيرة الخمس حول قلعة الظلام (ربع حجمها) وفقاعة الحماية تغطيهم كلهم */
 TWH=PHW/2,TWR_R=PHW*3,TWR=[],/* القلاع الصغيرة انلغت ١٤ ديسمبر */DOMER=TWR_R+TWH*2.2,
 nearPal=(x,y,d)=>Math.hypot(x-PALX,y-PALY)<d||THRC.some(c=>Math.hypot(x-ZONE[c][0],y-ZONE[c][1])<d*THW/PHW)||TWR.some(t=>Math.hypot(x-t[0],y-t[1])<d*TWH/PHW),
 ovU=(x,y,cx,cy,hw,p)=>{const dx=(x-cx)/(hw+1+p),dy=y-cy,dn=dy<0?dy/(1.35*hw+p):dy/(.55*hw+p);return dx*dx+dn*dn<1},
 palUnder=(x,y,p=0)=>ovU(x,y,PALX,PALY,PHW,p)||THRC.some(c=>ovU(x,y,ZONE[c][0],ZONE[c][1],THW,p))||TWR.some(t=>ovU(x,y,t[0],t[1],TWH,p));
function loadMap(){let p=null;try{p=JSON.parse(localStorage.getItem('sahra_map')||'null')}catch(e){}
 /* الخريطة كبرت: الأماكن القديمة ×٢+٣٨ (مرة وحدة) */
 if(p&&!p.w2){const f=v=>Math.round(v*2+38);if(p.home)p.home=[f(p.home[0]),f(p.home[1])];if(Array.isArray(p.exp))p.exp=p.exp.map(r=>r.map(f));p.w2=1;try{localStorage.setItem('sahra_map',JSON.stringify(p))}catch(e){}
  try{const M=JSON.parse(localStorage.getItem('sahra_marks')||'[]');if(Array.isArray(M)&&M.length){M.forEach(m=>{if(m&&m.x!=null){m.x=f(m.x);m.y=f(m.y)}});localStorage.setItem('sahra_marks',JSON.stringify(M))}}catch(e){}}
 /* ١٤ ديسمبر ظهراً: كبرت مرة ثانية ١٢٠٠←٢٤٠٠ (×٢، مرة وحدة) */
 if(p&&!p.w3){const f=v=>Math.round(v*2);if(p.home)p.home=[f(p.home[0]),f(p.home[1])];if(Array.isArray(p.exp))p.exp=p.exp.map(r=>r.map(f));p.w3=1;try{localStorage.setItem('sahra_map',JSON.stringify(p))}catch(e){}
  try{const M=JSON.parse(localStorage.getItem('sahra_marks')||'[]');if(Array.isArray(M)&&M.length){M.forEach(m=>{if(m&&m.x!=null){m.x=f(m.x);m.y=f(m.y)}});localStorage.setItem('sahra_marks',JSON.stringify(M))}}catch(e){}}
 /* ١٤ ديسمبر عصراً: ٢٤٠٠←٣٦٠٠ (×١٫٥، مرة وحدة) */
 if(p&&!p.w4){const f=v=>Math.round(v*1.5);if(p.home)p.home=[f(p.home[0]),f(p.home[1])];if(Array.isArray(p.exp))p.exp=p.exp.map(r=>r.map(f));p.w4=1;try{localStorage.setItem('sahra_map',JSON.stringify(p))}catch(e){}
  try{const M=JSON.parse(localStorage.getItem('sahra_marks')||'[]');if(Array.isArray(M)&&M.length){M.forEach(m=>{if(m&&m.x!=null){m.x=f(m.x);m.y=f(m.y)}});localStorage.setItem('sahra_marks',JSON.stringify(M))}}catch(e){}}
 /* ١٤ ديسمبر مساءً: صغرت ٣٦٠٠←٨٠٠ (×٢/٩، مرة وحدة) */
 if(p&&!p.w5){const f=v=>Math.round(v*2/9);if(p.home)p.home=[f(p.home[0]),f(p.home[1])];if(Array.isArray(p.exp))p.exp=p.exp.map(r=>r.map(f));p.w5=1;try{localStorage.setItem('sahra_map',JSON.stringify(p))}catch(e){}
  try{const M=JSON.parse(localStorage.getItem('sahra_marks')||'[]');if(Array.isArray(M)&&M.length){M.forEach(m=>{if(m&&m.x!=null){m.x=f(m.x);m.y=f(m.y)}});localStorage.setItem('sahra_marks',JSON.stringify(M))}}catch(e){}}
 /* ١٤ ديسمبر ليلاً: كبرت ٨٠٠←٢٠٠٠ (×٢٫٥، مرة وحدة) */
 if(p&&p.w5&&!p.w6){const f=v=>Math.round(v*2.5);if(p.home)p.home=[f(p.home[0]),f(p.home[1])];if(Array.isArray(p.exp))p.exp=p.exp.map(r=>r.map(f));p.w6=1;try{localStorage.setItem('sahra_map',JSON.stringify(p))}catch(e){}
  try{const M=JSON.parse(localStorage.getItem('sahra_marks')||'[]');if(Array.isArray(M)&&M.length){M.forEach(m=>{if(m&&m.x!=null){m.x=f(m.x);m.y=f(m.y)}});localStorage.setItem('sahra_marks',JSON.stringify(M))}}catch(e){}}
 if(p&&p.w6&&!p.w7){const f=v=>Math.round(v*.5);if(p.home)p.home=[f(p.home[0]),f(p.home[1])];if(Array.isArray(p.exp))p.exp=p.exp.map(r=>r.map(f));p.w7=1;try{localStorage.setItem('sahra_map',JSON.stringify(p))}catch(e){}
  try{const M=JSON.parse(localStorage.getItem('sahra_marks')||'[]');if(Array.isArray(M)&&M.length){M.forEach(m=>{if(m&&m.x!=null){m.x=f(m.x);m.y=f(m.y)}});localStorage.setItem('sahra_marks',JSON.stringify(M))}}catch(e){}}/* ١٥ ديسمبر: ٢٠٠٠←١٠٠٠ (×٠٫٥) سيرفر ٥٠٠ لاعب */
 return p}
function saveMap(){try{localStorage.setItem('sahra_map',JSON.stringify(P))}catch(e){}}

/* ---------- اللاعبين الحقيقيين (مكان كل لاعب يحجزه السيرفر الحارس) ---------- */
const SRV='https://arsh-server.fakkha2026.workers.dev';
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let REAL=[],realAt=0,realKey='',homeOk=false,realBusy=false,INV={tpA:0,tpR:0},TPG=null;
const TP_PRICE={adv:1500,rnd:500};
let TPFX=null,ME_A=1;
/* النقل المتقدم: دايرة تسحبها بيدك، خضرا = متاح، حمرا = مو متاح */
const snap=v=>Math.floor(v/10)*10+5;
function tpOk(x,y){if(x<(TL()?XMIN:0)+10||y<10||x>MS-10||y>MS-10)return false;if(TL()&&!palWar()?Math.hypot(x-PALX,y-PALY)<DOMER+6:nearPal(x,y,40))return false;if(Math.hypot(x-WD.me.x,y-WD.me.y)<6)return false;if(TL()&&GMON&&GTON===2?gmBox(x,y):lmHit(x,y,TL()?CSZ()*6.5:3))return false;/* ١٦ ديسمبر: نتحقق من مساحة القلعة نفسها بس (مثل السيرفر) */if(mtHit(x,y,4))return false;
 if(WD.cities.some(c=>Math.hypot(x-c.x,y-c.y)<(TL()?(c.real?35:CSZ()*10):6.5)))return false;if(WD.bars.some(c=>!c.dead&&Math.hypot(x-c.x,y-c.y)<3.5))return false;if(WD.res.some(c=>Math.hypot(x-c.x,y-c.y)<3.5))return false;
 return explored(x,y)>=.4}
function tpSet(x,y){TPG={x:snap(Math.max((TL()?XMIN:0)+5,Math.min(MS-5,x))),y:snap(Math.max(5,Math.min(MS-5,y)))};TPG.ok=tpOk(TPG.x,TPG.y);tpBar();need=true}
function tpBar(){let b=$('tpbar');if(!TPG){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='tpbar';$('map').appendChild(b);b.onclick=async e=>{const t=e.target.closest('[data-tb]');if(!t)return;
  if(t.dataset.tb==='no'){TPG=null;tpBar();need=true;return}if(!TPG||!TPG.ok)return;t.disabled=true;const g={...TPG};const ok=await tele('adv',g.x,g.y);if(ok){TPG=null;tpBar()}else t.disabled=false;need=true}}
 const n=INV.tpA|0;b.innerHTML=`<div class="tpi"><b>📍 X:${DX(TPG.x)} Y:${TPG.y}</b><small class="${TPG.ok?'g':'r'}">${TPG.ok?'✅ مكان متاح — اسحب الدايرة لو تبي تغيّر':'⛔ مو متاح — اسحب الدايرة لمكان ثاني'}</small></div>
  <button class="bt blue" data-tb="go" ${TPG.ok?'':'disabled'}>انقل ${n>0?`<small>(عندك ${n})</small>`:`<small>${TP_PRICE.adv.toLocaleString('en')} 💎</small>`}</button><button class="bt" data-tb="no">✕</button>`}
async function srv(path,body){const u=window.firebase&&firebase.auth&&firebase.auth().currentUser;if(!u)throw new Error('ما فيه اتصال');const t=await u.getIdToken();
 const r=await fetch(SRV+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify(body||{})});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.err||('خطأ '+r.status));return j}
function setHome(x,y){if(!P||(P.home[0]===x&&P.home[1]===y))return false;P.home=[x,y];P.exp=P.exp||[];P.exp.push([x-30,y-22,x+30,y+18]);saveMap();return true}
async function realSync(force){if(!P)P=loadMap();if(realBusy||!P)return false;if(!force&&Date.now()-realAt<60e3&&homeOk)return false;realBusy=true;let changed=false;
 try{const me=window.CloudSave&&CloudSave.uid&&CloudSave.uid();if(!me)return false;
  if(!homeOk){const j=await srv('/home',{x:P.home[0],y:P.home[1]});INV={tpA:j.tpA|0,tpR:j.tpR|0};if(setHome(j.x,j.y))changed=true;if((j.moved||j.comp)&&window.G&&G.toast)G.toast(j.comp?'📍 انتقلت مدينتك لمكان فاضي (كانت على مكان ممنوع) — وعطيناك 🎁 نقل متقدم مجاني تختار فيه مكانك':'📍 انتقلت مدينتك لأقرب مكان فاضي (كان فيه شجر أو صخور)');homeOk=true}
  const q=await firebase.firestore().collection('pub').where('x','>',0).limit(400).get(),now=Date.now();
  const L=[];q.forEach(d=>{const p=d.data();if(d.id===me||!(p.x&&p.x>XMIN&&p.y>0))return;L.push({uid:d.id,x:p.x,y:p.y,nm:String(p.nm||'حاكم').slice(0,20),civ:G.CIVS.some(c=>c.id===p.civ)?p.civ:'ar',lv:Math.max(1,Math.min(25,p.th|0||1)),pw:p.pw|0,sh:(p.sh|0)>now,al:p.al||'',an:p.an||'',aid:p.aid||'',vip:p.vip|0,sk:typeof p.sk==='string'?p.sk.slice(0,20):''})});
  L.sort((a,b)=>a.uid<b.uid?-1:1);const k=L.map(p=>p.uid+p.x+'_'+p.y+(p.sh?1:0)+p.aid+p.sk).join('|');if(k!==realKey){realKey=k;REAL=L;changed=true}realAt=now}
 catch(e){}finally{realBusy=false}return changed}

/* ---------- بناء العالم ---------- */
let WD=null,WFP=[];
function build(){
 MTL=null;PCL=null;
 const r=rng(4231),cities=[],bars=[],res=[],B=new Map();
 const key=(x,y)=>((x/20)|0)+','+((y/20)|0);
 const put=o=>{const k=key(o.x,o.y);if(!B.has(k))B.set(k,[]);B.get(k).push(o)};
 const free=(x,y,d)=>{if(x<(TL()?XMIN:0)+4||y<4||x>MS-4||y>MS-4)return false;if(nearPal(x,y,PHW+d+4)||Math.hypot(x-PALX,y-PALY)<DOMER+d+4||lmHit(x,y,Math.max(d*.5+1,CSZ()*6.5)))return false;const nn=Math.ceil(d/20);for(let a=-nn;a<=nn;a++)for(let b=-nn;b<=nn;b++){const L=B.get((((x/20)|0)+a)+','+(((y/20)|0)+b));if(L)for(const o of L)if(Math.hypot(o.x-x,o.y-y)<d)return false}
  if(Math.abs(x%REG)<3||Math.abs(x%REG)>REG-3||Math.abs(y%REG)<3||Math.abs(y%REG)>REG-3)return false;if(mtHit(x,y,d*.5+1.5))return false;return true};
 const H=P.home;const me={k:'me',x:H[0],y:H[1]};put(me);
 const reals=[];for(const p of REAL){if(Math.hypot(p.x-H[0],p.y-H[1])<4)continue;const o={k:'city',real:1,uid:p.uid,x:p.x,y:p.y,lv:p.lv,civ:p.civ,nm:p.nm,sh:p.sh,pw:p.pw,al:p.al,an:p.an,aid:p.aid,sk:p.sk};cities.push(o);put(o);reals.push(o)}
 const civs=['fr','es','mn','ar','vk'];
 const nm=()=>{const n=238400000+Math.floor(r()*99999);const t=r();return t<.45?'الحاكم'+n:t<.6?'حاكم'+n:t<.75?'Governor'+n:t<.88?'Vali'+n:'Gobernador'+n};
 const city=(x,y)=>{if(Math.hypot(x-H[0],y-H[1])<11)return;const lvv=2+Math.floor(r()*r()*9);const o={k:'city',x,y,lv:lvv,civ:civs[Math.floor(r()*5)],nm:nm(),sh:lvv<=6||r()<.4,pw:lvv*900+Math.floor(r()*2000)};cities.push(o);put(o)};
 for(let k=0;k<14;k++){for(let t=0;t<40;t++){const a=r()*6.283,d=7+r()*26,x=Math.round(H[0]+Math.cos(a)*d),y=Math.round(H[1]+Math.sin(a)*d*.8);if(free(x,y,TL()?SPC():6.5)&&!(TL()&&GMON&&GTON===2&&gmBox(x,y))){city(x,y);break}}}
 for(let k=0;k<420*CAF;k++){const x=Math.round(r()*MS),y=Math.round(r()*MS);if(free(x,y,TL()?SPC():7)&&!(TL()&&GMON&&GTON===2&&gmBox(x,y)))city(x,y)}
 if(reals.length){const kill=new Set();for(const rp of reals){let best=null,bd=1e9;for(const c of cities){if(c.real||kill.has(c))continue;const d=Math.hypot(c.x-rp.x,c.y-rp.y);if(d<bd){bd=d;best=c}}if(best)kill.add(best)}
  cities.splice(0,cities.length,...cities.filter(c=>!kill.has(c)));for(const [kk,LL] of B)B.set(kk,LL.filter(o=>!kill.has(o)))}
 for(let k=0;k<2600*AF;k++){const x=Math.round(r()*MS),y=Math.round(r()*MS);if(!free(x,y,SPC())||Math.hypot(x-H[0],y-H[1])<7)continue;
  if(r()<.5){const d=Math.hypot(x-H[0],y-H[1]);const l=Math.max(1,Math.min(25,Math.round(1+d/14+r()*3)));const o={k:'bar',x,y,lv:l};if(((x*73856093^y*19349663)>>>0)%8===0)o.f=1;bars.push(o);put(o)}
  else{const t=['food','wood','stone','gold'][Math.floor(r()*r()*4)];const l=1+Math.floor(r()*r()*4);const o={k:'res',x,y,t,lv:l,amt:(l*20000+Math.floor(r()*8000))};res.push(o);put(o)}}
 /* ١٧ ديسمبر: الجزء الجديد يسار — مدن وهمية وبرابرة وموارد بنفس الكثافة (بعشوائية مستقلة عشان الباقي ما يتغير) */
 if(TL()){const r2=rng(5151),W2=-XMIN;for(let k=0;k<420*CAF*W2/MS;k++){const x=Math.round(XMIN+r2()*W2),y=Math.round(r2()*MS);if(free(x,y,SPC())&&!(GMON&&GTON===2&&gmBox(x,y)))city(x,y)}
  for(let k=0;k<2600*AF*W2/MS;k++){const x=Math.round(XMIN+r2()*W2),y=Math.round(r2()*MS);if(!free(x,y,SPC())||Math.hypot(x-H[0],y-H[1])<7)continue;
   if(r2()<.5){const d=Math.hypot(x-H[0],y-H[1]);const l=Math.max(1,Math.min(25,Math.round(1+d/14+r2()*3)));const o={k:'bar',x,y,lv:l};if(((x*73856093^y*19349663)>>>0)%8===0)o.f=1;bars.push(o);put(o)}
   else{const t=['food','wood','stone','gold'][Math.floor(r2()*r2()*4)];const l=1+Math.floor(r2()*r2()*4);const o={k:'res',x,y,t,lv:l,amt:(l*20000+Math.floor(r2()*8000))};res.push(o);put(o)}}}
 /* وحوش الظلام: ٤٠ لكل مستوى (١–٣٠) موزعة على الخريطة كلها */
 for(let lv=1;lv<=30;lv++)for(let n=0,t=0;n<40&&t<400;t++){const x=Math.round(20+r()*(MS-40)),y=Math.round(20+r()*(MS-40));if(!free(x,y,4.5)||Math.hypot(x-H[0],y-H[1])<10)continue;n++/* وحوش الظلام انلغت */}
 /* ما تركب صورتين على بعض: نشيل الموارد والبرابرة والمدن الوهمية اللي تحت صورة أي قلعة (حسب حجمها ومظهرها) */
 const fpHW=o=>{const mine=o.k==='me',l=Math.min(30,(mine?lv:o.lv)||1),st=l>=26?4:1,skS=mine?!!(window.City&&City.skinSrc&&City.skinSrc()):!!(o.sk&&window.City&&City.skinSrcOf&&City.skinSrcOf(o.sk)),cv2=mine?(civ&&civ.id)||'fr':o.civ;
  return CSZ()*(3.4+l*.14)*(mine||skS?1.2:1)*(skS?1.4:st===4?(cv2==='vk'?1.26:1.4):1)/2};
 const under=(c,hw,o)=>{const dx=(o.x-c.x)/(hw+1.2),dy=o.y-c.y,dn=dy<0?dy/(1.3*hw+1):dy/(.45*hw+1.3);return dx*dx+dn*dn<1};
 /* ١٥ ديسمبر: كل قلعة حولها مساحة فاضية (قد القلعة من كل جهة) — ما ينحط جنبها مورد ولا برابرة ولا مدينة وهمية */
 {const big=[me,...cities.filter(c=>c.real)].map(c=>[c,fpHW(c)]).concat([[PALO,PHW]]),dead=new Set(),near2=(c,R,fn)=>{const n=Math.ceil(R/20);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const LL=B.get((((c.x/20)|0)+a)+','+(((c.y/20)|0)+b));if(LL)for(const o of LL)fn(o)}};
  const clr=[...big.filter(([c])=>c!==PALO),...cities.filter(c=>!c.real).map(c=>[c,fpHW(c)])];
  for(const [c,hw] of clr){if(dead.has(c))continue;const R=hw*3+2;near2(c,R+8,o=>{if(o===c||o.k==='me'||(o.k==='city'&&o.real)||dead.has(o))return;const rr2=o.k==='city'?R+fpHW(o):R;if(Math.hypot(o.x-c.x,(o.y-c.y)*1.15)<rr2)dead.add(o)})}
  for(const [c,hw] of big){if(c!==PALO)continue;near2(c,1.3*hw+3,o=>{if(o===c||o.k==='me'||(o.k==='city'&&o.real))return;if(o.k==='city'){if(under(c,hw+fpHW(o)*.6,o))dead.add(o)}else if(under(c,hw,o))dead.add(o)})}
  if(dead.size){for(const [kk,LL] of B)B.set(kk,LL.filter(o=>!dead.has(o)));for(const A of [cities,bars,res])A.splice(0,A.length,...A.filter(o=>!dead.has(o)))}
  WFP=big}
 /* حدود المناطق (جروف طبيعية) */
 const lines=[],chunks=[],rr=rng(991),ns=(t,ph,f)=>Math.sin(t*f+ph)+.5*Math.sin(t*f*2.3+ph*1.7)+.25*Math.sin(t*f*5.1+ph*.3);
 for(let v=0;v<2;v++)for(let g=1;g<MS/REG;g++){
  const p1=rr()*9,p2=rr()*9,base=g*REG+(rr()-.5)*30;let cur=[];
  for(let t=-4;t<=MS+4;t+=2.5){const j=ns(t,p1,.016)*18+ns(t,p2,.05)*2.5,p=v?[t,base+j]:[base+j,t];
   const occ=(()=>{const [x,y]=p;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const LL=B.get((((x/20)|0)+a)+','+(((y/20)|0)+b));if(LL&&LL.some(o=>(o.k==='me'||o.k==='city')&&Math.hypot(o.x-x,o.y-y)<Math.max(o.k==='me'?12:7,(o.k==='me'||o.real)?fpHW(o)*1.4+3:0)))return true}return false})();
   const gap=occ||nearPal(p[0],p[1],PHW*1.5+4)||ns(t,p2+3,.035)>1.05||((t%REG)>REG/2-6&&(t%REG)<REG/2+6);
   if(gap){if(cur.length>2)lines.push(cur);cur=[]}else cur.push(p)}
  if(cur.length>2)lines.push(cur)}
 /* كتل جروف متفرقة */
 for(let k=0;k<150*AF;k++){let x=rr()*MS,y=rr()*MS;if(Math.hypot(x-H[0],y-H[1])<26)continue;{let bad=false;for(let a=-1;a<=1&&!bad;a++)for(let b=-1;b<=1;b++){const LL=B.get((((x/20)|0)+a)+','+(((y/20)|0)+b));if(LL&&LL.some(o=>Math.hypot(o.x-x,o.y-y)<8)){bad=true;break}}if(bad)continue}if(WFP.some(([c,hw])=>under(c,hw+2,{x,y})))continue;  chunks.push({x,y,t:[0,1,2,2,0][Math.floor(rr()*5)],f:rr()<.5,z:.8+rr()*.5,b:rr()<.45})}
 {const dead=new Set();for(const Ln of lines)for(const [x,y] of Ln)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const kk=(((x/20)|0)+a)+','+(((y/20)|0)+b),LL=B.get(kk);if(!LL)continue;for(const o of LL)if((o.k==='bar'||o.k==='res')&&Math.hypot(o.x-x,o.y-y)<5.5)dead.add(o)}
  if(dead.size){for(const [kk,LL] of B)B.set(kk,LL.filter(o=>!dead.has(o)));bars.splice(0,bars.length,...bars.filter(o=>!dead.has(o)));res.splice(0,res.length,...res.filter(o=>!dead.has(o)))}}
 const rp=[];for(const Ln of lines){let acc=0;for(let i=1;i<Ln.length;i++){const [x0,y0]=Ln[i-1],[x1,y1]=Ln[i],d=Math.hypot(x1-x0,y1-y0);acc+=d;
   while(acc>=5.2){acc-=5.2;const f=1-acc/d,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,q=hsh(x*9|0,y*9|0,3);rp.push({x,y,t:q<.5?0:q<.8?1:2,f:(x1-x0)*(y1-y0)>0?q>.85:q<.85,z:.85+hsh(x*9|0,y*9|0,5)*.35});
    if(hsh(x*9|0,y*9|0,11)<.22)rp.push({x:x+(hsh(x*9|0,y*9|0,12)-.5)*3,y:y+3.2,pil:1,z:.35+hsh(x*9|0,y*9|0,13)*.25,f:q>.5});
    if(hsh(x*9|0,y*9|0,6)<.3){const s2=hsh(x*9|0,y*9|0,7)<.5?-1:1;rp.push({x:x+(y1-y0)/d*6*s2,y:y-(x1-x0)/d*6*s2+1,bush:Math.floor(hsh(x*9|0,y*9|0,8)*3),z:.8+q*.4})}}}}
 {const ok=o=>!WFP.some(([c,hw])=>under(c,hw+.8,o));rp.splice(0,rp.length,...rp.filter(ok))}
 WD={me,cities,bars,res,B,lines,chunks,rp};
 buildMask();buildMini();
}
const near=(x,y,d)=>{const out=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const L=WD.B.get((((x/20)|0)+a)+','+(((y/20)|0)+b));if(L)for(const o of L)if(Math.abs(o.x-x)<d&&Math.abs(o.y-y)<d)out.push(o)}return out};

/* ---------- المناطق المكتشفة والضباب ---------- */
let mask,maskD,cloud;
function explored(x,y){if(x<(TL()?XMIN:0)||y<0||x>=MS||y>=MS)return 0;if(TL())return 1;return maskD[((y/FSC)|0)*300+((x/FSC)|0)]/255}
function buildMask(){
 mask=document.createElement('canvas');mask.width=mask.height=300;const m=mask.getContext('2d'),id=m.createImageData(300,300);maskD=new Uint8ClampedArray(90000);
 const R=P.exp;
 /* المسافة لحافة المنطقة المكتشفة كلها (مو لحافة كل مستطيل لحاله) — قبل كانت تبقى خطوط وبقع سحاب بين المناطق المكتشفة اللي جنب بعض */
 const IN=new Uint8Array(90000);for(let py=0;py<300;py++)for(let px=0;px<300;px++){const x=px*FSC+FSC/2,y=py*FSC+FSC/2;for(const [x0,y0,x1,y1] of R)if(x>=x0&&x<=x1&&y>=y0&&y<=y1){IN[py*300+px]=1;break}}
 const dt=v=>{const D=new Float32Array(90000);for(let i=0;i<90000;i++)D[i]=IN[i]===v?1e6:0;const Q=1.4142;
  for(let y=0;y<300;y++)for(let x=0;x<300;x++){const i=y*300+x;let d=D[i];if(!d)continue;if(x)d=Math.min(d,D[i-1]+1);if(y){d=Math.min(d,D[i-300]+1);if(x)d=Math.min(d,D[i-301]+Q);if(x<299)d=Math.min(d,D[i-299]+Q)}D[i]=d}
  for(let y=299;y>=0;y--)for(let x=299;x>=0;x--){const i=y*300+x;let d=D[i];if(!d)continue;if(x<299)d=Math.min(d,D[i+1]+1);if(y<299){d=Math.min(d,D[i+300]+1);if(x<299)d=Math.min(d,D[i+301]+Q);if(x)d=Math.min(d,D[i+299]+Q)}D[i]=d}return D};
 const DI=dt(1),DO=dt(0);
 for(let py=0;py<300;py++)for(let px=0;px<300;px++){const i0=py*300+px,best=IN[i0]?Math.min(DI[i0]*FSC-1,99):-Math.min(DO[i0]*FSC-1,99);
  const n=(hsh(px,py,9)-.5)*2.2,a=Math.max(0,Math.min(1,(best+n+3)/6));const i=py*300+px;maskD[i]=a*255;id.data[i*4+3]=a*255}
 m.putImageData(id,0,0);
 cloud=document.createElement('canvas');cloud.width=cloud.height=512;const c=cloud.getContext('2d');c.fillStyle='#d9e6f2';c.fillRect(0,0,512,512);
 const r=rng(77),puff=(x,y,rr,col)=>{for(const ox of[-512,0,512])for(const oy of[-512,0,512]){const gr=c.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,rr);gr.addColorStop(0,col);gr.addColorStop(.6,col.replace(/[\d.]+\)$/,m=>(parseFloat(m)*.6)+')'));gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.beginPath();c.arc(x+ox,y+oy,rr,0,7);c.fill()}};
 for(let k=0;k<55;k++){const x=r()*512,y=r()*512,R=60+r()*80;puff(x+R*.2,y+R*.28,R*1.05,'rgba(160,186,218,.35)');puff(x,y,R,'rgba(244,248,253,.75)')}
 for(let k=0;k<160;k++){const x=r()*512,y=r()*512,R=16+r()*34;puff(x+R*.22,y+R*.3,R,'rgba(170,196,226,.3)');puff(x,y,R*.95,'rgba(255,255,255,.8)')}
}
/* الخريطة الصغيرة: بوضع المطوّر تعرض الخريطة الكبيرة كاملة (مع الجزء اليسار الجديد) من gm_3 */
const MMX=()=>TL()?XMIN:0,MMW=()=>Math.round(150*(MS-MMX())/MS);
function buildMini(){
 if(TL()){mmBg=document.createElement('canvas');mmBg.width=MMW();mmBg.height=150;const m=mmBg.getContext('2d'),nn=(window.NIGHTK&&NIGHTK()>=.5);let g=img(nn?(NMAP?'gm_3c.webp?v=2':'gm_3n.webp?v=2'):(NMAP?'gm_3c.webp?v=2':'gm_3.webp?v=2'));if(!ready(g))g=img(nn?(NMAP?'gm_3cs.webp?v=2':'gm_3ns.webp?v=2'):(NMAP?'gm_3cs.webp?v=2':'gm_3s.webp?v=2'));
  m.fillStyle='#6f9a4a';m.fillRect(0,0,mmBg.width,150);if(ready(g))m.drawImage(g,0,0,mmBg.width,150);else setTimeout(buildMini,500);
  if(mmCv&&mmCv.width!==mmBg.width)mmCv.width=mmBg.width;return}
 mmBg=document.createElement('canvas');mmBg.width=mmBg.height=150;const m=mmBg.getContext('2d'),k=150/MS;
 m.globalAlpha=.9;m.drawImage(mask,0,0,150,150);m.globalCompositeOperation='source-in';m.fillStyle='#6f9a4a';m.fillRect(0,0,150,150);
 m.globalCompositeOperation='destination-over';m.fillStyle='#2f3238';m.fillRect(0,0,150,150);m.globalCompositeOperation='source-over';m.globalAlpha=1;
 m.strokeStyle='rgba(210,170,120,.45)';m.lineWidth=1;for(const L of []){m.beginPath();L.forEach(([x,y],i)=>i?m.lineTo(x*k,y*k):m.moveTo(x*k,y*k));m.stroke()}
}

/* ---------- الرسم ---------- */
/* ---------- الرسم (منظور مائل) ---------- */
const TILT=(NMAP?52:34)*Math.PI/180/* ١٩ ديسمبر: ميلان الكاميرا مثل رايز (طلبه) بالخريطة الجديدة */,ST=Math.sin(TILT),CT=Math.cos(TILT);
let gcv,gctx,GW=0,GH=0,gd=1,PP=1000;
const SX=x=>(x-cam.x)*cam.s+GW/2,SY=y=>(y-cam.y)*cam.s+GH/2;     /* إحداثيات الأرض المسطحة */
function PJ(x,y){const u=(x-cam.x)*cam.s,v=(y-cam.y)*cam.s,k=PP/(PP-v*ST);return [W/2+u*k,H/2+v*CT*k,k]}   /* الشاشة */
function unPJ(X,Y){const dy=Y-H/2,v=dy*PP/(PP*CT+dy*ST),k=PP/(PP-v*ST);return [cam.x+(X-W/2)/k/cam.s,cam.y+v/cam.s]}
function view(pad=4){const s=cam.s;return [cam.x-GW/2/s-pad,cam.x+GW/2/s+pad,cam.y-GH/2/s-pad,cam.y+GH/2/s+pad]}
function gpat(im,size,tile){const p=gctx.createPattern(im,'repeat'),k=size/tile;p.setTransform(new DOMMatrix([k,0,0,k,SX(0)%size,SY(0)%size]));return p}
/* ١٦ ديسمبر: سحب من تصميم المطوّر تغطي حدود الخريطة (برّا الخريطة) — شريط على الأطراف الأربعة + زوايا + سحب مفردة */
const CLV='?v=1',CLI=()=>['cl_strip','cl_corner','cl_p1','cl_p2','cl_p3','cl_p4','cl_p5','cl_p6'].map(n=>img(n+'.webp'+CLV));
const CLP=(()=>{const r=rng(9191),o=[];for(let i=0;i<220;i++){const sd=i%4,t=-450+r()*(MS+900),d=70+r()*430,tx=XMIN-450+(t+450)*(MS-XMIN+900)/(MS+900),x=sd===0?tx:sd===1?MS+d:sd===2?tx:XMIN-d,y=sd===0?-d:sd===1?t:sd===2?MS+d:t;o.push([x,y,2+Math.floor(r()*6),110+r()*130,r()<.5])}return o})(),CLSH=(()=>{const r=rng(5151);return Array.from({length:32},()=>r()*190)})();
/* ١٦ ديسمبر: برّا الخريطة كله سحب كثيفة بدون فراغات (مثل ضباب الاستكشاف) */
function clBorder(c,s){const I=CLI(),[st,co]=I;
 c.save();c.fillStyle='#cbccce';c.beginPath();c.rect(SX(-5000),SY(-5000),(10000+MS)*s,(10000+MS)*s);c.rect(SX(XMIN),SY(MS),(MS-XMIN)*s,-MS*s);c.fill('evenodd');
 if(ready(st)){const L=260,T=L*st.height/st.width,IN=30;
  const edge=(cx,cy,rot,i)=>{c.save();c.translate(SX(cx),SY(cy));c.rotate(rot);if(i%2)c.scale(-1,1);c.drawImage(st,-L*s/2,-T*s/2,L*s,T*s);c.restore()};
  for(let rr=8;rr>=0;rr--){const off=rr*T*.45;for(let sd=0;sd<4;sd++){const sh=CLSH[(rr*4+sd)%32];let i=rr+sd;for(let t=(sd===0||sd===2?XMIN:0)-800;t<=MS+800;t+=190,i++){const u=t+sh;if(sd===0)edge(u,IN-T/2-off,0,i);else if(sd===1)edge(u,MS-IN+T/2+off,Math.PI,i);else if(sd===2)edge(XMIN+IN-T/2-off,u,-Math.PI/2,i);else edge(MS-IN+T/2+off,u,Math.PI/2,i)}}}}
 for(const [x,y,k,w,f] of CLP){const im=I[k];if(!ready(im))continue;const h=w*im.height/im.width;c.save();c.translate(SX(x),SY(y));if(f)c.scale(-1,1);c.drawImage(im,-w*s/2,-h*s/2,w*s,h*s);c.restore()}
 if(ready(co)){const w=380,h=w*co.height/co.width,IN=30;for(const [cx,cy,fx,fy] of [[XMIN,0,1,1],[MS,0,-1,1],[XMIN,MS,1,-1],[MS,MS,-1,-1]]){c.save();c.translate(SX(cx),SY(cy));c.scale(fx,fy);c.drawImage(co,(-.22*w+IN)*s,(-.22*h+IN)*s,w*s,h*s);c.restore()}}
 c.restore()}
function draw(){
 need=false;hits=[];const s=cam.s;FLA=TL()?smz((ZN-s)/.8):0;FAR=TL()?smz((ZF+.2-s)/.45):0;
 /* الأرض */
 /* الأداء: الأرض والضباب ما تنعاد إلا لو الكاميرا تحركت أو انكشفت منطقة */
 const g=img(TL()?'g_lt.webp?v=1':'ground3.webp'),tl={},gk=(TL()&&GTON===1?gtKey():'')+(TL()&&GTON===2?NGI().map(i=>ready(i)?1:0).join('')+(ready(img('gm_1.webp?v=1'))?'m':'')+(ready(img('gm_f.webp?v=1'))?'f':'')+(ready(img('gm_g.webp?v=1'))?'g':'')+Object.keys(NTS).map(t=>ready(gbImg(t))?1:0).join('')+(s>=3?'n':s>=1?'m':'f')+realAt:'')+GMV+'|'+cam.x+','+cam.y+','+s+','+GW+','+GH+','+gd+','+(ready(g)?1:0)+(TL()?','+(palWar()?1:0)+CLI().map(i=>ready(i)?1:0).join(''):'');
 if(gk!==GK||GM!==mask){GK=gk;GM=mask;
 const c=gctx;c.setTransform(gd,0,0,gd,0,0);c.fillStyle='#d9e6f2';c.fillRect(0,0,GW,GH);
 const x0=SX(TL()?XMIN:0),y0=SY(0),x1=SX(MS),y1=SY(MS);
 c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();
 const gtOn=TL()&&GTON===1;
 const gbOn=TL()&&GTON===2,gb=img('nt_g.webp?v=1');
 if(gtOn){gtDraw(c,s);c.fillStyle='rgba(0,0,0,0)'}else if(gbOn){if(!(GMON&&gmDraw(c,s)))ngDraw(c,s,gb);ntDraw(c,s);c.fillStyle='rgba(0,0,0,0)'}else if(TL()){c.fillStyle=ready(g)?gpat(g,s*26,1024):'#8fbf5a'}else if(ready(g)&&s>=2.2){c.fillStyle=gpat(g,s*40,1024)}else c.fillStyle='#c3c272';c.fillRect(0,0,GW,GH);
 if(FLA>0){const fm=img((NMAP?'gm_3c.webp?v=2':'gm_flat.webp?v=2'));if(ready(fm)){c.save();c.globalAlpha=FLA;c.imageSmoothingQuality='high';c.drawImage(fm,x0,y0,x1-x0,y1-y0);c.restore()}/* ١٨ ديسمبر ١١:٤٤: خطوط المعيّنات انشالت بطلبه */}
 if(gbOn&&s>=7&&0){const g2=img('g_lt.webp?v=1');if(ready(g2)){c.save();c.globalCompositeOperation='overlay';c.globalAlpha=Math.min(.55,(s-7)/20+.25);c.fillStyle=gpat(g2,s*26,1024);c.fillRect(0,0,GW,GH);c.restore()}c.fillStyle='rgba(0,0,0,0)'}
 if(TL()&&!gtOn&&!gbOn){heavySnow(c,s);c.save();c.globalCompositeOperation='multiply';c.fillStyle='#5b6fa8';c.fillRect(0,0,GW,GH);c.globalCompositeOperation='source-over';c.fillStyle='rgba(20,30,70,.18)';c.fillRect(0,0,GW,GH);c.restore()}else if(!TL())pcDraw(c,s);
 c.restore();
 if(TL()&&GTON===2){if(FLA<1){c.save();c.globalAlpha=1-FLA;clBorder(c,s);c.restore()}if(FLA>0)stBorder(c,s,FLA)}else{c.save();c.setLineDash([10,8]);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.strokeRect(x0-4,y0-4,x1-x0+8,y1-y0+8);c.restore()}
 if(!TL())fog(s);else FOGON=false;}
 if(!TL())pcWater();else gmWater();
 /* فوق الأرض */
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 terrDraw();lmFlat();
 const L=[];
 if(!TL())mountains(L);
 if(s>=MID)(TL()?snowScenery:scenery)(L);
 if(s>=MID||TL())objects(L);
 terrObjs(L);lmObjs(L);palObjs(L);twrObjs(L);L.push({y:-2e9,f:riverFx});domeObj(L);thrObjs(L);if(TL())markObjs(L);
 marches(L);scoutDraw(L);cartsDraw(L);
 L.sort((a,b)=>a.y-b.y);for(const d of L)d.f();
 if(TL()){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-atop';ctx.fillStyle='rgba(22,36,92,.16)';ctx.fillRect(0,0,cv.width,cv.height);ctx.restore()}
 if(s>=MID||TL())for(const f of labels)f();labels.length=0;

 homeArrow();
 tpFxStep();tpFxDraw();
 if(TPG&&!TPFX){const [X,Y,k]=PJ(TPG.x,TPG.y);if(k>0){const r=Math.max(22,cam.s*5.5*k),t=performance.now()/450,col=TPG.ok?'47,220,106':'235,64,52';ctx.save();ctx.globalAlpha=.32+.1*Math.sin(t);ctx.fillStyle=`rgb(${col})`;ctx.beginPath();ctx.ellipse(X,Y,r,r*.55,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=`rgb(${col})`;ctx.lineWidth=3;ctx.setLineDash([9,6]);ctx.lineDashOffset=-t*8;ctx.stroke();ctx.restore();
  ctx.save();ctx.fillStyle='#fff';ctx.strokeStyle=`rgb(${col})`;ctx.lineWidth=3;for(const [ax,ay,rot] of [[r+14,0,0],[-r-14,0,Math.PI],[0,-r*.55-12,-Math.PI/2],[0,r*.55+12,Math.PI/2]]){ctx.save();ctx.translate(X+ax,Y+ay);ctx.rotate(rot);ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-5,-7);ctx.lineTo(-5,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}ctx.restore();need=true}}
 if(s<MID){const mr=TL()?Math.min(1,Math.max(0,1-mfA(s)*2)):1;/* ١٦ ديسمبر: النقطة والتاج ما يطلعون لين تختفي قلعتي */if(mr>0){const [X,Y]=PJ(WD.me.x,WD.me.y);ctx.save();ctx.globalAlpha=mr;ctx.fillStyle='#2fdc6a';ctx.beginPath();ctx.arc(X,Y,4,0,7);ctx.fill();pin(X,Y-6,.8);ctx.restore();hits.push({o:WD.me,x:X,y:Y-20,r:26})}}
 hud();mini();
}

/* ===== أفكار الخريطة بالطول (للمطوّر) ===== */
function homeBubble(){const [X,Y,k]=PJ(WD.me.x,WD.me.y),m=44,top=150,bot=H-190;if(k>0&&X>-10&&X<W+10&&Y>40&&Y<H)return;
 const cx=W/2,cy=(top+bot)/2;let dx=X-cx,dy=Y-cy;if(!(k>0)){dx=(WD.me.x-cam.x);dy=(WD.me.y-cam.y)}
 const t=Math.min(Math.abs((W/2-m)/(dx||1e-6)),Math.abs(((bot-top)/2)/(dy||1e-6))),ax=cx+dx*t,ay=cy+dy*t,an=Math.atan2(dy,dx);
 const km=Math.max(1,Math.round(Math.hypot(WD.me.x-cam.x,WD.me.y-cam.y)/4)),r=27;
 ctx.save();ctx.translate(ax,ay);
 ctx.save();ctx.rotate(an);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(r+11,0);ctx.lineTo(r-2,-9);ctx.lineTo(r-2,9);ctx.closePath();ctx.fill();ctx.restore();
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(0,3,r+3,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r+3,0,7);ctx.fill();
 const g=ctx.createRadialGradient(-6,-8,3,0,0,r);g.addColorStop(0,'#62b6ff');g.addColorStop(1,'#1f5fb8');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
 const im=img('bt_city.webp');if(ready(im))ctx.drawImage(im,-17,-22,34,34);
 const tx=km+'km';ctx.font='900 12px Cairo,Tahoma,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='ltr';ctx.lineWidth=3;ctx.strokeStyle='#123b75';ctx.strokeText(tx,0,15);ctx.fillStyle='#fff';ctx.fillText(tx,0,15);
 ctx.restore();hits.push({o:{k:'home'},x:ax,y:ay,r:30})}
/* خطوط المناطق (مربعات مايلة) لما تبعّد */
function regLines(){const s=cam.s;if(s>=9)return;const a=Math.min(.75,(9-s)/4);ctx.save();ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineWidth=2.5;ctx.lineCap='round';ctx.shadowColor='rgba(30,60,110,.85)';ctx.shadowBlur=4;
 const D=REG,seg=(x0,y0,x1,y1)=>{const n=24;ctx.beginPath();for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n,[X,Y,k]=PJ(x,y);if(!(k>0))continue;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.stroke()};
 for(let c=-MS;c<=2*MS;c+=D){/* x+y=c */const p=[];for(const [x,y] of [[0,c],[c,0],[MS,c-MS],[c-MS,MS]])if(x>=0&&x<=MS&&y>=0&&y<=MS)p.push([x,y]);if(p.length>=2)seg(p[0][0],p[0][1],p[1][0],p[1][1]);
  /* x-y=c */const q=[];for(const [x,y] of [[0,-c],[c,0],[MS,MS-c],[MS+c,MS]])if(x>=0&&x<=MS&&y>=0&&y<=MS)q.push([x,y]);if(q.length>=2)seg(q[0][0],q[0][1],q[1][0],q[1][1])}
 ctx.restore()}
/* العلامات (النجمة) */
function markObjs(L){if(!filt.mark)return;const s=cam.s;for(const o of mks())L.push({y:o.y,f(){const [X,Y,k]=PJ(o.x,o.y);if(!(k>0))return;const z=Math.min(1.1,.5+s/18);
 ctx.save();ctx.translate(X,Y-18*z);ctx.scale(z,z);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,20,10,4,0,0,7);ctx.fill();ctx.fillStyle='#ffd23a';ctx.strokeStyle='#8a5a12';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<10;i++){const rr=i%2?7:16,an=-Math.PI/2+i*Math.PI/5;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 if(s>=4)labels.push(()=>plate(X,Y+10,o.nm||'علامة','#ffd23a',null,.75));hits.push({o:{k:'mark',ref:o},x:X,y:Y-18*z,r:20})}})}
function marksWin(){const el=$('mpop'),cx=Math.round(cam.x),cy=Math.round(cam.y),L=mks();el.style.width='min(320px,calc(92*var(--vw)))';el.oninput=null;
 el.innerHTML=`<div class="mpt"><div><b>⭐ المفضلة</b><small>الأماكن اللي حفظتها</small></div></div><div class="mfsr"><input id="mkn" maxlength="20" placeholder="اسم المكان" autocomplete="off"><button class="bt gold" data-k="add">⭐ احفظ X:${DX(cx)} Y:${cy}</button></div><div class="mlist">${L.length?L.map((o,i)=>`<div class="mpr"><span>⭐ ${esc(o.nm||'علامة')} <small dir="ltr">X:${DX(o.x)} Y:${o.y}</small></span><b><button class="bt blue" data-k="go" data-i="${i}">روح</button> <button class="bt" data-k="del" data-i="${i}">🗑️</button></b></div>`).join(''):'<p class="mrp">ما حفظت أماكن للحين</p>'}</div>`;
 el.classList.add('on');el.style.left=Math.max(8,(W-el.offsetWidth)/2)+'px';el.style.top='90px';
 el.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,i=+b.dataset.i;
  if(k==='add'){const nm=($('mkn').value||'').trim()||('علامة '+(L.length+1));L.unshift({x:cx,y:cy,nm});MKS=L.slice(0,30);mksSave();filt.mark=true;need=true;G.toast('انحفظ المكان ⭐');marksWin()}
  if(k==='go'){const o=L[i];closePop();if(o)flyTo(o.x,o.y,Math.max(cam.s,20))}
  if(k==='del'){L.splice(i,1);mksSave();need=true;marksWin()}}}
/* شريط الموارد فوق */
function mresUI(){const e=$('mres');if(!e||!TL())return;const R=window.City&&City.resNow?City.resNow():null;if(!R)return;const f=n=>{n=Math.floor(n||0);if(n<1e3)return String(n);const U=['K','M','B','T','Qa','Qi','Sx'];let i=-1;while(n>=1000&&i<U.length-1){n/=1000;i++}const v=n<10?Math.floor(n*10)/10:Math.floor(n);return String(v)+U[i]};
 const h=[['rs_food','food'],['rs_wood','wood'],['rs_stone','stone'],['rs_gold','gold']].map(([i,k])=>`<span><img src="${i}.webp" alt="">${f(R[k])}</span>`).join('')+`<span class="gm"><img src="i_gem.webp" alt="">${f(R.gems)}</span>`;if(e.innerHTML!==h)e.innerHTML=h}
/* خريطة العالم: كل الممالك */
function worldWin(){let el=$('mworld');if(!el){el=document.createElement('div');el.id='mworld';$('map').appendChild(el)}
 const N=12;let h='<div class="mwh"><b>🌍 خريطة العالم</b><button class="mwx" id="mwx">✕</button></div><div class="mwg">';
 for(let i=1;i<=N;i++){const me=i===KID;h+=`<button class="mwk ${me?'me':'lk'}" data-kd="${i}"><img src="palace.webp" alt=""><b>#${i}</b><small>${me?'مملكتك':'قريباً'}</small>${me?'<i>📍</i>':''}</button>`}
 h+='</div><p class="mwp">الممالك الجديدة تنفتح مع زيادة اللاعبين</p>';el.innerHTML=h;el.classList.add('on');
 $('mwx').onclick=()=>el.classList.remove('on');el.onclick=e=>{const b=e.target.closest('[data-kd]');if(!b)return;if(+b.dataset.kd===KID){el.classList.remove('on');flyTo(WD.me.x,WD.me.y,Math.max(cam.s,4))}else G.toast('المملكة #'+b.dataset.kd+' تنفتح قريباً')}}
/* حلقة نار القصر من فيديوك: ٣٦ صورة، تنرسم ورا القصر وقدّامه */
function palRing(X,Y,RW,front){if(!(RW>1)||RW>W*6)return;const im=img('pal_fire.webp?v=3');if(!ready(im)){palFire(X,Y,RW/.98);return}const cw=320,ch=180,fr=Math.floor(performance.now()/110)%36,k=RW/270.4,dw=cw*k,dh=ch*k,dx=X-160*k,dy=Y-99.2*k;
 ctx.save();ctx.globalCompositeOperation='source-over';if(front){ctx.beginPath();ctx.rect(dx,Y,dw,dh);ctx.clip()}ctx.drawImage(im,(fr%6)*cw,Math.floor(fr/6)*ch,cw,ch,dx,dy,dw,dh);ctx.restore();need=true}

const palWar=()=>{try{return palSt().open||!!window.__palWar}catch(e){return false}};
/* خطوط المناطق المايلة على الأرض نفسها (تحت السحاب) */
function regGround(c){const D=REG,L=[];for(let k=-MS;k<=2*MS;k+=D){for(const sgn of [1,-1]){const p=[];
  const pts=sgn>0?[[0,k],[k,0],[MS,k-MS],[k-MS,MS]]:[[0,-k],[k,0],[MS,MS-k],[MS+k,MS]];for(const [x,y] of pts)if(x>=0&&x<=MS&&y>=0&&y<=MS&&!p.some(q=>Math.abs(q[0]-x)<.01&&Math.abs(q[1]-y)<.01))p.push([x,y]);if(p.length>=2)L.push(p)}}
 c.save();c.lineCap='round';for(const [w,col] of [[4,'rgba(120,150,190,.35)'],[1.6,'rgba(255,255,255,.95)']]){c.strokeStyle=col;c.lineWidth=w;for(const p of L){c.beginPath();c.moveTo(SX(p[0][0]),SY(p[0][1]));c.lineTo(SX(p[1][0]),SY(p[1][1]));c.stroke()}}c.restore()}
/* قلعة الظلام: مغطاة بالسحاب لين يبدأ الحدث */
function palHidden(L){const s=cam.s;L.push({y:PALY,f(){const [X,Y,k]=PJ(PALX,PALY);if(!(k>0))return;const R=PHW*2.3*s*k;
 if(cloud){if(!CPAT)CPAT=ctx.createPattern(cloud,'repeat');const kc=Math.max(.25,s*30/512);CPAT.setTransform(new DOMMatrix([kc,0,0,kc,0,0]));
  ctx.save();ctx.fillStyle=CPAT;ctx.shadowColor='rgba(80,95,125,.6)';ctx.shadowBlur=R*.25;
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rr=R*(.55+.25*hsh(i,7,3)),cx=X+Math.cos(a)*R*.55,cy=Y-R*.25+Math.sin(a)*R*.28;ctx.beginPath();ctx.arc(cx,cy,rr*.6,0,7);ctx.fill()}
  ctx.beginPath();ctx.ellipse(X,Y-R*.3,R*.8,R*.55,0,0,7);ctx.fill();ctx.fillStyle='rgba(60,70,100,.18)';ctx.beginPath();ctx.ellipse(X,Y-R*.3,R*.8,R*.55,0,0,7);ctx.fill();ctx.restore()}
 const q=palSt();labels.push(()=>{const kk=Math.min(1.2,Math.max(.75,s*k/16));const sg=img('dk_sign.webp?v=1'),sw=230*kk,sh=sw*396/700,sy=Y-R*.55;if(ready(sg)){ctx.drawImage(sg,X-sw/2,sy-sh*.52,sw,sh);ctx.save();ctx.font=`900 ${Math.round(19*kk)}px Cairo,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.lineWidth=4;ctx.strokeStyle='#14081f';ctx.strokeText('قلعة الظلام',X,sy+sh*.02);ctx.fillStyle='#e9c9ff';ctx.fillText('قلعة الظلام',X,sy+sh*.02);ctx.restore()}else plate(X,sy,'🏰 قلعة الظلام','#e6c3ff',null,kk);plate(X,sy+sh*.5+16*kk,'🔒 تنفتح بعد '+dhm(q.left),'#ffffff',null,kk*.8)});
 hits.push({o:PALO,x:X,y:Y-R*.4,r:R*.8})}})}

/* أشجار وصخور الثلج (من تصميمك) */
const STREES=[['sn_cl.webp',436/520,3.3],['sn_t1.webp',314/520,2.9],['sn_t2.webp',330/520,2.4],['sn_t3.webp',323/520,2],['sn_r1.webp',434/322,1.5],['sn_b1.webp',301/287,1.1],['sn_b2.webp',325/273,1.05],['sn_r2.webp',320/223,1.1],['sn_r3.webp',223/153,.8]];
function snowScenery(L){if(GTON&&TL())return;const s=cam.s,C=7,[xa,xb,ya,yb]=view(2);
 for(let a=Math.floor(xa/C);a<=Math.ceil(xb/C);a++)for(let b=Math.floor(ya/C);b<=Math.ceil(yb/C);b++){const h=hsh(a,b,1);
  let n=h<.05?2+Math.floor(hsh(a,b,2)*3):h<.12?1:0;if(!n)continue;
  for(let k=0;k<n;k++){const x=a*C+hsh(a,b,10+k)*C,y=b*C+hsh(a,b,30+k)*C;if(x<1||y<1||x>MS-1||y>MS-1)continue;if(explored(x,y)<.5)continue;
   if(near(x,y,3).length||palUnder(x,y,2)||nearPal(x,y,PHW*2.4)||lmHit(x,y,1))continue;const q=hsh(a,b,50+k),t=h<.05?(q<.25?0:q<.55?1:q<.8?2:3):(q<.3?4:q<.5?5:q<.65?6:q<.85?7:8),z=.85+hsh(a,b,70+k)*.35,fl=hsh(a,b,80+k)<.5;
   L.push({y,f(){const [src,ar,hh]=STREES[t],im=img(src);if(!ready(im))return;const [X,Y,kk]=PJ(x,y),hgt=hh*z*s*kk,w=hgt*ar;if(!(kk>0))return;
    ctx.save();ctx.translate(X,Y);if(fl)ctx.scale(-1,1);ctx.drawImage(im,-w/2,-hgt*.92,w,hgt);ctx.restore()}})}}}

/* الثلج الكثيف: بقع متفرقة كل ~٣٠ كم (١٢٠ وحدة) تندمج بنعومة مع الأرض الخفيفة */
let HSM=null,HSC=null;
function hsMask(){if(HSM)return HSM;const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d'),k=300/MS,G=120;
 for(let gx=0;gx<=MS;gx+=G)for(let gy=0;gy<=MS;gy+=G){const cx=gx+(hsh(gx,gy,5)-.5)*70,cy=gy+(hsh(gx,gy,6)-.5)*70,r=32+hsh(gx,gy,7)*22;
  for(let j=0;j<4;j++){const ox=cx+(hsh(gx,gy,10+j)-.5)*r*.9,oy=cy+(hsh(gx,gy,20+j)-.5)*r*.9,rr=r*(.55+hsh(gx,gy,30+j)*.45);const g=x.createRadialGradient(ox*k,oy*k,0,ox*k,oy*k,rr*k);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.55,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,300,300)}}
 return HSM=c}
/* ١٤ ديسمبر: أرض الخريطة من تصاميمه — ١٨ قطعة، كل وحدة مرتين بشبكة ٦×٦ (كل مربع ٦٠٠)، والقطع تتداخل ٥٪ بحواف ناعمة */
/* أطراف القلاع والقصور: عشب وزهور وحجارة صغيرة على خط قاعدة الصورة عشان تبين راكبة على الأرض */
const CTR={};function ctrOf(im){const k=im.src;if(CTR[k])return CTR[k];try{const N=40,h=Math.max(8,Math.round(N*im.naturalHeight/im.naturalWidth)),c=document.createElement('canvas');c.width=N;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,N,h);const d=x.getImageData(0,0,N,h).data,o=[];for(let i=0;i<N;i++){let b=-1;for(let j=h-1;j>=0;j--)if(d[(j*N+i)*4+3]>150){b=j;break}o.push(b<0?-1:(b+.3)/h)}return CTR[k]=o}catch(e){return CTR[k]=[]}}
function baseTufts(im,x0,y0,w,h,seed){const C=ctrOf(im);if(!C.length)return;const T=[img('nt_tf1.webp?v=1'),img('nt_tf2.webp?v=1'),img('nt_tf3.webp?v=1')];let q=(Math.abs(seed|0)%2147483646)+1;const r=()=>(q=(q*16807)%2147483647)/2147483647,N=C.length;
 for(let i=1;i<N-1;i++){if(C[i]<0||r()<.3)continue;const k=r(),t=T[k<.84?0:k<.92?1:2];if(!ready(t))continue;const sw=w*(k<.84?.08+r()*.06:.05+r()*.03),sh=sw*t.naturalHeight/t.naturalWidth,X=x0+w*(i+.5)/N+(r()-.5)*w*.02,Y=y0+h*C[i]+sh*.12;ctx.drawImage(t,X-sw/2,Y-sh,sw,sh)}}
/* قاعدة أرض (تصميمه) تحت القلاع والقصر والعروش عشان أطرافها تركب على الأرض */
function groundBase(X,cy,bw,n){const im=img('nt_b'+n+'.webp?v=3');if(!ready(im))return;const bh=bw*im.naturalHeight/im.naturalWidth;ctx.drawImage(im,X-bw/2,cy-bh/2,bw,bh)}
/* ١٨ ديسمبر: إطار العشب حول قواعد المباني (تصميمه من جيمني) — نصين: ورا المبنى وقدّامه */
const GRB=new WeakMap();
function baseOf(im){let v=GRB.get(im);if(v)return v;v={fy:.7,bw:1,cx:.5};try{const W=120,H=Math.max(1,Math.round(120*im.naturalHeight/im.naturalWidth)),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);const d=x.getImageData(0,0,W,H).data;let by=0,bn=-1,bl=0,br=W-1;for(let y=0;y<H;y++){let l=-1,r=-1,n=0;for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>100){n++;if(l<0)l=i;r=i}if(n>bn){bn=n;by=y;bl=l;br=r}}v={fy:by/H,bw:(br-bl+1)/W,cx:(bl+br+1)/2/W}}catch(e){}GRB.set(im,v);return v}
const GRK={d:{ix:.499,sc:1.25},r:{ix:.4995,sc:1.4}};
function grassRing(x0,top,w,h,im,part,kind){const k=kind||'d',K=GRK[k],b=baseOf(im),n=GNK()>=.5?'n':'',g=img(`gr_${k}${part}${n}.webp?v=3`);if(!ready(g))return;const fw=w*b.bw*K.sc,gh=fw*g.naturalHeight/g.naturalWidth,cx=x0+b.cx*w,cy=top+b.fy*h,fx=cx-fw*K.ix;ctx.drawImage(g,fx,part==='b'?cy-gh:cy,fw,gh)}
function castleShadow(x,y,w){ctx.save();ctx.translate(x,y);ctx.scale(1,.42);const r=w*.56,g=ctx.createRadialGradient(0,0,r*.15,0,0,r);g.addColorStop(0,'rgba(8,6,18,.3)');g.addColorStop(.6,'rgba(8,6,18,.14)');g.addColorStop(1,'rgba(8,6,18,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore()}
const GTON=2,GBT=16,GBW=16,DKT=[],
 /* عالم مفتوح: ٢٨ قطعة طبيعة موزعة حسب مناطق (غابات، صخور، مويات، مزارع) بضجيج ناعم عشان ما يبين التكرار */
 NTV={pf:2,lk:2,cp:2,rt:2,wm:2,tr:2,t2:2,pn:2,fl:2,rk:2,rs:2,mr:2,lg:2,ct:2,sg:2,mu:2,pd:2},NTS={fo:24,pf:22,mf:24,lk:19,rv:22,hl:18,rp:15,mt:28,wh:14,rt:10,wm:10,cp:15,tr:5,t2:6.4,pn:4.5,bs:3.4,br:3.4,rk:3.8,rs:4.4,mr:3.6,fl:2.8,st:2.8,gr:2.8,lg:3.3,mu:2.8,ct:4.2,sg:2.5,pd:4.2},
 NTB={f:['pf'],r:['pf'],w:['pf'],p:['pf']},
 NTN={f:['tr','t2','pn','pn'],r:['pn','tr'],w:['tr','t2'],p:['tr','t2','pn']},
 vn=(x,y,sd,sc)=>{x=x/sc;y=y/sc;const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,h=(i,j)=>{let n=(i*374761393+j*668265263+sd*2147483)|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295},u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return (h(xi,yi)*(1-u)+h(xi+1,yi)*u)*(1-v)+(h(xi,yi+1)*(1-u)+h(xi+1,yi+1)*u)*v},
 ntBio=(x,y)=>{const f=(vn(x,y,11,170)*.7+vn(x,y,12,60)*.3)*.94,r=vn(x,y,21,190)*.7+vn(x,y,22,70)*.3,w=(vn(x,y,31,150)*.7+vn(x,y,32,55)*.3)*.97,p=vn(x,y,41,210)*.75+vn(x,y,42,80)*.25;let b='f',m=f;if(r>m){b='r';m=r}if(w>m){b='w';m=w}if(p>m){b='p';m=p}return b},
 GBG=new Map(),gbKey=(i,j)=>i*1000+j,GBP=(()=>{const o=[];let q=13579;const r=()=>(q=(q*16807)%2147483647)/2147483647,gs=()=>{let u=0;for(let i=0;i<4;i++)u+=r();return (u-2)/1.15};
  /* ١٥ ديسمبر: توزيع الشجر حسب الخطة — صنوبر بأعلى ووسط اليسار، مجموعات مدورة بأعلى اليمين وأسفل اليسار، مفردة متفرقة قليلة؛ فاضي حول قلعة الظلام والعروش */
  const C=50,near=(x,y,R)=>{const out=[],a0=Math.floor((x-R)/C),a1=Math.floor((x+R)/C),b0=Math.floor((y-R)/C),b1=Math.floor((y+R)/C);for(let i=a0;i<=a1;i++)for(let j=b0;j<=b1;j++){const L=GBG.get(gbKey(i,j));if(L)for(const p of L)out.push(p)}return out};
  const K=MS/1000,bad=(x,y,w)=>x<w||y<w||x>MS-w||y>MS-w||Math.hypot(x-PALX,y-PALY)<150*K||THRC.some(c=>Math.hypot(x-ZONE[c][0],y-ZONE[c][1])<70*K);
  const add=(x,y,t,w,gap)=>{if(bad(x,y,w))return 0;if(near(x,y,w+16).some(p=>Math.hypot(p.x-x,p.y-y)<(p.w+w)*gap))return 0;const P={x,y,t,w,b:1,f:r()<.5};o.push(P);const kk=gbKey(Math.floor(x/C),Math.floor(y/C));(GBG.get(kk)||GBG.set(kk,[]).get(kk)).push(P);return 1};
  /* ١٥ ديسمبر: الصنوبر القديم انحذف */
  /* ١٥ ديسمبر: توزيع مثل مقطع رايز — جروف بسلاسل متعرجة، شجر مجموعات صغيرة منتشرة، زهور بشرائط، صخور وشجيرات حول الجروف والشجر */
  const CW=[34,36,26,30],grp=(x,y,n,R)=>{let k=0;for(let a=0;a<n*10&&k<n;a++){const an=r()*6.283,d=r()*R,i=Math.floor(r()*3);k+=add(x+Math.cos(an)*d,y+Math.sin(an)*d*.85,'bi'+(i+1),[5.5,8,8.5][i]*(.85+r()*.25),.4)}return k};
  const sm=(x,y,n,R)=>{for(let a=0,k=0;a<n*8&&k<n;a++){const an=r()*6.283,d=R*(.5+r()*.7),t=['rk1','rk2','rk3','bu1','bu2','bu1'][Math.floor(r()*6)];k+=add(x+Math.cos(an)*d,y+Math.sin(an)*d*.85,t,t[0]==='r'?2.4+r()*1.4:2.8+r()*.8,.9)}};
  for(let g=0,R=0;g<400&&R<16;g++){let x=60+r()*(MS-120),y=60+r()*(MS-120),an=r()*6.283,n=5+Math.floor(r()*4),k=0;const st=[];
   for(let j=0;j<n;j++){const i=j===0||j===n-1?2+Math.floor(r()*2):Math.floor(r()*2),w=CW[i]*(.85+r()*.2);if(add(x,y,'cf'+(i+1),w,j?.12:.7)){k++;st.push([x,y,w])}else if(!j)break;an+=(r()-.5)*.9;x+=Math.cos(an)*w*.62;y+=Math.sin(an)*w*.62*.85}
   if(k){R++;for(const [cx,cy,w] of st){if(r()<.75)grp(cx+(r()-.5)*w,cy+(r()<.5?w*.5:-w*.4),2+Math.floor(r()*3),w*.35);sm(cx,cy,1+Math.floor(r()*2),w*.55)}}}
  for(let g=0,k=0;g<3000&&k<130;g++){const x=r()*MS,y=r()*MS,n=r()<.2?1:3+Math.floor(r()*5);if(grp(x,y,n,6+n*2.5)){k++;if(r()<.5)sm(x,y,1+Math.floor(r()*2),8)}}
  for(let g=0,k=0;g<600&&k<60;g++){let x=r()*MS,y=r()*MS;const an=r()*6.283,n=6+Math.floor(r()*6);let m=0;for(let j=0;j<n;j++){const t='fw'+(1+Math.floor(r()*3));m+=add(x,y,t,4.2+r()*1.2,.75);x+=Math.cos(an)*4.2+(r()-.5)*2;y+=Math.sin(an)*2.8+(r()-.5)*2}if(m)k++}
  return o})(),
 gbFree=p=>{if(!WD)return true;const r=p.w*.5+11;if(Math.abs(WD.me.x-p.x)<r&&Math.abs(WD.me.y-p.y)<r)return false;for(const c of WD.cities)if(c.real&&Math.abs(c.x-p.x)<r&&Math.abs(c.y-p.y)<r)return false;return true},
 gbImg=t=>img(t.length>2&&/\d$/.test(t)?'tr_'+t+'.webp?v=4':'nt_'+t+'.webp?v='+(NTV[t]||1)),gbHit=(x,y,d)=>{const i0=Math.floor((x-d-4)/50),i1=Math.floor((x+d+4)/50),j0=Math.floor((y-d-4)/50),j1=Math.floor((y+d+4)/50);for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const L=GBG.get(gbKey(i,j));if(L)for(const p of L)if(Math.abs(p.x-x)<p.w*.42+d&&Math.abs(p.y-y)<p.w*.42+d)return true}return false},GTT=300,GTO=.05,GTL=[2,4,5,9,18,6,17,16,10,11,8,13,1,15,7,12,14,3,12,13,14,5,1,2,11,10,8,17,15,4,7,9,3,6,16,18,4,5,13,11,6,16,18,15,8,17,12,14,3,7,2,9,1,10,14,13,5,11,9,4,17,12,16,15,8,3,7,2,10,18,6,1,15,6,10,18,17,5,16,8,12,7,13,14,9,11,4,2,1,14,13,6,3,17,11,2,7,16,3,8,15,4,10,18,1,5,9,12,6,12,5,13,18,3,2,9,8,7,10,1,4,11,14,17,16,12,5,15,13,4,6,8,17,1,9,2,10,7,11,14,16,3,18,15],GTM=["0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101100000001001100000000001110110111011111001111000000000011111111111111111010111000000000111111111111111111101110000000001111111111111111111111100000000101111111111111111111111000000000111111111111111111111110000000011111111111111111101111100000000010101111111111111111111000000000111101111011111111111111000000001111101111111101111111100000000011111111111110111111101000000000011111111111011111111100000000001111111111111111111111000000000111111111111111111110110000000001111111111111111111101100000000011111111111111111111111110000000011111111111111111111011000000000111111111111111110101110000000011111111110111111101111100000000011111111010001111011110000000000111110111111111111111110000000001011111111111111111111100000000011111111111111111111111000000000000001111000010000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000100000000000000000010001000000101111000000000000000111111111111111110000000000000000110011111111111110000000000000001101111111111111100000000000001011111111111111111100000000000001111111111111111001000000000000010011111111111110100000000000000011111111111111100000000000000000111111111111111000000000000000000111111111111101000000000000000011111111111111011000000000000011111111111111111000000000000000011111111111111110100000000000000111111111111111010000000000000001111111111001111110000000000000011110110000011111100000000000000111101100000011100000000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000100000000000000100000000000000000000000000000111100000000000000000110001000100011000000000001100000000000001000000000000000111100000000000111000000000000001111100000000000110000000000000000111000000000000000000000000000001001100000000000000000000000000000011000000000000010000000000000000100000011000000000000000001000000000000111000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000011100000000000010000000000100000000000000100000000000000000000000000000111000000000000000000000000000001000010000000000000000110000000000001111000000000000001110000000000011110000000000000001110000000000011000000000000100011000001000000000000000000011000000110000010000000000000000011100000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001010000000000000000000000001000011110000000000000000000111111111111110011000000000000001111111111111111110000000000000011111111111111111100000000000000111111111111111111000000000000011111111111111111111100000000001111111111111111111111000000000111111111111111111111110000000001111111111111111111111000000000001111111111111111111110000000000001111111111111111111100000000000011111111111111111111100000000000111111111111111111111100000000011111111111111111111111000000001111111111111111111111100000000011111111111111111111110000000000011111111111111111111100000000000001111111111111111111000000000000011111111111111111110000000000001111111111111111111100000000000000011110111111111100000000000000000011000110001110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000010011110000000000000000001011011111111100100000000000000011111111111111111100000000000000111111111111111111000000000000000111111111111111110000000000000011111111111111111000000000000011111111111111111110000000000000011111111111111111111000000000000111111111111111111111000000000001111111111111111111110000000000011111111111111111111000000000000011111111111111111110000000000000111111111111111111100000000000011111111111111111111000000000000111111111111111111100000000000000011111111111111110000000000000001111111111111111110000000000000011111111111111111000000000000000111111111111111110000000000000000000110001110001000000000000000000000100010000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000001000000000000000000011100100000111000000000000000001111100000011111000000000000000011111100001111110000000000000000011111100111111100000000000000000011111001111110000000000000000000111111111111100000000000000000000111111110000000000000000000011100011111110011000000000000000001001111111000110000000000000000000111111111100000000000000000000010111000111000000000000000000000000100001111000000000000000000000010000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111100000000000000110110000000011111010000000000000101100000000111110000000000000001100000000001111000000000000001101000000000000000000000000001011000000000000000001110000010100000000000000000000011111000111000000000000000000001111111001100000000000000000000011111110000000000000000000000000011111000010000000100000000000000000001000000000000000000000000000000111000000000000000000000000000011100000000000000000000000000000000000000000000000000000000000100000000000000000000000000000001100000000101001100000000000000011100000011111011000000000000000100000001111111111000000000000000000000011111110000000000000010000000000011111000000000000011100000000000000000000000000000000000000000000000011100000000000001100000011000000111000000000000000000000011000000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000011000000110000001100000011000000110000001100000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000100000001000000110000001100000011000000110000001100000000000000001110000000000000000000000000000011100000000000000000000000000001111100000000000000000000000000011111111000000000000000000000000011111110000000000000000000000000111111100000000000000011000000110111111100000011000000110000001100011111000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000011000000110000001100000011000000110000001100000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000100000000000000000011000000000010000000000000000000011000000000000000001000000000000000000000000000000110000000000000000000000000001111111000001000000000000000000011111110000000000000000000000001111111111000000000000000000000011111111100010000000000000000000111111110001100000000000000000001111111100011111000000000000000111111110001111110000000000000000111111000111111110000000000000001111100011111111100000000000000000111000111111110000000000000000000100011111111100000000000000000000001111111111000000000000000000000000111111110000000000000000000000001111111000000000000000000000000000110000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000011000000000001100000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000011111110000000111111100000000000011111111000011111111000000000000111111110000111111110000000000001111111000001111111100000000000111111100000000011111100000000000111111011000000011111000000000001111001111000000001110000000000011110011100001000001000000000000000000110000111000000000000000000000000000011111000000000000000000000000001111110000000000000000000000000011111100000000000000000000011000011110000000000000000011000111000010000111000000000000110001111000000001110000000000001110000110000000111110000000000111110000000000011111100000000000111111000000001111111000000000001111111100001111111110000000000011111111000011111111100000000000111111100000001111111000000000000000100000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001001110000000000000000000000011011011111000000000000000000000111111101111000000000001100000001011110111110000000000000000000111111111111000000000000000000001110111111100000000000000000000000110111010000000000000000000000000111111110000000000000000000000100111101100000000000000000000000101111011000000000000000000000001101111100000000000000000000000101101111000000000000000000000011111111000000000000000000000000001111110000000000000000000000000001110000000000000000000000000001111111000000000000000000000000001111111000000000000000000000000111111110000000000000000000000000111111111000000000000000000000001110111110000000000000000000000011111111100000000000000000000000011111110000000000000000000000011111111100000000000000000000000011110111100000000000001100000001111111111100000000000010000000001111111110000000000000000000000001000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000001100000001100000000000000000000111110000111111100000000000011111111111111111110000000000000111111111111111111100000000000001111111111111111111000000000000111111111111111111111100000000011111111111111111111111100000000011111111111111111111111000000000011111111111111111111100000000001111111111111111111110000000000000111111111111111111000000000000001111111111111111110000000000000011111111111111111100000000000001111111111111111111100000000000111111111111111111111000000000001111111111111111111111100000000011111111111111111111111000000000111111111111111111111100000000000011111111111111111110000000000001111111111111111111000000000000011111111000111111111000000000000000011110000111100000000000000000000110000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001110000010000011001001000000000111101000110000011000011000000000111111000000010101100100000000000011111100000010011100000000000001111111000000000011100000000000011111110000010000000100000000000000111001000111110001000000000000000000011000111111000000000000011000000000101111101100000000000110010000000111111110000000000000000010000000111110000000000000000000011100000010100100000000000000001111000111011001100000000000000011110001110011000000000000011100000000000000011000000000001111111000000001100000000000000011111110110000000000000000000000001111111100011001110000000000000111111000001110111111000000000001111111000001011111110100000001011011110000000011111100000000001111100000000110011111000000000001100000000011100001010000000000010000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000000000000000000000000011000000000000000000000001000000110000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000000000000000001100000001000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000100000001100000000000000000000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001110000100000000100000110000000011101110000000001111111110111111111111100000000011111111111111111111110000000000111111111111111111111100000000001111111111111111111111010000001111111111111111111111111100000001111111111111111111111111000000001111111111111111111111000000000011111111111111111111110000000000011111111111111111111100000000000111111111111111111110000000000011111111111111111111111000000000111111111111111111111100000000001111111111111111111111000000000001111111111111111111100000000000111111111111111111111100000000001111111111111111111111000000000111111111111111111111111100000011111111111111111111111111000000111111111111111111111111010000000111111111111111111111111000000000111111111111111111111110000000011111111111111111111111100000000111111100111000111111111000000001000111000000000000100000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000000000100000000000000000001111111110011000000000000000000011111111111000000000000000000000011111111110000000000000000000001111111111110000000000000000000011111111111111000000000000000000111111111111110000000000000000011111111111111000000000000000011111111111111111000000000000000000111111111111110000000000000000000111111111111100000000000000000001111111111111000000000000000000111101011111110000000000000000011111000001110000000000000000000110000000011100000000000000000000100000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101100000000000000101000000000111000000000000000111111110000000110000000000000001111111100000000000000000000000011111111110000000000000000000011111111111000000000000000000000011111110110000000000000000000000111111001000000000000000000000001111000110000111110000000000000011111111000011111111000000000000001111110001111111111000000000000000110000111111111100000000000000000000001111111011000000000000000000000111111100110000000000000000000000111000111100000000000000100000001111111110000000000000011110000001111111100000000000000011000000000011000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000010000000000000000000010000000000110010000000000101001110000100001110000000000001110001100001000111110000000000011100000000000001111100000000001110000000000000110011100000000001111101000000000000010000000000000001110000001000000000000000000000110000000010000000000000000100001110000000100010001000000001100000001100001101100110000000011000000111100000001000000000000000000001111100000111100000000000001000011111101000000000000000000010000011111101000000000000000000110100000111000000001000000000001111000001101100000110000000000111111000110010000001100000000000000001000000000100001110000000000000010000000001110000000000000000000100000000011110000000000011000001110000000111110000000000110100000000000000001100000000001111000000000100000011000000000011111000000001000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"];
/* ١٥ ديسمبر: أرض مثل رايز (مرسومة بالكود): صورة وحدة للخريطة كلها بألوان وبقع ما تتكرر + حبيبات خفيفة فوقها */
/* ١٥ ديسمبر: الخريطة الجاهزة من جيمني (١٦ قطعة مركبة ٦٦٥٦ بكسل): صورة مصغرة للبعيد + ٨×٨ بلاطات حادة للقريب */
const GMON=1,GMT=16,GMU=MS/GMT;/* ١٩ ديسمبر: خريطة البوابات — العشب بلاطة وحدة تتكرر (١٠٠ وحدة)، فوقها الجبال والبوابات والنهر والقلعة (مكبرة ×٤، شفافة بمكان العشب)، والشجر والصخور صور منفصلة */
const NMD=[["s",398.9,972.0,1,1.03],["t",944.6,817.8,3,0.86],["t",899.4,133.2,6,0.87],["t",118.6,41.0,4,1.08],["t",931.2,246.2,6,0.88],["t",934.1,885.6,5,0.99],["t",876.5,847.8,2,0.88],["t",96.6,145.1,4,1.1],["t",923.7,170.5,5,1.05],["t",83.5,760.9,2,0.87],["t",809.7,913.9,2,0.9],["t",285.6,953.4,2,0.9],["s",205.8,85.6,3,0.93],["s",573.8,969.0,1,1.1],["t",45.7,115.3,1,0.93],["t",945.1,114.0,4,0.94],["s",959.9,292.2,3,0.87],["t",126.5,959.1,2,0.86],["t",392.0,42.1,1,0.86],["t",64.9,953.2,6,0.99],["t",43.7,240.9,3,0.9],["s",660.9,57.6,1,0.96],["t",714.0,919.4,5,0.97],["t",31.1,436.7,5,1.14],["t",837.7,134.2,1,0.93],["t",157.8,93.5,3,1.09],["t",747.2,950.1,1,0.88],["t",133.4,807.7,2,1.09],["t",961.7,964.0,1,1.04],["s",895.0,952.9,1,1.13],["t",30.1,309.4,3,1.1],["t",497.5,971.2,3,0.96],["s",107.4,902.8,3,1.09],["t",834.2,844.5,4,0.93],["t",223.5,929.0,4,1.06],["t",25.3,390.1,5,0.94],["s",148.7,144.2,2,1.13],["s",882.3,186.2,3,1.1],["t",55.3,64.1,5,1.12],["t",921.8,727.3,6,1.13],["t",28.2,537.1,5,1.07],["t",936.0,41.0,4,1.04],["s",683.9,972.9,3,0.89],["t",299.1,42.1,4,0.96],["t",972.5,183.1,3,1.06],["t",850.5,50.0,5,1.15],["t",165.9,900.7,2,1.12],["t",209.7,871.5,3,1.06],["s",963.1,396.3,3,1.01],["t",956.9,349.1,6,1.15],["t",26.8,678.9,5,1.05],["t",180.2,39.7,4,1.05],["t",43.1,719.8,5,1.08],["t",40.7,911.7,2,0.95],["t",184.3,954.9,4,1.02],["t",68.6,848.3,2,0.86],["s",971.9,714.3,3,0.91],["s",910.6,772.1,2,0.89],["s",94.4,101.6,1,1.02],["t",839.2,969.1,1,1.03],["s",963.7,756.2,2,0.9],["s",762.2,62.9,2,1.01],["t",812.7,27.6,2,1.14],["t",640.5,957.2,6,0.93],["s",113.1,191.8,1,0.98],["s",861.1,893.3,3,0.85],["s",47.9,175.1,1,0.98],["t",441.1,971.9,4,0.86],["s",275.8,82.0,2,0.98],["s",718.5,67.0,1,1.08],["t",40.8,805.2,5,0.92],["t",138.7,865.0,3,1.04],["t",973.4,449.7,2,1.03],["t",577.7,36.2,5,1.08],["t",51.8,349.7,1,0.96],["s",965.5,635.0,1,1.06],["t",810.6,92.9,4,0.9],["t",25.8,972.4,1,1.07],["t",972.3,574.1,2,1.03],["t",90.4,255.3,3,0.93],["t",972.8,525.5,5,0.9],["s",331.1,946.5,1,0.91],["t",37.1,581.6,3,1.13],["s",87.8,808.9,2,0.87],["t",886.7,86.5,3,1.04],["t",246.1,45.9,2,1.11],["t",453.5,27.4,4,0.92],["t",868.2,799.6,3,1.02],["s",622.1,38.3,2,0.9],["s",46.0,623.9,1,0.9],["s",769.0,891.1,2,1.01],["s",502.9,27.1,3,1.03],["s",938.4,678.5,1,1.05],["t",347.4,46.0,4,1.02],["t",932.1,928.9,6,0.96],["s",888.9,233.6,3,0.85],["t",76.6,25.3,1,0.97],["s",270.3,910.6,1,0.93],["t",26.4,758.5,6,1.14],["t",972.7,237.0,1,1.05],["s",761.5,106.5,1,0.98],["t",890.7,36.9,6,1.1],["s",193.1,139.7,2,0.97],["t",969.7,79.1,5,1.01],["t",701.1,27.9,6,0.87],["t",966.8,853.6,4,1.01],["t",784.9,974.0,4,0.9],["t",70.7,298.0,5,0.96],["s",27.4,860.5,3,0.97]];let NMPAT=null;
function nmLayer(c,s){const g=img('gmush.webp?v=1'),[xa,xb,ya,yb]=view(2),x0=Math.max(XMIN,xa),y0=Math.max(0,ya),x1=Math.min(MS,xb),y1=Math.min(MS,yb),u=SX(1)-SX(0);if(ready(g)){if(!NMPAT||NMPAT.c!==c)NMPAT={c,p:c.createPattern(g,'repeat')};NMPAT.p.setTransform(new DOMMatrix().translate(SX(0),SY(0)).scale(u*100/g.naturalWidth));c.fillStyle=NMPAT.p}else c.fillStyle='#82983a';c.fillRect(0,0,GW,GH);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const m=img('gmb_3.webp?v=1');if(x1>x0&&y1>y0&&ready(m)){const k=m.naturalWidth/MS;c.drawImage(m,x0*k,y0*k,(x1-x0)*k,(y1-y0)*k,SX(x0),SY(y0),SX(x1)-SX(x0),SY(y1)-SY(y0))}if(s>2){const N=8,q=MS/N;for(let i=Math.max(0,Math.floor(x0/q));i<=Math.min(N-1,Math.floor((x1-.01)/q));i++)for(let j=Math.max(0,Math.floor(y0/q));j<=Math.min(N-1,Math.floor((y1-.01)/q));j++){if(Math.hypot((i+.5)*q-500,(j+.5)*q-500)>520)continue;const t=img('gmbt_'+i+'_'+j+'.webp?v=1');if(ready(t)){const ax=SX(i*q),ay=SY(j*q);c.drawImage(t,ax,ay,SX((i+1)*q)-ax+.6,SY((j+1)*q)-ay+.6)}}}for(const d of NMD){if(d[1]<xa-20||d[1]>xb+20||d[2]<ya-20||d[2]>yb+20)continue;const t=img('gmd_'+d[0]+d[3]+'.webp?v=1');if(!ready(t))continue;const W=t.naturalWidth/20*d[4]*u,H=t.naturalHeight/20*d[4]*u;c.drawImage(t,SX(d[1])-W/2,SY(d[2])-H*.6,W,H)}return true}
function gmLayer(c,s,n){if(NMAP)return nmLayer(c,s);let m=img(n?(NMAP?'gm_3c.webp?v=2':'gm_3n.webp?v=2'):(NMAP?'gm_3c.webp?v=2':'gm_3.webp?v=2'));/* ١٧ ديسمبر: لو الكبيرة (١٫٥ ميقا) ما تحملت، نرسم الصغيرة (١١٠ كيلو) على طول بدل الأخضر الفاضي */if(!ready(m))m=img(n?(NMAP?'gm_3cs.webp?v=2':'gm_3ns.webp?v=2'):(NMAP?'gm_3cs.webp?v=2':'gm_3s.webp?v=2'));if(!ready(m))return false;const k=m.naturalWidth/(MS-XMIN),[xa,xb,ya,yb]=view(2),x0=Math.max(XMIN,xa),y0=Math.max(0,ya),x1=Math.min(MS,xb),y1=Math.min(MS,yb);
 if(!n){c.fillStyle='#8ea957';c.fillRect(0,0,GW,GH)}c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';if(x1>x0&&y1>y0)c.drawImage(m,(x0-XMIN)*k,y0*k,(x1-x0)*k,(y1-y0)*k,SX(x0),SY(y0),SX(x1)-SX(x0),SY(y1)-SY(y0));
 const L=NMAP?(s>2?[8,'gmct_']:null):s>5?[16,n?'gmun_':'gmu_']:s>2?[8,n?'gmtn_':'gmt_']:null;if(L){const n=L[0],u=MS/n;for(let i=Math.max(Math.floor(XMIN/u),Math.floor(x0/u));i<=Math.min(n-1,Math.floor((x1-.01)/u));i++)for(let j=Math.max(0,Math.floor(y0/u));j<=Math.min(n-1,Math.floor((y1-.01)/u));j++){let t=img(L[1]+i+'_'+j+'.webp?v='+(n===16?2:1)+'&c=1'/* ١٧ ديسمبر: القطع القريبة صارت ١٢٤٨ بكسل (حجر وشجر أوضح) */);if(!ready(t)&&n===16){const q=img((n?'gmtn_':'gmt_')+(i>>1)+'_'+(j>>1)+'.webp?v='+(n?1:(i>>1)<=0?3:2)+'&c=1');if(ready(q)){const a=MS/8,bx=SX((i>>1)*a),by=SY((j>>1)*a);c.drawImage(q,bx,by,SX(((i>>1)+1)*a)-bx+.6,SY(((j>>1)+1)*a)-by+.6)}continue}if(ready(t)){const ax=SX(i*u),ay=SY(j*u);c.drawImage(t,ax,ay,SX((i+1)*u)-ax+.6,SY((j+1)*u)-ay+.6)}}}
 return true}
/* ١٧ ديسمبر: مود الليل المصمم (٢٤ قطعة جيمني): بلاطات gmtn_/gmun_ وgm_3n، تتبدل مع NIGHTK (غروب/شروق تدريجي) */
const GNK=()=>TL()&&window.NIGHTK?NIGHTK():0;function gmDraw(c,s){const k=GNK();let ok=true;if(k<1)ok=gmLayer(c,s,0);else{c.fillStyle='#24402e';c.fillRect(0,0,GW,GH)}if(k>0){c.globalAlpha=k;const r=gmLayer(c,s,1);c.globalAlpha=1;if(k>=1&&!r)ok=gmLayer(c,s,0)}return ok}

/* ١٥ ديسمبر: الماء (النهر والبحيرات) من صورة الخريطة ٥٠٠×٥٠٠ (كل خانة ٢ وحدة) — الجيش ما يمشي فوقه، يروح للجسر ويعبر عليه ويكمل */
const WMK=(()=>{const r='2pn,3,dt,3,dt,3,dt,3,dm,3,dt,3,6,5,58,3,87,3,5,6,58,3,87,3,4,9,56,3,8e,9,dn,9,do,8,dn,9,dn,3,2,5,dm,3,2,5,dl,3,3,5,dl,3,3,6,dk,3,3,6,dq,6,dq,6,1,7,di,5,1,9,dm,f,dg,j,db,m,d9,n,d9,o,d8,o,d7,p,d7,p,d7,o,d8,o,d8,o,d8,o,d8,3,1,l,db,l,db,m,db,3,7,c,dh,3,2,b,dg,3,3,b,df,3,6,a,dm,b,dm,c,dl,c,dm,d,dk,c,dl,c,a8,g,17,3,1n,b,a8,g,17,3,1p,9,a8,h,16,3,1p,9,a5,l,2y,8,a5,l,2y,8,a5,l,2n,3,8,8,a5,l,2n,3,8,8,a5,m,2m,3,8,8,a5,p,2t,9,a5,q,2s,8,a7,r,2p,9,a7,s,2n,9,a9,r,2m,9,ab,q,2l,a,ab,p,2l,a,ac,p,2k,a,6o,3,3n,o,2j,a,6p,4,3n,n,1c,2,14,a,6q,4,3o,m,1c,2,13,a,6r,4,3q,k,1c,2,12,a,6t,3,3y,a,1e,2,12,a,ay,4,2j,a,dm,9,dn,a,dm,a,dm,a,dm,a,dm,a,dm,5,ds,4,dt,3,du,2,dv,1,33m,1,dv,2,dl,c,dm,b,1,3,di,e,dj,d,dk,c,dl,b,dm,b,dm,b,dm,a,dm,a,dn,9,dn,9,dn,9,do,9,dm,a,dm,a,dm,a,dm,9,dm,9,dn,9,dm,a,dm,a,dl,b,dk,c,dj,c,dj,c,dj,c,di,d,dj,c,dj,b,dk,c,dj,c,dj,c,dj,c,di,d,dj,b,dj,c,dj,d,dj,d,dj,d,di,d,dj,c,dk,c,dk,c,dk,c,dk,b,dl,b,dl,c,dk,c,dk,d,dj,d,dj,e,di,e,di,f,dh,f,di,f,dh,f,dh,f,dh,g,dg,g,dg,g,dg,g,dg,g,dg,g,dg,f,dh,e,di,d,5a,3,85,e,5a,5,82,d,5c,6,80,d,5d,6,7y,e,5e,8,7v,e,5f,9,7u,e,5g,9,7t,e,5g,9,7r,g,5h,8,7r,f,5i,3,2,3,7r,f,5r,3,7o,d,5s,3,7n,e,5s,3,7n,e,di,d,dj,e,di,e,di,e,di,e,di,f,dh,f,dh,g,dg,g,dg,h,df,h,dg,h,df,h,dg,h,df,h,df,h,df,i,de,i,de,i,3l,3,9q,k,3j,3,9q,l,3i,3,9q,l,db,l,db,p,3e,3,9q,q,3d,3,9r,s,3a,3,9s,s,d5,t,d3,5,5,m,d1,3,6,q,d7,t,d4,s,d4,t,d4,v,d5,t,d5,s,d9,9,2,c,da,n,d9,o,db,m,db,m,da,m,da,3,1,j,1j,7,bo,i,1f,h,bi,i,1c,k,bi,j,1a,l,bj,i,18,n,bk,i,15,p,bl,h,14,q,bm,j,10,q,bo,j,x,e,c3,o,q,6,4,3,c6,o,h,5,2,6,ce,w,6,g,cf,1h,cg,1f,ci,1e,12,h,b0,1c,14,i,b0,18,1b,e,1,4,aw,14,1d,j,ay,y,1j,i,b1,4,8,7,1w,g,di,e,dj,b,dm,b,dl,b,dm,a,da,3,9,a,da,3,9,9,7z,5,57,3,8,a,7z,5,5i,a,7z,5,5h,a,81,4,5g,b,82,3,5f,c,dj,d,di,d,di,d,di,e,di,d,dg,e,di,d,dj,c,dk,c,dl,b,dl,b,dl,b,dl,c,dk,c,dk,c,dl,c,dk,d,dk,d,dj,e,dj,d,dj,d,dj,d,dj,e,di,f,di,e,dj,e,dj,d,dk,f,di,e,dj,d,dk,c,dk,b,dm,b,dm,a,dm,a,dm,a,dm,a,dm,a,dm,a,dl,a,dm,a,dl,c,dj,d,dj,d,di,e,dh,e,dh,f,dg,h,de,j,d4,3,5,k,d4,4,3,n,d1,6,1,p,d0,x,cz,y,cx,z,cu,12,ct,18,co,1a,cl,1b,cl,1b,cl,1b,ck,1b,cl,1b,cj,1c,ck,1c,ck,1b,cl,1a,cl,1b,ck,1d,cj,1e,7l,5,4s,1g,7j,5,4s,1h,7i,5,4u,5,1,19,7j,4,4v,4,1,1b,7i,3,50,1b,cl,1b,cl,1b,cm,6,4,y,d0,w,d1,t,d5,o,da,j,de,l,dd,j,dg,g,dk,5,9h6,4,ds,5,dr,5,dr,5,dt,3,8vw,3,dt,3,dt,3,7i5,3,dt,3,dt,3,1f,3,dt,3,dt,3,90u,5,dr,5,dr,5,ds,4,dt,3,dvv,5,dr,5,dr,5,ds,4,2t5,3,dt,3,dt,3,5ar'.split(','),a=new Uint8Array(250000);let p=0,v=0;for(const x of r){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return NMAP?nmDec(NMW):a})(),
 wAt=(i,j)=>i<0||j<0||i>499||j>499?1:WMK[j*500+i],wPt=(x,y)=>wAt(Math.floor(x/2),Math.floor(y/2)),
 wLine=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/.6));for(let k=0;k<=n;k++){const t=k/n;if(wPt(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false}return true},
 wSnap=p=>{if(!wPt(p[0],p[1]))return p;const i0=Math.floor(p[0]/2),j0=Math.floor(p[1]/2);for(let r=1;r<40;r++)for(let di=-r;di<=r;di++)for(const dj of [-r,r])for(const [i,j] of [[i0+di,j0+dj],[i0+dj,j0+di]])if(!wAt(i,j))return [i*2+1,j*2+1];return p};
function wPath(A,B){const mk=pts=>{const cum=[0];for(let k=1;k<pts.length;k++)cum.push(cum[k-1]+Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]));return {pts,cum,L:cum[cum.length-1]||0}};
 if(wLine(A,B))return mk([A,B]);
 const a=wSnap(A),b=wSnap(B),si=Math.floor(a[0]/2),sj=Math.floor(a[1]/2),ti=Math.floor(b[0]/2),tj=Math.floor(b[1]/2),N=250000,g=new Float32Array(N).fill(1e9),par=new Int32Array(N).fill(-1),cl=new Uint8Array(N),H=[],hf=[];
 const push=(k,f)=>{H.push(k);hf.push(f);let c=H.length-1;while(c){const p=(c-1)>>1;if(hf[p]<=hf[c])break;[H[p],H[c]]=[H[c],H[p]];[hf[p],hf[c]]=[hf[c],hf[p]];c=p}},
  pop=()=>{const k=H[0],lk=H.pop(),lf=hf.pop();if(H.length){H[0]=lk;hf[0]=lf;let c=0;for(;;){const l=c*2+1,r=l+1;let m=c;if(l<H.length&&hf[l]<hf[m])m=l;if(r<H.length&&hf[r]<hf[m])m=r;if(m===c)break;[H[m],H[c]]=[H[c],H[m]];[hf[m],hf[c]]=[hf[c],hf[m]];c=m}}return k},
  hh=(i,j)=>{const dx=Math.abs(i-ti),dy=Math.abs(j-tj);return Math.max(dx,dy)+.4142*Math.min(dx,dy)};
 const s0=sj*500+si,t0=tj*500+ti;g[s0]=0;push(s0,hh(si,sj));let found=false,it=0;
 while(H.length&&it++<300000){const k=pop();if(cl[k])continue;cl[k]=1;if(k===t0){found=true;break}const i=k%500,j=(k/500)|0;
  for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const ni=i+di,nj=j+dj;if(wAt(ni,nj))continue;if(di&&dj&&(wAt(i+di,j)||wAt(i,j+dj)))continue;const nk=nj*500+ni;if(cl[nk])continue;const ng=g[k]+(di&&dj?1.4142:1);if(ng<g[nk]){g[nk]=ng;par[nk]=k;push(nk,ng+hh(ni,nj))}}}
 if(!found)return mk([A,B]);
 const raw=[];for(let k=t0;k>=0;k=par[k]){raw.push([(k%500)*2+1,((k/500)|0)*2+1]);if(k===s0)break}raw.reverse();raw[0]=A;raw[raw.length-1]=B;
 /* نختصر المسار: من كل نقطة نروح لأبعد نقطة نشوفها بخط مستقيم بدون ماء */
 const out=[raw[0]];let c=0;while(c<raw.length-1){let n=raw.length-1;while(n>c+1&&!wLine(raw[c],raw[n]))n--;out.push(raw[n]);c=n}return mk(out)}
function pAt(pp,d){const C=pp.cum,P=pp.pts;let k=1;while(k<P.length-1&&C[k]<d)k++;const a=P[k-1],b=P[k],sl=(C[k]-C[k-1])||1,t=Math.max(0,Math.min(1,(d-C[k-1])/sl));return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,dx:b[0]-a[0],dy:b[1]-a[1],k}}

/* ١٥ ديسمبر: حركة النهر بالكود — خط وسط النهر من الشلال للبحيرة (كل نقطة ٢ وحدة + عرضه)، لمعات بيضا خفيفة تمشي مع اتجاه الماء. تحت الجسور ما ترتسم (WMK) */
const RIV={x:[68.0, 69.4, 70.8, 72.3, 73.7, 75.1, 76.5, 77.9, 79.3, 80.8, 82.2, 83.6, 85.1, 86.6, 88.0, 89.5, 91.0, 92.4, 93.9, 95.3, 96.8, 98.1, 99.5, 100.7, 102.0, 103.1, 104.2, 105.2, 106.1, 106.8, 107.2, 107.5, 107.5, 107.3, 106.8, 106.1, 105.3, 104.4, 103.4, 102.3, 101.3, 100.3, 99.2, 98.2, 97.2, 96.2, 95.3, 94.4, 93.6, 92.9, 92.4, 92.2, 92.2, 92.5, 93.1, 93.8, 94.7, 95.6, 96.6, 97.7, 98.8, 100.0, 101.3, 102.6, 104.0, 105.3, 106.8, 108.2, 109.6, 111.0, 112.4, 113.8, 115.3, 116.7, 118.1, 119.5, 120.9, 122.2, 123.5, 124.7, 125.9, 127.0, 128.0, 129.0, 129.8, 130.6, 131.3, 131.9, 132.4, 132.7, 132.9, 132.9, 132.8, 132.4, 132.0, 131.4, 130.8, 130.0, 129.1, 128.2, 127.2, 126.1, 124.9, 123.7, 122.4, 121.1, 119.8, 118.5, 117.1, 115.8, 114.5, 113.2, 111.9, 110.5, 109.3, 108.1, 106.9, 105.8, 104.8, 103.8, 103.0, 102.2, 101.5, 100.9, 100.4, 100.0, 99.6, 99.3, 99.1, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 98.9, 98.8, 98.6, 98.3, 98.0, 97.6, 97.1, 96.6, 95.9, 95.3, 94.7, 94.0, 93.4, 92.8, 92.1, 91.5, 91.0, 90.5, 90.1, 89.7, 89.4, 89.1, 89.0, 89.0, 89.0, 89.1, 89.3, 89.4, 89.5, 89.8, 90.1, 90.4, 91.0, 91.6, 92.3, 93.1, 94.1, 95.0, 96.1, 97.2, 98.4, 99.6, 100.9, 102.1, 103.5, 104.9, 106.3, 107.8, 109.3, 110.8, 112.4, 114.0, 115.6, 117.2, 118.9, 120.6, 122.3, 124.0, 125.8, 127.5, 129.3, 131.1, 132.9, 134.8, 136.6, 138.4, 140.2, 142.0, 143.8, 145.5, 147.2, 148.9, 150.5, 152.1, 153.7, 155.3, 156.9, 158.5, 160.0, 161.5, 163.0, 164.5, 166.0, 167.4, 168.8, 170.3, 171.7, 173.1, 174.5, 175.9, 177.4, 178.8, 180.3, 181.9, 183.4, 184.9, 186.6, 188.2, 189.9, 191.7, 193.4, 195.3, 197.1, 199.0, 201.0, 202.9, 204.9, 206.9, 208.8, 210.8, 212.8, 214.8, 216.8, 218.8, 220.8, 222.8, 224.9, 226.9, 228.9, 230.9, 232.9, 234.9, 236.9, 238.9, 240.9, 242.9, 244.8, 246.8, 248.8, 250.7, 252.7, 254.5, 256.4, 258.1, 259.9, 261.7, 263.5, 265.3, 267.1, 268.9, 270.6, 272.4, 274.2, 275.9, 277.7, 279.4, 281.3, 283.1, 285.0, 287.0, 288.9, 290.9, 292.9, 294.8, 296.8, 298.8, 300.8, 302.8, 304.8, 306.8, 308.8, 310.8, 312.8, 314.8, 316.8, 318.9, 320.9, 322.9, 324.9, 326.9, 328.9, 330.9, 332.9, 334.8, 336.8, 338.8, 340.8, 342.7, 344.6, 346.5, 348.3, 350.2, 352.0, 353.7, 355.4, 357.1, 358.7, 360.3, 361.8, 363.4, 364.9, 366.4, 367.8, 369.2, 370.6, 371.9, 373.2, 374.4, 375.6, 376.7, 377.8, 378.8, 379.7, 380.5, 381.2, 381.6, 381.8, 381.7, 381.4, 380.8, 380.1, 379.2, 378.4, 377.5, 376.7, 375.8, 375.0, 374.1, 373.3, 372.4, 371.6, 370.9, 370.3, 369.9, 369.7, 369.7, 369.8, 370.2, 370.6, 371.2, 371.7, 372.3, 373.1, 373.9, 374.7, 375.7, 376.6, 377.6, 378.6, 379.7, 380.7, 381.6, 382.6, 383.5, 384.3, 385.1, 385.8, 386.6, 387.2, 387.6, 388.0, 388.4, 388.6, 388.7, 388.7, 388.6, 388.4, 388.1, 387.9, 387.6, 387.2, 386.8, 386.4, 386.0, 385.5, 384.8, 384.1, 383.2, 382.4, 381.7, 380.9, 380.1, 379.2],y:[68.0, 69.4, 70.8, 72.3, 73.7, 75.1, 76.5, 77.9, 79.3, 80.8, 82.2, 83.6, 85.0, 86.3, 87.7, 89.1, 90.4, 91.8, 93.2, 94.5, 96.0, 97.4, 98.9, 100.5, 102.1, 103.7, 105.4, 107.1, 108.9, 110.8, 112.8, 114.8, 116.8, 118.8, 120.7, 122.6, 124.4, 126.2, 127.9, 129.7, 131.4, 133.1, 134.8, 136.5, 138.3, 140.0, 141.8, 143.6, 145.4, 147.3, 149.3, 151.3, 153.3, 155.2, 157.2, 159.0, 160.9, 162.6, 164.4, 166.0, 167.7, 169.3, 170.9, 172.4, 173.9, 175.3, 176.8, 178.2, 179.6, 181.0, 182.4, 183.8, 185.3, 186.7, 188.1, 189.5, 191.0, 192.5, 194.1, 195.7, 197.3, 199.0, 200.7, 202.4, 204.2, 206.1, 208.0, 209.9, 211.8, 213.8, 215.8, 217.8, 219.8, 221.8, 223.7, 225.7, 227.6, 229.4, 231.2, 233.0, 234.7, 236.4, 238.0, 239.6, 241.2, 242.7, 244.2, 245.7, 247.2, 248.7, 250.2, 251.7, 253.2, 254.8, 256.3, 257.9, 259.6, 261.2, 263.0, 264.7, 266.5, 268.4, 270.3, 272.2, 274.1, 276.1, 278.1, 280.0, 282.0, 284.0, 286.0, 288.0, 290.1, 292.1, 294.1, 296.1, 298.1, 300.1, 302.1, 304.1, 306.1, 308.1, 310.1, 312.1, 314.1, 316.1, 318.0, 320.0, 321.9, 323.8, 325.7, 327.6, 329.5, 331.4, 333.3, 335.2, 337.1, 339.1, 341.0, 343.0, 345.0, 346.9, 348.9, 350.9, 352.9, 354.9, 357.0, 359.0, 361.0, 363.0, 364.9, 366.9, 368.9, 370.8, 372.7, 374.6, 376.4, 378.2, 380.0, 381.7, 383.3, 384.9, 386.6, 388.1, 389.7, 391.2, 392.6, 394.0, 395.4, 396.7, 398.0, 399.3, 400.5, 401.7, 402.9, 404.0, 405.0, 406.0, 407.1, 408.1, 409.0, 409.9, 410.8, 411.6, 412.5, 413.3, 414.2, 415.0, 415.9, 416.9, 418.0, 419.0, 420.1, 421.3, 422.5, 423.7, 424.9, 426.1, 427.4, 428.7, 430.0, 431.3, 432.7, 434.0, 435.4, 436.8, 438.3, 439.7, 441.1, 442.5, 443.9, 445.3, 446.7, 448.0, 449.3, 450.6, 451.9, 453.1, 454.2, 455.3, 456.3, 457.2, 458.0, 458.8, 459.4, 459.9, 460.4, 460.8, 461.1, 461.4, 461.6, 461.8, 461.9, 462.1, 462.2, 462.3, 462.5, 462.6, 462.7, 462.9, 463.0, 462.9, 462.7, 462.6, 462.5, 462.3, 462.1, 461.8, 461.6, 461.2, 460.7, 460.0, 459.3, 458.5, 457.6, 456.6, 455.7, 454.9, 454.0, 453.1, 452.1, 451.2, 450.2, 449.3, 448.3, 447.3, 446.4, 445.6, 444.8, 444.2, 443.7, 443.3, 442.9, 442.5, 442.1, 441.8, 441.6, 441.3, 441.1, 441.0, 441.0, 441.0, 441.0, 441.0, 441.0, 441.0, 441.0, 441.1, 441.3, 441.4, 441.5, 441.7, 441.8, 442.0, 442.3, 442.6, 442.8, 443.2, 443.7, 444.3, 445.1, 445.9, 446.7, 447.6, 448.6, 449.7, 450.8, 452.0, 453.2, 454.5, 455.7, 457.1, 458.4, 459.8, 461.2, 462.7, 464.2, 465.8, 467.3, 469.0, 470.6, 472.3, 474.1, 475.9, 477.7, 479.6, 481.5, 483.5, 485.5, 487.5, 489.4, 491.3, 493.1, 494.9, 496.7, 498.6, 500.4, 502.2, 504.0, 505.8, 507.7, 509.5, 511.4, 513.3, 515.2, 517.2, 519.2, 521.2, 523.2, 525.2, 527.1, 529.0, 530.9, 532.8, 534.6, 536.5, 538.2, 540.0, 541.8, 543.5, 545.2, 546.9, 548.7, 550.5, 552.3, 554.1, 555.9, 557.8, 559.7, 561.6, 563.5, 565.5, 567.5, 569.4, 571.5, 573.5, 575.5, 577.5, 579.4, 581.4, 583.4, 585.4, 587.4, 589.3, 591.3, 593.2, 595.1, 597.0, 598.8, 600.6, 602.5, 604.3, 606.2, 608.0],w:[16.0, 16.0, 14.4, 12.8, 12.8, 11.6, 10.8, 10.8, 10.0, 8.8, 8.4, 8.4, 7.2, 7.2, 5.6, 7.2, 7.2, 5.6, 7.2, 7.2, 6.4, 7.2, 7.2, 6.4, 4.4, 5.6, 6.4, 5.6, 6.4, 6.0, 6.0, 6.0, 6.0, 6.0, 6.4, 7.2, 6.4, 7.2, 5.6, 7.2, 7.2, 7.2, 7.2, 5.6, 5.6, 4.4, 6.4, 5.6, 5.6, 4.4, 4.0, 4.4, 5.6, 6.0, 6.0, 6.0, 4.4, 5.6, 5.6, 4.4, 4.0, 2.0, 0.0, 0.0, 0.0, 0.0, 2.0, 4.4, 4.4, 7.2, 7.2, 7.2, 8.4, 8.4, 8.4, 8.4, 8.4, 8.4, 7.2, 8.4, 7.2, 7.2, 7.2, 6.4, 5.6, 6.4, 6.4, 6.0, 7.2, 6.4, 6.0, 6.4, 7.2, 8.0, 8.0, 6.4, 7.2, 8.4, 7.2, 8.4, 7.2, 8.4, 8.4, 7.2, 8.4, 8.4, 8.4, 8.4, 8.4, 8.8, 8.4, 8.4, 8.4, 7.2, 7.2, 7.2, 8.4, 10.0, 10.0, 10.0, 8.8, 8.4, 10.0, 10.0, 8.8, 10.4, 10.0, 10.0, 10.4, 10.8, 11.6, 12.8, 13.2, 13.2, 12.8, 12.4, 12.0, 12.0, 12.0, 12.0, 12.0, 12.0, 12.0, 12.0, 12.0, 10.0, 10.0, 10.0, 10.0, 8.4, 8.8, 10.0, 10.4, 11.2, 11.6, 10.8, 11.6, 10.8, 10.4, 10.0, 10.8, 10.4, 10.0, 10.4, 10.8, 11.6, 12.0, 12.4, 12.8, 13.2, 14.4, 13.2, 14.4, 15.2, 16.0, 15.2, 16.0, 15.2, 15.2, 14.4, 14.8, 13.2, 14.4, 12.8, 10.8, 11.6, 11.2, 11.6, 11.6, 10.8, 10.0, 8.4, 10.0, 8.8, 10.4, 10.0, 11.2, 11.6, 10.8, 11.6, 12.0, 11.2, 10.4, 10.8, 10.0, 10.8, 11.2, 10.0, 8.4, 7.2, 5.6, 2.8, 0.0, 0.0, 2.8, 2.8, 5.6, 8.4, 10.0, 11.2, 12.8, 14.8, 15.6, 14.0, 15.6, 15.6, 15.6, 15.6, 14.8, 13.2, 13.2, 12.8, 11.6, 10.8, 10.8, 10.0, 8.4, 8.8, 10.4, 10.4, 11.2, 10.0, 10.8, 10.4, 10.0, 10.0, 10.0, 10.0, 10.0, 8.8, 8.4, 8.0, 8.0, 8.4, 8.8, 10.0, 10.0, 8.8, 8.4, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.4, 8.8, 8.4, 8.0, 6.4, 6.0, 4.0, 4.0, 2.8, 4.4, 5.6, 5.6, 4.0, 2.8, 2.0, 2.0, 2.0, 4.0, 4.0, 6.0, 6.4, 7.2, 8.0, 7.2, 6.4, 6.0, 6.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 7.2, 6.4, 6.0, 6.0, 6.0, 6.0, 5.6, 4.4, 4.0, 2.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 2.0, 2.0, 4.0, 4.4, 2.8, 4.0, 4.4, 4.4, 6.0, 7.2, 8.4, 7.2, 8.4, 7.2, 7.2, 5.6, 6.4, 6.4, 7.2, 6.4, 6.0, 6.0, 6.0, 6.4, 7.2, 8.4, 7.2, 8.4, 8.4, 10.0, 10.0, 8.4, 7.2, 8.4, 7.2, 8.4, 8.0, 8.0, 10.0, 10.0, 10.0, 10.4, 8.8, 10.0, 10.4, 10.8, 10.0, 11.2, 12.0, 12.8, 12.8, 12.4, 12.4, 10.8, 11.2, 11.2, 10.0, 10.0, 8.8, 10.0, 10.0, 8.4, 8.8, 8.4, 8.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.0, 10.4, 10.8, 11.6, 12.4, 12.0, 12.0, 14.4, 14.8, 15.2, 16.0, 18.4, 19.6, 19.6, 21.2, 22.4, 22.4]};
function riverFx(){if(NMAP)return;const s=cam.s;if(!TL()||s<CDET)return;const n=RIV.x.length,i0=12,i1=n-18,Lr=(i1-i0)*2,t=performance.now()/1000,[xa,xb,ya,yb]=view(6);FXON=1;
 ctx.save();ctx.lineCap='round';
 for(let p=0;p<340;p++){const h1=Math.sin(p*12.9898)*43758.5453%1,h2=Math.sin(p*78.233)*12345.678%1,h3=Math.sin(p*39.425)*9876.543%1,a1=Math.abs(h1),a2=Math.abs(h2),a3=Math.abs(h3),
  v=5+a3*4,seg=22+a2*14,tr=a1*Lr+t*v,u=tr%Lr,ph=(tr%seg)/seg,cyc=Math.floor(tr/seg),o=(Math.abs(Math.sin((p+cyc*7.13)*3.7))*1.2-.6);
  const f=u/2,k=Math.min(i1-1,i0+Math.floor(f)),q=f-Math.floor(f),x=RIV.x[k]+(RIV.x[k+1]-RIV.x[k])*q,y=RIV.y[k]+(RIV.y[k+1]-RIV.y[k])*q;
  if(x<xa||x>xb||y<ya||y>yb)continue;let tx=RIV.x[k+1]-RIV.x[k],ty=RIV.y[k+1]-RIV.y[k];const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
  const hw=Math.max(1,RIV.w[k]*.5-1.2),px=x-ty*o*hw,py=y+tx*o*hw,ln=1.6+a2*1.8;if(wPt(px,py)===0||wvIn(px,py))continue;
  const [X0,Y0,kk]=PJ(px-tx*ln,py-ty*ln),[X1,Y1]=PJ(px,py);if(!(kk>0))continue;
  ctx.globalAlpha=Math.sin(Math.PI*ph)*.5;ctx.strokeStyle='#eafcff';ctx.lineWidth=Math.max(1,s*kk*(.16+a3*.12));ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke()}
 ctx.restore()}
/* ١٥ ديسمبر ليلاً: فيديوهات الماء من جيمني (الشلال، المستنقع، قطع النهر ١–٤) — كل فيديو مقصوص على الماء ولوب ناعم، وماسك ناعم يخلي الماء بس يتحرك فوق مكانه بالخريطة (طبقة mwcv). الفيديو يشتغل بس إذا مكانه ظاهر بالشاشة ومن زوم CDET */
const WV={wf:[30.5,25.75,114.75,102.0],r1:[77.75,87.0,146.0,247.0],r2:[71.25,219.0,144.75,379.0],r3:[71.5,347.0,186.5,437.0],r4:[135.0,402.0,295.0,471.5],sw:[57.0,628.5,118.25,692.75],s1:[846.9,99.85,904.2,145.45],bl:[320.25,592.0,437.0,668.0],r5:[250.0,431.0,399.25,519.0],r6:[354.75,476.0,403.5,592.0]}/* ١٦ ديسمبر: البحيرة الصغيرة والكبيرة والنهر ٥ و٦ */;let WVS=null;
function wvInit(){WVS={};for(const k in WV){const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.src='wv_'+k+'.mp4?v='+(k==='r1'?4:k==='r5'?3:1);WVS[k]={v,m:img('wv_'+k+'m.png?v='+(k==='r1'||k==='r5'?4:1)),b:WV[k],on:false,t:0,c:null}}}
const wvLive=o=>o.on&&o.v.readyState>=2&&!o.v.paused;
function wvIn(x,y){if(!WVS)return false;for(const k in WVS){const o=WVS[k],b=o.b;if(x>b[0]+4&&x<b[2]-4&&y>b[1]+4&&y<b[3]-4&&wvLive(o))return true}return false}
function gmWater(){if(NMAP)return;if(!wcv)return;const c=wctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,wcv.width,wcv.height);if(!WVS)wvInit();
 const s=cam.s,act=GMON&&GTON===2&&s>=WVMIN&&FLA<.98,[xa,xb,ya,yb]=view(2),now=performance.now();
 for(const k in WVS){const o=WVS[k],[x0,y0,x1,y1]=o.b,vis=act&&x1>xa&&x0<xb&&y1>ya&&y0<yb;
  if(!vis){if(o.on){o.v.pause();o.on=false}continue}
  FXON=1;WVFX=1;
  if(!o.on||(o.v.paused&&now-o.t>2000)){o.on=true;o.t=now;const p=o.v.play();if(p&&p.catch)p.catch(()=>{})}
  if(o.v.readyState<2||!ready(o.m))continue;
  const vw=o.v.videoWidth,vh=o.v.videoHeight;if(!vw)continue;if(!o.c){o.c=document.createElement('canvas')}if(o.c.width!==vw||o.c.height!==vh){o.c.width=vw;o.c.height=vh}
  const g=o.c.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(o.v,0,0,vw,vh);g.globalCompositeOperation='destination-in';g.drawImage(o.m,0,0,vw,vh);{const nk=GNK();if(nk>0){g.globalCompositeOperation='multiply';g.fillStyle=`rgb(${Math.round(255*(1-.74*nk))},${Math.round(255*(1-.53*nk))},${Math.round(255*(1-.22*nk))})`;g.fillRect(0,0,vw,vh);g.globalCompositeOperation='destination-in';g.drawImage(o.m,0,0,vw,vh)}}g.globalCompositeOperation='source-over';
  c.setTransform(gd,0,0,gd,0,0);c.imageSmoothingEnabled=true;c.globalAlpha=1-FLA;c.drawImage(o.c,SX(x0),SY(y0),(x1-x0)*s,(y1-y0)*s);c.globalAlpha=1}}
/* ١٧ ديسمبر: نحمّل فيديوهات الماء وصورة الخريطة بالخلفية — بس بعد ما تخلص صور المدينة (عشان ما تبطّئ فتح اللعبة)، وحدة ورا وحدة */
(()=>{const go=()=>{try{if(!WVS)wvInit();const ks=Object.keys(WVS);let n=0;
  const nx=()=>{if(n>=ks.length)return;const o=WVS[ks[n++]],v=o.v;let d=0;const done=()=>{if(d)return;d=1;if(!o.on)try{v.pause()}catch(e){}setTimeout(nx,300)};v.addEventListener('canplaythrough',done,{once:true});setTimeout(done,9000);v.load();const p=v.play();if(p&&p.catch)p.catch(()=>{})};
  setTimeout(nx,1500)}catch(e){}};
 /* ١٧ ديسمبر: أرض الخريطة الصغيرة تتحمل أول ما تكتمل المدينة، والكبيرة بعدها بثانيتين، والماء بعد ٦ */
 const gm=()=>{const nn=(window.NIGHTK&&NIGHTK()>=.5);img(nn?(NMAP?'gm_3cs.webp?v=2':'gm_3ns.webp?v=2'):(NMAP?'gm_3cs.webp?v=2':'gm_3s.webp?v=2'));setTimeout(gmNear,700);setTimeout(()=>img(nn?(NMAP?'gm_3c.webp?v=2':'gm_3n.webp?v=2'):(NMAP?'gm_3c.webp?v=2':'gm_3.webp?v=2')),3000)};
 /* ١٧ ديسمبر: نحمّل مسبقاً قطع الأرض الواضحة اللي حول قلعتك (اللي تطلع أول ما تفتح الخريطة) عشان تبين كاملة من أول ضغطة */
 const gmNear=()=>{try{let me=WD&&WD.me;if(!me){const pp=P||loadMap(),h=pp&&pp.home;if(h)me={x:h[0],y:h[1]}}if(!me)return;const nn=GNK()>=.5,u=MS/16,i0=Math.floor(me.x/u),j0=Math.floor(me.y/u),im=Math.floor(XMIN/u);
  for(let i=i0-1;i<=i0+1;i++)for(let j=j0-2;j<=j0+2;j++)if(i>=im&&i<=15&&j>=0&&j<=15)(NMAP||img((nn?'gmun_':'gmu_')+i+'_'+j+'.webp?v=2'));
  const v=MS/8,a0=Math.floor(me.x/v),b0=Math.floor(me.y/v);for(let i=a0-1;i<=a0+1;i++)for(let j=b0-1;j<=b0+1;j++)if(i>=Math.floor(XMIN/v)&&i<=7&&j>=0&&j<=7)img(NMAP?'gmbt_'+i+'_'+j+'.webp?v=1':(nn?'gmtn_':'gmt_')+i+'_'+j+'.webp?v=1')}catch(e){}};
 /* ١٧ ديسمبر: الآيفون (خصوصاً وضع توفير الطاقة) يمنع الفيديو يشتغل لحاله — أول لمسة بالشاشة نشغّل فيديوهات الماء ونوقفها، وبعدها تشتغل عادي، وكل لمسة تكمّل الواقفة */
 const wvKick=()=>{try{if(TL()){evVid('evt_castle.mp4?v=2',true);evVid('evt_shield.mp4?v=1','lum')}}catch(e){}try{for(const k in EVV){const o=EVV[k],v=o.v;if(o.on){if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{})}}else if(!o.pr){o.pr=1;const p=v.play();if(p&&p.then)p.then(()=>{if(!o.on)v.pause()}).catch(()=>{o.pr=0});else if(!o.on)v.pause()}}}catch(e){}try{if(!WVS)wvInit();for(const k in WVS){const o=WVS[k],v=o.v;if(o.on){if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{})}}else if(!o.pr){o.pr=1;const p=v.play();if(p&&p.then)p.then(()=>{if(!o.on)v.pause()}).catch(()=>{o.pr=0});else if(!o.on)v.pause()}}}catch(e){}};
 addEventListener('touchend',wvKick,{passive:true,capture:true});addEventListener('click',wvKick,{passive:true,capture:true});
 const wait=()=>{const f=()=>{setTimeout(gm,300);setTimeout(go,6000)};if(document.readyState==='complete')f();else addEventListener('load',f,{once:true})};wait()})();
/* ماسك العوائق من الصورة (٥٠٠×٥٠٠، كل خانة ٢ وحدة): شجر وجبال وماء وجروف — ما ينحط عليها موارد ولا برابرة ولا قلاع */
const GMK=(()=>{const r='0,9r2,5,v,6,21,5,l,6,z,5,7,6,u,6,7a,7,u,7,8,6,1l,8,8,i,o,t,t,8,4t,6,2a,9,r,9,6,7,1i,c,5,m,m,v,p,b,19,d,35,a,4,8,1t,i,k,n,1h,18,g,12,j,g,q,9,2,j,32,o,1r,j,i,p,1g,18,7,1d,h,g,8,d,4,y,2z,r,1n,o,d,t,1c,1a,5,1g,c,j,5,1i,2z,r,1m,s,8,y,18,30,7,27,2z,r,8,9,14,t,6,10,16,32,6,28,2z,s,6,a,13,u,6,11,15,32,6,28,30,17,13,v,4,12,14,34,4,j,3,1m,31,17,12,x,3,14,1,5,w,3r,3,1m,32,16,y,2e,t,3p,8,1m,32,17,w,2g,r,2e,2,1a,8,1n,31,18,5,8,h,2i,q,2e,d,z,b,1n,2y,1n,c,2l,p,2f,e,s,h,1o,2z,1r,5,2m,p,2f,e,s,h,y,3,r,2v,4i,p,k,1,1z,9,r,h,z,f,l,2p,4i,p,k,4,1z,7,q,h,y,h,k,2p,4o,j,k,7,1w,6,r,h,y,h,k,2p,9,2,4d,j,j,4,20,2,v,h,x,i,k,2p,7,6,4b,j,h,6,2x,g,x,j,k,2q,6,7,4a,j,e,9,2y,8,14,j,j,1x,b,w,4a,j,3n,4,16,j,j,1x,b,w,49,j,20,6,1j,1,19,i,j,1x,h,q,48,i,1o,3,9,9,2u,g,j,1x,h,p,49,i,1l,a,5,9,2u,2w,h,p,41,q,1k,q,1y,1,u,10,7,1p,h,o,3m,2,e,p,1i,c,9,9,1w,3,b,2,g,10,7,1r,f,o,3k,5,d,o,1i,c,e,5,1u,7,9,5,h,w,8,1q,d,n,3j,f,6,n,1k,c,j,1,1s,m,h,w,a,1p,b,o,3f,1b,1l,b,k,7,1l,n,h,w,a,1q,9,p,2u,5,e,y,5,a,1l,b,m,5,1j,p,h,x,a,1p,9,o,2v,6,d,y,6,9,1l,b,m,5,1l,o,g,x,b,1n,c,m,2v,7,b,z,b,3,1m,b,m,7,v,7,h,p,f,w,f,1k,c,m,2u,8,b,v,g,1,1n,b,m,8,t,8,m,o,b,w,f,1k,d,l,2t,9,7,y,25,c,l,9,s,k,f,1,5,e,a,w,f,1k,k,e,2t,1e,23,f,k,8,v,i,m,d,a,w,f,1k,k,e,2u,1d,21,h,k,7,10,e,m,e,9,u,h,1l,j,f,30,16,b,1,1p,h,k,7,11,c,o,d,7,w,g,1m,j,n,2s,16,a,4,1n,i,j,2,19,9,q,b,6,x,g,1n,i,n,2s,19,6,a,1k,g,j,2,1b,7,s,9,5,y,g,1n,h,o,2s,1a,5,b,1n,c,g,5,1b,1,z,8,5,y,g,1m,h,p,2s,1t,1k,c,g,5,2c,6,6,y,g,1m,g,q,2g,4,6,1w,1j,d,d,7,2d,4,8,x,g,1l,f,s,2g,5,5,1y,1h,d,d,b,1m,b,c,4,9,v,l,1h,e,t,2f,6,5,1y,1h,d,d,a,1n,c,b,4,k,k,l,1g,f,o,2k,29,1e,g,d,a,1m,d,b,4,r,c,m,1g,e,j,2p,2a,1e,g,b,c,1m,e,a,4,r,9,p,1f,f,j,2p,2a,1i,c,a,a,1p,f,7,6,s,3,u,1f,c,m,2p,2b,1h,c,7,4,6,3,1p,f,7,6,1q,1e,a,n,2r,2a,1h,c,6,5,1y,f,6,8,1p,1e,a,n,2y,24,1g,d,5,5,1y,g,5,8,1p,1e,a,n,2y,25,1y,4,1y,g,5,b,1n,1d,g,g,2z,25,1z,3,1y,e,7,c,1n,1b,h,g,2z,25,40,d,8,d,1m,1b,i,e,31,24,3z,c,a,d,1m,1a,k,b,33,1s,5,7,3i,2,f,b,d,b,a,a,12,19,l,b,33,1s,6,5,3b,b,g,8,f,v,11,19,l,b,36,1p,3l,e,12,u,10,1a,l,b,37,1o,1j,1,20,f,13,y,u,1b,l,b,38,1n,1j,1,6,1,1t,h,13,w,u,1b,k,c,5,4,2z,1n,18,3,5,d,1q,i,13,x,s,1c,k,5,6,a,2z,1n,18,l,1q,i,15,v,s,1c,l,4,6,a,2z,1p,16,j,1s,h,1e,n,r,1d,m,3,6,a,2z,3,9,1d,15,f,1x,h,1m,i,8,1,f,1d,v,b,2u,7,9,19,1e,a,1y,f,1q,v,9,1d,u,c,2q,a,9,19,1e,a,1y,e,1x,7,6,d,9,1d,t,d,2p,a,a,18,1e,8,20,d,f,6,1d,7,7,c,9,1e,o,i,2o,6,e,s,8,8,1f,4,13,2,z,c,f,7,1c,5,9,c,9,1e,q,m,2i,1,l,o,e,1,2i,9,10,b,f,7,1c,5,9,c,9,1e,x,g,2h,1,p,f,2z,d,15,5,f,9,1a,5,9,c,9,1e,y,f,37,f,2z,e,1e,2,7,e,16,5,9,1y,10,f,36,f,2y,h,18,7,6,d,16,6,a,1x,11,f,35,6,37,i,17,8,5,9,1a,6,a,1w,13,e,35,6,36,j,17,k,1c,6,a,a,9,1b,15,d,34,7,37,i,18,3,5,c,1c,6,b,9,9,19,x,1,9,d,34,7,37,i,1a,1,5,b,1d,6,b,6,c,19,p,b,7,d,33,7,39,g,1b,1,5,6,1i,6,w,16,q,a,7,d,34,5,3b,e,1i,6,1i,7,v,16,q,a,7,d,6k,c,1k,6,1i,a,s,16,q,u,6k,c,1j,7,1h,c,r,1b,l,u,6l,b,1k,5,15,1,c,c,r,1c,k,u,6r,4,2v,2,c,e,m,1e,j,w,9o,4,b,d,m,1f,k,v,9o,9,8,b,m,1f,n,t,9j,e,9,9,m,1f,n,u,9i,e,b,7,m,1e,o,u,9i,e,c,6,o,1c,r,s,9h,d,e,5,o,1c,r,s,74,1,2c,c,f,5,o,1c,r,s,73,2,2a,d,g,5,o,1c,s,r,73,2,2a,d,g,5,q,1b,v,m,74,5,27,d,r,4,g,1b,v,m,74,4,29,c,q,6,f,1b,v,l,6y,9,2h,6,q,7,e,1a,w,l,6x,a,2h,5,f,2,7,c,c,1a,w,k,6y,a,31,2,7,d,b,1a,v,k,6z,a,30,3,7,e,a,1a,t,k,71,a,30,3,6,f,a,1a,s,j,74,9,30,3,6,f,a,1a,q,l,77,8,2w,5,6,f,a,1a,j,s,78,8,2v,5,5,g,9,1b,i,q,7f,4,1r,4,z,6,5,g,8,1c,i,q,7f,4,1r,4,z,q,8,1d,i,q,7g,3,1q,6,y,p,9,1d,i,q,7g,3,1l,d,o,2,6,k,e,1d,e,u,7g,2,1l,g,m,2,7,d,k,1e,d,u,92,h,m,2,7,d,k,1e,d,u,92,h,m,2,8,c,k,1e,g,r,5,1,8v,i,m,2,8,c,c,2,6,1e,h,11,8q,i,f,9,a,a,b,4,5,1e,i,g,8,c,8q,h,g,c,8,9,b,1q,f,f,9,c,8r,f,h,c,a,5,c,1s,e,f,9,c,8r,e,i,e,o,1u,d,f,9,c,8r,e,g,g,n,1v,d,f,9,c,8r,e,g,g,m,1w,d,f,a,c,8r,d,g,g,m,1w,d,f,b,b,8y,5,m,d,j,1w,e,g,c,8,9q,d,j,1w,e,h,b,4,a0,9,g,1x,e,h,e,1,a7,1,i,1w,e,i,b5,1v,e,i,b8,1t,d,i,5j,1,5o,1t,d,j,5i,1,5o,1u,c,o,5d,1,5q,1t,b,r,5a,1,5q,1t,a,s,53,b,5n,1t,a,s,53,h,10,5,4c,1s,b,s,53,h,z,6,4c,1s,b,s,52,i,y,7,4d,1q,c,s,52,i,y,8,4d,1n,e,t,51,i,8,1,p,8,4e,1j,h,s,4y,m,5,4,o,9,4e,1j,h,r,2r,4,23,b,5,7,5,4,o,9,4e,1j,a,v,2r,8,20,d,5,7,5,4,n,9,40,2,f,1h,9,v,2r,a,1y,e,5,g,n,9,3r,a,h,1f,a,v,2r,a,1x,f,9,9,r,8,3r,8,j,1e,b,v,2r,b,1w,f,b,7,s,5,3t,8,n,1a,b,v,2q,d,1v,f,b,7,4q,8,o,17,9,z,2q,d,1u,g,d,5,5,1,4k,8,o,15,b,y,2r,d,1u,g,d,5,5,2,4j,8,o,15,b,x,2s,c,1v,g,d,b,4i,a,o,15,e,u,2p,f,1x,e,j,5,4i,a,5,3,g,15,f,s,2p,g,1x,e,j,5,4l,d,h,16,g,j,2x,g,1y,d,k,2,4w,4,h,16,g,j,2v,i,1z,k,5a,4,h,16,g,j,2v,j,27,b,5a,4,h,16,g,j,2v,g,2c,9,5c,2,e,1a,f,j,2v,e,2f,7,5e,1,g,18,b,n,2v,e,2f,7,5e,5,c,18,9,p,2w,d,2g,1,5j,4,d,18,9,q,2v,3,5,5,80,4,d,18,9,q,33,5,l,7,78,4,d,18,9,q,33,4,l,9,6x,3,7,4,d,18,g,k,3r,9,6x,b,g,18,g,k,3r,a,6z,8,g,18,7,2,7,k,3q,b,6z,8,g,18,6,3,7,k,3p,d,6y,8,f,19,5,4,7,l,3o,d,6y,8,f,19,5,4,7,l,3o,d,6y,8,h,1a,5,1,7,m,3l,e,6s,b,l,1a,d,y,38,d,6u,b,l,1a,d,z,36,d,6v,b,l,1a,c,z,34,g,6r,f,l,1a,c,w,36,h,3i,5,34,2,9,4,l,19,d,w,36,h,3h,7,3e,4,l,19,c,x,36,g,3i,7,3e,4,k,1a,c,x,36,e,3j,8,3e,4,k,1a,c,x,36,d,3k,8,3e,6,i,1a,c,y,35,d,3j,9,3d,7,i,1a,c,y,9,1,2u,e,3j,8,3j,3,h,1,6,13,c,z,7,2,2u,d,3k,8,40,4,7,12,c,10,6,2,2v,a,3n,6,2y,2,1c,12,8,1c,30,4,3q,2,30,3,8,4,z,12,7,1d,30,4,6s,3,8,2,11,12,6,1f,9v,3,8,2,11,12,5,1k,9o,6,8,2,b,1,p,12,b,1g,9m,7,7,2,7,6,j,19,9,1h,9n,5,6,3,7,4,k,1a,9,1j,9l,e,10,15,9,1n,9h,e,10,15,9,1n,5,4,r,2,8g,2,1b,15,9,1,5,1h,5,4,n,8,9r,15,f,1q,n,a,5,2,9i,15,f,1q,m,k,e,3,91,13,f,1r,l,h,f,6,6,4,81,2,n,14,e,m,5,10,k,i,7,e,5,7,7m,4,9,7,i,14,e,k,8,15,e,e,b,e,5,8,n,5,6s,5,9,8,h,14,e,e,f,14,e,e,b,e,5,c,i,7,4l,5,1u,c,5,c,h,14,e,4,q,13,e,e,b,w,g,9,4j,7,1v,j,7,1,e,17,19,12,c,g,a,x,g,9,4j,7,1w,i,7,1,c,19,1c,10,9,i,7,10,g,a,4h,8,1w,i,j,1m,11,10,7,j,5,14,d,c,4g,8,1w,f,m,1m,12,10,6,1s,d,c,4f,9,24,7,k,1o,13,w,9,1s,5,1,5,e,4f,8,26,6,h,1r,13,w,a,2g,4f,8,26,6,f,1u,13,v,a,2f,4h,6,27,6,f,1u,13,v,a,2d,4k,4,28,4,h,1t,14,v,a,2c,7i,1s,15,z,6,2c,63,4,1a,1s,16,3h,62,6,19,1s,16,3h,61,9,h,4,m,1s,15,2a,c,w,61,9,h,4,n,1r,13,22,5,5,c,w,60,a,g,5,6,3,e,1r,13,21,7,3,d,w,60,d,h,1,6,5,e,1q,11,22,o,w,5y,e,h,1,6,5,e,1r,z,23,p,z,5v,d,h,1,6,5,h,1o,y,22,r,z,5v,d,h,7,m,1p,w,21,v,x,5x,b,h,7,m,1q,v,21,v,x,62,6,h,7,m,1q,v,i,7,1c,v,w,64,4,i,7,m,1q,w,h,9,c,a,o,v,v,6r,7,n,1p,g,4,d,g,9,c,a,o,v,v,6p,7,p,1s,c,6,q,1,a,c,a,n,v,w,6p,7,p,1s,b,8,10,c,a,i,z,x,6l,b,p,1s,a,9,11,1,5,5,a,d,14,x,6m,a,p,1v,7,9,17,9,6,6,1a,z,6l,a,o,1x,5,b,17,7,7,6,1b,y,6l,c,l,2e,1k,7,1g,u,6k,c,l,2e,1j,8,1k,q,6k,e,g,2h,1j,8,1k,q,6j,f,9,2,5,2h,1k,7,1k,q,6j,f,9,2s,1g,7,1k,p,6k,3h,1g,6,1a,2,8,p,6k,3h,2v,3,7,p,6l,3i,7,3,2k,3,6,q,6l,3i,7,7,2g,y,6k,3k,a,4,2k,t,6l,c,9,2z,a,4,2k,s,6m,c,9,2z,a,3,2l,r,6q,8,a,2z,a,3,2l,j,71,1,e,2y,b,3,2l,j,7g,2y,b,3,2e,q,7g,2y,9,5,2e,q,7f,2z,7,7,2e,q,7f,2z,7,9,2c,6,5,g,7f,30,5,b,2a,6,5,g,7i,2x,5,4,2h,5,6,h,7i,2y,2n,6,7,h,7h,2y,2n,6,7,h,7i,2x,2n,6,8,i,7h,2w,2n,4,a,j,7g,2w,2j,1,h,j,7g,2v,2k,1,i,i,7g,2u,2h,5,i,i,7h,2s,2a,1,7,5,i,j,7h,2q,2a,7,p,n,7d,2l,2f,7,p,n,7d,1b,8,10,2g,8,p,r,79,18,o,e,5,3,2j,5,o,t,79,18,o,d,3k,u,78,19,o,4,3t,u,77,1a,p,3,3t,10,71,1a,q,1,3u,11,6z,1b,7,1,4c,13,6x,1c,5,4,4b,13,6w,1d,5,5,20,1,29,14,6u,1p,1s,a,25,16,6u,1p,1d,6,9,b,1p,7,7,18,6s,1q,1f,4,9,c,1n,9,5,19,6s,1q,1s,c,1o,1l,6t,1q,1s,d,1n,1l,6t,1q,1s,e,1m,1k,6w,1s,1o,e,1m,1j,6z,1r,1n,e,1m,1j,6z,1s,1k,g,1m,1j,70,1r,1j,g,1l,1l,2v,1,45,1q,1i,f,1l,1m,2v,4,43,1y,19,g,1k,1m,2v,6,42,1z,s,2,e,g,1j,1n,2v,6,42,1z,r,3,e,e,1l,1n,2v,7,41,20,q,8,b,b,1m,1n,2s,a,3x,24,q,8,c,a,1m,1n,2q,c,3w,25,w,2,24,b,5,1c,2p,c,3i,2,b,26,31,a,7,1d,2o,e,3f,4,9,26,32,a,7,1f,2q,6,3i,5,9,26,7,3,2s,6,b,1g,5,1,2j,4,3k,5,9,26,6,6,2r,4,c,1o,65,6,8,26,6,9,33,1q,64,j,5,1w,6,4,38,1q,64,j,5,1w,6,2,3a,1q,65,i,8,21,38,1s,65,i,8,21,38,1s,65,i,8,21,38,1s,65,i,b,1y,38,1u,63,l,8,1z,37,1v,1h,3,4i,n,6,24,32,1w,1f,6,4g,e,5,4,7,23,30,1z,1e,6,z,2,3c,h,5,4,7,23,2z,21,1d,7,w,5,34,o,5,4,7,23,2z,21,1c,8,w,5,34,o,5,4,7,23,2y,22,1c,8,w,4,35,o,5,4,7,23,2x,22,1b,9,47,n,f,1n,6,b,2x,21,1c,8,4b,p,6,1q,7,b,2x,21,1c,8,4c,o,6,1q,7,b,2y,20,1d,6,4e,8,5,a,6,1q,7,9,30,1z,1f,4,4g,7,5,a,6,1q,7,8,2t,1,7,1z,60,6,5,a,6,1q,7,8,2s,2,7,1y,62,3,8,9,6,1r,6,8,v,1,1t,5,7,1y,6d,2,5,2,6,1r,6,8,r,7,1r,21,5,3,36,2,3d,1z,7,7,q,9,1p,22,3d,5,3b,20,6,a,m,a,1p,g,6,1g,3d,5,3b,20,6,c,k,b,1o,g,6,1g,3d,4,3c,20,6,d,i,d,1x,5,7,1g,20,4,w,2,b,3,3b,23,5,e,h,d,1y,3,b,1i,1v,4,s,6,5,1,5,1,3c,2o,g,d,2c,1f,1z,3,p,f,5,1,3c,2o,g,d,2c,1f,2r,l,3b,2p,g,d,2c,1e,2q,n,3a,2r,d,e,2d,1e,2p,o,3a,2s,b,d,2f,1e,2p,o,3a,2x,5,d,2f,v,5,e,2q,o,3b,2v,6,d,2f,n,d,7,2x,o,3e,2r,7,d,2f,n,d,6,2y,o,3e,2l,5,1,8,c,2f,c,7,4,f,1,2y,r,3f,2k,f,a,2h,a,8,4,3h,o,3g,2j,h,3,34,3,3i,m,3i,2i,7b,5,5,8,3l,2a,7k,4,8,4,3m,2a,6k,1,51,2a,6i,5,4y,2b,6i,6,4v,2d,6j,4,4w,2d,bi,2c,bk,2c,v,3,al,2d,u,5,68,2,s,4,3e,22,6,5,u,7,65,c,k,3,3e,1z,d,1,d,2,f,7,64,f,i,3,3f,1y,d,6,6,5,e,2,6a,e,41,1x,d,7,5,6,d,2,6e,a,41,1x,d,6,6,5,9,7,6e,a,43,1v,e,3,k,9,6e,a,45,1t,f,1,l,9,6e,8,48,1s,11,b,6c,8,49,1r,11,5,6i,8,49,1v,x,5,6j,6,4a,1v,x,4,6o,2,4a,1w,w,4,6o,2,4a,1w,w,4,6o,2,4a,23,o,5,6o,2,43,2b,j,9,6o,4,40,2d,i,9,6o,5,3e,7,9,2i,h,b,6o,3,3f,9,7,2i,h,b,a6,2z,f,d,a5,2z,f,e,a4,2z,f,e,a4,2z,f,e,a4,2z,d,f,a4,32,a,f,a4,35,7,f,a4,36,6,g,a4,3s,a3,3s,a4,3r,a6,36,9,a,a7,35,ar,34,as,2o,7,9,as,2n,9,8,as,2m,bc,2k,bc,2k,bc,2k,bc,2k,bc,2k,bc,2,6,2c,bc,2,6,2d,57,3,2h,5,3f,2,6,2d,56,6,2e,8,3a,5,7,2c,55,8,2d,8,39,6,8,2b,55,8,2d,8,38,7,8,2a,56,8,2c,9,38,8,7,2a,55,9,1x,2,c,a,37,9,7,7,5,1y,54,a,1v,5,a,a,37,9,k,1y,h,4,4j,9,1w,6,9,a,37,9,l,1x,f,7,4i,8,1x,6,9,9,1k,2,1m,8,n,1w,e,8,4i,7,b,2,1k,7,9,8,1l,2,1n,6,q,1u,e,9,4k,2,c,4,1i,p,1l,2,2j,1u,d,a,4k,2,c,9,6,2,15,p,1l,3,2j,1t,d,b,4j,2,b,a,6,3,z,u,1h,9,2i,1t,b,c,4j,2,7,e,5,4,y,v,1h,c,2g,1s,6,h,4j,2,7,n,x,w,1h,d,2f,1s,9,d,4k,10,t,x,7,1,1b,9,2g,1s,9,c,4k,12,r,10,5,4,1a,4,2j,1r,a,b,4f,1,5,12,q,1b,8,3,3d,3,7,1p,b,9,4c,1c,q,1b,7,4,3d,3,7,1p,e,3,48,1k,o,1c,7,8,39,4,6,1p,4n,1n,j,1v,38,5,6,1p,45,8,6,1s,i,1z,34,5,6,1p,43,28,h,21,30,8,5,1q,45,25,f,24,2z,24,45,25,f,24,30,3,5,1w,3u,2,8,25,g,23,31,2,5,1w,3t,4,7,25,h,22,38,1w,3q,7,7,25,h,22,38,1w,3p,8,7,25,h,21,39,1v,1l,7,1x,2l,h,1w,3c,1x,1k,9,1w,2l,h,1w,3c,1x,1j,b,1u,2m,h,1w,3c,1x,1j,b,1s,2o,h,1w,3b,1y,1i,d,1r,2m,l,m,5,13,3b,1y,1i,e,1q,2l,m,m,5,5,5,t,3b,1y,1i,e,1o,2n,o,k,5,5,5,s,3c,1y,k,7,r,e,1o,2n,o,k,5,5,5,s,3d,1x,k,e,i,f,1m,2p,p,k,5,5,5,a,9,5,3k,1u,h,i,g,g,1o,1f,6,11,r,j,5,5,5,3,h,4,3k,1u,g,j,f,f,1q,1f,6,9,5,c,7,4,11,8,6,4,5,2,j,2,3n,1t,a,v,8,g,1q,1f,6,9,5,c,1c,8,7,2,4i,1q,b,x,6,g,1q,1f,6,9,8,8,1d,4,4w,1p,8,11,5,f,1t,1d,6,9,b,2,1g,4,4w,1p,7,1m,1w,1a,7,8,6t,1p,7,1k,1z,19,e,1,6t,1p,7,16,7,4,24,10,5,3,d,1,6t,1o,8,16,2g,m,5,8,5,2,e,4,6q,1o,8,16,2j,j,6,7,l,5,6j,1,5,1o,8,16,2j,j,6,7,l,6,6g,1w,8,16,2j,d,5,1,y,7,5v,5,b,20,6,18,2j,c,15,7,2s,1,31,8,8,3f,2j,9,17,8,2q,6,2y,3x,2n,3,15,a,2p,8,2x,3y,3u,9,2q,8,2x,3z,3t,9,2q,8,32,3u,3u,7,2q,9,2u,3,5,3u,3w,1,2t,a,2t,4,5,3u,6p,b,2t,4,5,3s,6r,a,2u,4,5,3p,6v,9,2t,3x,6y,7,2t,3y,9s,1,5,3y,9r,4,6,3v,9q,5,6,3t,9s,5,6,3t,9s,5,6,3t,9q,7,6,3t,9p,8,5,3u,2x,3,6p,8,5,3x,2t,7,48,5,19,4,w,49,2u,8,46,7,17,6,u,4a,28,4,i,8,46,8,16,6,u,4a,27,6,g,9,48,6,d,6,n,6,u,4a,19,d,l,6,f,a,1e,4,k,6,21,5,7,f,k,6,s,3,5,44,18,h,i,6,e,b,1b,7,j,8,20,5,6,i,i,6,s,2,7,41,16,m,e,9,e,a,1b,9,i,8,20,t,g,8,13,3z,16,m,e,9,e,9,1b,b,h,9,1z,t,f,8,17,3w,x,v,f,7,g,8,1b,k,7,a,1z,t,g,7,17,3v,v,y,f,6,1q,2,7,l,6,b,1e,4,g,u,g,6,18,3q,z,z,f,3,1s,1c,1e,5,f,u,g,3,1d,1,5,3i,z,10,e,3,1s,1c,1h,1,f,x,e,3,p,3,r,3e,13,11,d,3,1r,1d,1w,z,d,3,o,5,q,3c,15,11,c,4,9,1,1g,1h,1u,y,c,4,8,3,5,d,z,2q,1g,14,a,5,8,3,1d,1k,1t,z,a,5,7,m,a,2,n,2q,1c,18,a,6,6,5,e,4,q,1o,1t,z,a,5,7,m,9,3,o,2p,1c,1d,5,h,d,5,q,1o,16,3,k,14,5,5,5,15,s,2g,z,2,7,23,d,5,q,1p,14,5,j,2o,s,2g,v,6,6,24,d,5,i,2,5,1w,x,3e,r,2h,s,2i,d,d,9,25,h,3,c,3g,p,2k,d,4,8,2i,d,e,8,25,d,7,6,3w,f,2p,7,31,7,2s,9,b,5,3y,a,8z,9,4h,6,92,6,4j,5,5fp'.split(','),a=new Uint8Array(250000);let p=0,v=0;for(const x of r){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return NMAP?nmDec(NMB):a})(),
 /* ١٦ ديسمبر: أماكن ممنوع البناء اللي حددها المطوّر على صورة الخريطة (النهر كامل، الغابات، الجبال، الأطراف…) ٥٠٠×٥٠٠ — المصدر tools/bmk_marks.jpg و tools/bmk500.png */
 BMK=(()=>{const r='0,4gc,1r,bu,27,bn,2c,bj,2i,bd,2p,b6,2x,6u,u,3b,35,5j,2,1,1,m,1b,36,3d,4v,2k,34,47,3z,2n,33,56,2z,2p,32,5b,2t,2q,32,5e,2p,2s,31,5f,2o,2s,31,5g,2m,2t,31,5h,2l,2t,32,5h,2m,2r,31,5i,2n,2r,2z,5j,2n,3u,1u,5m,2n,41,1l,5n,2n,48,1c,5p,2n,4b,18,5q,2n,4c,16,5r,2n,4e,13,5r,2o,4f,12,5r,2o,4g,10,5s,2o,4g,10,5s,2o,4h,z,5s,2o,4i,x,5u,2o,4i,w,5u,2p,4h,v,5v,2q,4h,u,5w,2r,4f,t,5x,2u,4c,s,5y,2w,4a,q,60,2y,48,o,62,2z,47,l,1x,e,3v,2z,46,k,1w,i,3t,2z,46,j,1s,o,3s,2z,46,i,1r,q,2v,o,a,2y,45,i,1r,r,2v,o,b,2x,45,i,1q,s,2v,p,a,2x,44,j,1p,t,2s,t,a,2w,43,j,1q,t,2s,t,b,2v,42,k,1p,u,25,3,k,t,b,2v,3z,n,1p,u,24,5,j,t,c,2u,3v,r,1o,v,23,7,i,u,b,2u,3q,w,1o,v,21,b,g,x,9,2t,3m,11,1m,w,1x,h,e,y,8,2t,3i,15,1m,w,1w,j,d,10,7,2s,3f,19,1l,w,1v,k,d,11,6,2s,3c,1c,1l,w,1u,k,e,11,6,2s,3a,1f,1j,x,1t,h,i,11,6,2s,38,1i,1i,w,1u,g,j,11,6,2s,36,1k,1i,w,1t,g,k,11,6,2r,35,1n,1h,w,1t,f,m,10,6,2r,33,1q,1g,v,1t,f,n,10,6,2r,31,1s,1g,v,1t,f,o,z,6,2r,2z,1u,1g,v,1t,f,p,y,6,2r,2y,1v,1g,u,1t,f,q,x,8,2q,2w,1y,1f,u,1t,f,q,x,8,2q,2v,1z,1f,u,1s,g,r,w,8,2q,2t,21,1f,t,1c,2,e,g,t,v,8,2q,2s,22,1f,t,1b,4,c,h,u,u,8,2q,2r,23,1f,t,1a,7,7,k,w,s,8,2q,2q,24,1f,t,19,y,15,i,a,2q,2o,26,1f,t,18,z,19,c,c,2q,2n,27,1g,t,17,y,1y,2q,2n,27,1g,t,16,z,1z,2p,2m,29,1f,t,15,10,1z,2q,2l,29,1g,t,13,10,20,2q,2l,2a,1f,u,12,10,20,2q,2l,2a,1g,u,10,11,20,2q,2l,2a,1h,u,y,11,22,2q,2k,29,1k,x,1,6,l,12,22,2s,2i,28,1q,10,k,11,23,2y,2c,27,1u,w,k,j,8,a,25,2y,2b,26,1x,t,l,h,d,5,27,2z,2b,21,22,p,n,h,2q,30,2a,1z,25,n,o,g,2s,30,2a,1x,26,m,p,f,2t,30,2a,1v,29,k,q,d,2w,30,2a,1s,2b,j,s,b,2x,30,2a,1r,2c,j,t,8,2z,30,2b,1p,2d,i,42,30,2b,1n,2e,i,42,30,2d,1j,2g,h,30,1,12,31,2d,1h,2h,h,2w,6,12,30,2f,1d,2j,g,2t,b,11,31,2h,18,2k,h,2r,d,11,31,2m,12,2l,g,2q,g,11,30,2t,t,2m,h,2p,h,11,30,2x,l,2q,g,2q,i,11,2z,68,g,2p,k,10,2z,68,f,2p,l,10,2z,67,f,2p,m,10,2z,67,f,2o,n,11,2y,67,e,2o,n,12,2y,68,c,2d,6,1,s,12,2y,68,b,2e,z,12,2y,6a,7,2g,z,13,2w,8x,z,14,2w,8x,z,14,2w,8w,10,15,2v,8w,z,16,2v,8v,10,16,2v,8u,10,18,2u,8s,11,19,2t,8s,12,19,2t,8r,12,1a,2s,8s,11,1c,2q,8s,11,1d,2q,8r,j,7,9,1g,2p,8s,h,1y,2o,8t,g,20,2n,8s,g,21,2m,8t,f,22,2m,8t,f,22,2m,8s,f,23,2m,8s,f,23,2m,8s,f,23,2m,8s,e,24,2n,8q,f,24,2n,8q,f,24,2n,8q,f,25,2m,8q,e,26,2m,8q,e,26,2m,8p,f,26,2m,8p,f,26,2m,8p,e,27,2m,8p,e,27,2m,8p,e,27,2m,8p,d,28,2m,55,8,3c,d,28,2m,53,c,3a,d,28,2m,51,f,39,c,29,2m,50,i,37,b,2a,2l,50,k,36,b,2a,2l,4z,n,35,9,2b,2l,4y,p,35,6,2c,2m,4x,r,5m,2l,4y,t,5j,2m,4x,v,5i,2l,4y,w,4w,3,h,2m,4x,x,4u,8,d,2m,4y,x,4u,b,7,2p,4x,x,4u,37,4y,w,4v,36,4v,10,4u,36,4w,z,4v,35,4x,z,4u,35,4y,z,4t,35,4z,z,4s,36,4z,z,4r,37,4z,z,4q,38,4z,z,4p,39,4z,y,4p,3a,4z,y,4n,3c,4z,x,4n,3e,4y,w,4n,3f,4z,u,4n,3h,4y,t,4n,3i,4z,p,4p,3k,4y,n,4q,3l,51,i,4r,3n,52,f,4r,3p,55,b,4q,3q,a5,3s,a3,3t,a2,3v,a0,3w,a0,3x,9y,3y,9y,3z,9w,40,9w,41,9v,42,9u,43,9t,45,9r,47,2t,b,6l,49,2r,b,6l,4a,2b,2,d,b,6l,4c,26,8,a,b,6l,4d,23,b,9,b,6l,4f,1z,e,8,b,6l,4i,1u,h,7,b,6l,4k,11,18,7,b,6l,4n,p,1i,6,b,6l,6v,5,b,6l,6v,5,b,6l,6w,4,b,6l,6w,4,b,6l,6x,3,b,6l,6y,6y,6y,6y,6z,6x,6z,6y,6z,6x,6z,6x,70,6x,70,6w,70,6w,71,6v,71,6v,72,6u,72,6u,73,6t,73,6t,73,6t,74,6s,74,6s,75,6r,75,6r,75,6r,76,6q,76,6q,77,6p,7b,6l,7d,6j,7j,6d,7j,6d,3z,5,3g,6c,3w,9,1q,1,1o,6c,3v,b,1m,9,1j,6c,3u,d,1k,b,1i,6c,3u,f,1g,e,1h,6c,3t,i,1c,h,1g,6c,3t,k,16,m,1f,6c,3s,p,r,x,1f,6c,3s,19,6,y,1f,6d,3r,1a,5,z,1d,6f,3q,1a,5,z,1d,6g,3p,1c,3,z,1d,6i,3o,1c,2,z,1d,6l,3l,1c,2,10,1c,6o,3i,1d,1,10,1b,7n,2l,2d,1b,7q,2j,2c,1b,7r,2j,2b,1a,7t,2i,2c,19,7t,2j,2b,19,7u,2j,2a,19,7u,2j,2a,18,7w,2j,29,17,7x,2k,29,16,7x,2k,29,15,7y,2k,29,13,80,2l,28,12,81,2l,28,12,81,2l,29,11,81,2l,29,12,80,2l,29,13,7z,2l,2a,13,7y,2l,2a,14,7x,2k,2c,13,7x,2k,2c,13,7x,2k,2d,12,7x,2j,2e,13,7w,2j,2f,13,7v,2j,2f,13,7v,2i,2h,13,7u,2i,2h,13,7u,2i,2i,15,7r,2h,2j,15,7r,26,2,9,2k,14,7r,22,b,3,2l,14,7r,20,e,1,2n,13,7r,1q,3d,12,7r,1l,3i,12,7r,1k,3j,12,7r,1j,3l,11,7r,1i,3m,11,7r,1h,3n,11,7r,1h,3n,11,7r,1h,3n,11,7r,1g,3n,12,7r,1g,3n,12,7r,1g,3m,13,7r,1g,3m,14,7q,1g,3l,15,7p,1i,3j,17,7o,1i,3j,17,7n,1k,3i,18,6p,b,l,1l,3i,18,6m,h,g,1o,3h,19,6k,n,7,1t,3g,19,6j,2r,3d,1a,6h,2u,3b,1a,6g,2y,38,1b,6e,33,34,1b,6e,3a,2x,1b,6d,3j,2p,1g,67,3n,2m,1i,64,3q,2j,1j,63,3t,2h,1j,63,3u,2g,1j,62,3w,2e,1k,62,3x,2d,1k,61,3z,2a,1m,61,40,29,1m,61,40,29,1m,2x,6,2y,41,28,1m,2w,8,2x,41,27,1m,2w,a,2w,42,25,1n,2v,b,2w,43,24,1m,2w,c,2v,43,24,1o,2t,d,2v,43,24,1p,2s,d,2w,43,23,1p,2r,f,2w,u,8,30,23,1r,2p,f,2x,r,c,2y,23,1r,2p,g,2z,m,f,2x,23,1r,2p,g,41,2w,23,1r,2o,h,42,2v,23,1r,2o,i,41,2v,25,1p,2o,i,42,2u,26,1o,2o,i,42,2u,2b,1j,2o,j,41,2u,2b,1j,2n,k,41,2u,2b,1j,2n,k,41,2u,2c,1g,2p,k,41,2u,2c,1g,2p,l,40,2u,2c,1e,2r,l,40,2u,2d,1a,2u,l,40,2u,2e,19,2u,m,3y,2v,2e,19,2u,m,3y,2v,2f,d,4,r,2u,m,3y,2v,2h,7,b,o,2u,n,3x,2v,33,d,31,n,3x,2u,6i,n,3x,2u,6j,n,3v,2v,6l,l,3v,2v,6m,k,3v,2v,6n,j,3v,2v,6o,i,3u,2w,6p,h,3u,2w,6q,g,3t,2x,6s,d,3u,2y,6u,9,3u,2z,aw,31,as,35,ac,3k,a8,3o,a5,3r,a3,3t,a2,3u,a1,3v,a0,3w,9z,3x,9y,3y,9y,3y,9x,3z,9x,3z,9w,40,9v,41,9v,42,9t,43,9s,44,9r,44,9s,44,9r,45,9r,45,9q,46,9q,46,9p,47,9p,46,9q,46,9p,46,9q,46,9q,45,9r,44,9s,43,9t,42,9u,41,9w,3y,9y,3x,a0,3t,a4,2y,8,j,a9,2t,b7,2o,bb,2k,be,2i,bg,2f,bs,24,bw,1z,7s,2,45,1x,7r,4,45,1w,7q,6,45,1v,7o,a,43,1v,7i,i,42,1v,77,u,40,1v,72,12,3x,1v,5k,a,13,1h,3n,1v,5a,n,x,1s,3f,1v,52,y,s,1y,3b,1w,4u,17,n,24,38,1w,4o,1f,k,26,37,1w,4i,1m,h,29,36,1x,4a,1u,f,2b,35,1x,43,22,d,2c,35,1y,3v,2b,8,2f,35,1z,3m,56,35,20,3g,5b,35,22,8,8,2w,5d,35,2k,2t,5e,35,2m,2q,5f,35,2n,2p,5f,35,2p,2n,5f,35,2q,2m,5f,35,2r,2l,5f,35,2s,2k,5e,36,2t,2j,5e,36,2u,2i,5e,35,2v,2i,5e,35,2w,2h,5e,34,2y,2g,5d,34,30,2f,5d,2g,b,c,32,2e,5c,2f,g,7,34,2e,5c,2e,3t,2d,2x,a,24,2d,3w,2c,2m,o,21,2c,3x,2c,2h,v,1y,2c,3z,2b,2e,10,1v,2c,41,2a,2a,17,1s,2b,42,2a,27,1e,1n,2c,43,29,24,5f,44,29,21,5h,46,28,1y,5j,47,28,1w,5k,49,27,1r,5o,4a,27,1o,5q,4c,26,1j,5v,4c,27,1d,5z,4e,26,18,64,4e,28,11,69,4e,9i,4f,9h,4f,9h,4f,9h,4g,9g,4g,9g,4g,9g,4g,9g,4h,9f,4h,9f,4h,9f,4h,9f,4i,9e,4i,9f,4h,9f,4h,9g,4g,9g,4g,9g,4g,9h,4f,9h,4f,9h,4f,33,4u,1k,4f,2j,5i,1g,4f,28,5w,1c,4g,1p,6i,19,4h,1e,6u,16,4i,12,79,13,4j,u,7i,10,4k,o,7r,w,4m,i,7z,q,4q,d,dm,7,96j'.split(','),a=new Uint8Array(250000);let p=0,v=0;for(const x of r){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return NMAP?new Uint8Array(250000):a})(),
 /* ١٦ ديسمبر: أماكن فتحها المطوّر للبناء (نقاط على الخريطة) — لو نص القلعة فيها تنفتح حتى لو حولها شجر أو علامة منع — المصدر tools/omk_marks.png و tools/omk500.png */
 OMK=(()=>{const r='8pe,4,dq,8,dm,b,dk,d,b1,5,2c,f,ay,9,2a,g,av,c,1w,5,7,i,7l,1,37,e,1t,9,5,i,2y,6,4e,7,e,5,2l,f,1r,c,3,i,2w,a,4a,b,a,9,1f,1,12,g,1q,e,2,i,2v,c,48,d,8,b,1b,7,z,h,1o,f,2,i,2u,e,46,f,6,d,18,a,x,i,1o,g,1,i,2t,g,44,g,5,f,16,c,k,4,8,i,1n,h,2,h,2s,i,43,h,3,h,14,e,h,9,5,i,1n,i,1,j,2p,j,43,h,3,h,13,g,f,b,4,i,1n,13,2m,l,43,h,3,h,13,h,d,d,4,h,1n,14,2k,m,43,h,3,h,12,i,c,f,3,g,1o,14,2k,n,43,g,3,h,12,i,b,g,4,f,1o,15,2i,p,43,f,3,h,12,i,b,h,4,d,1q,14,2i,q,44,d,3,h,12,i,a,i,5,b,1r,14,2i,q,45,b,5,g,13,h,a,i,6,8,1u,13,2h,s,46,8,6,f,14,g,b,i,8,4,1x,12,2h,s,47,6,8,d,15,g,b,i,2b,10,2i,r,4a,2,a,b,17,e,d,h,2d,y,2i,r,4o,7,1a,c,e,g,2g,v,2j,r,4q,3,1d,a,g,f,2g,u,2l,q,68,6,j,d,2i,g,1,b,2n,p,6y,b,2k,e,3,9,2p,n,70,8,2m,d,6,5,2t,k,73,4,2q,a,3c,c,9z,7,3g,9,do,6,1mr,5,dr,5,dr,5,dr,5,ds,4,90,4,4o,4,8y,8,4n,3,8x,b,dk,d,di,f,dg,g,dg,h,de,i,d3,6,5,i,d1,a,3,i,d0,c,2,i,cz,e,2,h,cy,g,1,g,cz,g,2,f,cy,i,2,d,cz,i,3,b,d0,i,4,8,d2,i,6,4,d4,i,df,g,dg,g,dh,e,dj,c,dl,a,54,1,8j,6,1y,3,32,4,al,7,31,3,aj,b,30,2,ai,d,30,1,ah,f,dh,g,df,h,df,h,df,h,df,h,32,1,ac,h,31,c,a2,h,31,c,a2,h,30,d,a2,h,30,d,a2,h,30,d,a2,h,30,d,a1,i,30,d,a1,i,30,d,a1,i,31,c,a2,h,31,c,a2,g,33,d,a1,f,34,b,a3,d,33,c,a5,b,33,c,a7,8,34,d,a9,4,35,f,dg,h,df,h,df,h,df,h,df,h,df,h,df,g,dh,e,di,d,dk,b,dm,9,do,6,dp,7,do,6,dp,6,dq,6,dp,7,dp,6,dq,6,dq,6,dq,6,dq,6,dr,5,dr,2,wf1,5,dq,8,do,d,di,f,dg,g,dg,j,dd,k,dc,k,dc,k,dc,p,d7,p,d8,o,d9,o,d9,o,d9,o,da,m,df,h,df,h,dg,f,di,e,dj,c,dl,a,6,3,df,6,7,5,dr,6,dp,9,dn,b,dk,e,di,i,de,p,d7,r,d6,r,d5,s,d5,r,d6,r,d6,q,d7,p,da,2,2,i,de,i,df,h,df,g,dh,f,di,d,dk,b,dm,8,dq,4,4lg,2,b,4,3,7,d2,8,6,i,cz,b,2,l,cx,10,cv,11,cu,13,ct,13,cs,14,cs,14,cs,14,cs,14,ct,13,ct,12,cv,10,cw,z,cy,x,d1,u,d3,j,dd,g,4,6,d5,i,1,9,d4,u,d2,v,d1,v,d2,v,d1,v,d1,v,d2,v,d2,u,d4,8,2,h,d7,4,4,h,dg,g,dh,e,77,5,67,c,76,9,66,a,76,b,66,7,77,d,di,f,dg,g,dg,h,cl,3,r,h,ci,8,p,h,ch,a,o,h,cg,d,m,h,cf,e,m,h,ce,g,l,g,cf,g,m,f,ce,i,m,d,cf,i,n,b,cg,i,p,7,ci,i,r,3,cl,h,df,g,dg,g,dh,e,dj,c,dm,9,dp,5,ra,4,dq,8,dn,b,dk,d,di,f,dg,g,dg,h,de,i,de,i,de,j,dd,k,dd,k,dc,l,dc,l,dc,k,dd,j,de,i,de,i,df,h,df,h,df,g,dh,e,dj,c,dl,a,do,7,9u0,4,dq,8,dn,b,dk,d,di,e,dh,g,dg,g,df,i,de,i,de,i,de,i,df,g,dg,g,dh,e,di,d,dk,b,dn,8,dq,4,4mk,7,do,a,dk,d,di,f,dh,f,dg,h,df,h,df,h,df,h,df,h,df,h,df,h,dg,f,di,d,dk,b,dm,9,dp,5,4t0,3,ay,6,2n,7,au,a,23,6,a,b,ar,c,20,9,8,d,ap,e,1o,7,3,c,5,f,an,g,1l,p,4,f,an,g,v,6,j,q,3,h,al,i,s,a,g,s,2,h,al,i,r,c,f,s,2,h,al,i,q,e,7,10,1,h,6,3,ac,i,p,g,5,11,1,h,4,8,a9,i,p,g,3,13,1,h,3,a,a9,g,p,i,1,14,1,v,a8,g,p,i,1,13,3,v,a8,e,q,1m,4,v,a8,c,i,6,3,1l,6,u,a9,a,h,9,2,1k,8,u,7t,6,2b,6,i,b,2,1i,b,s,7s,9,2w,d,1,16,3,7,e,r,7q,c,2u,f,1,e,2,o,p,r,6,1,7i,e,2s,h,1,c,3,m,r,q,4,7,7f,f,2r,h,2,a,4,g,x,q,2,b,7c,h,2q,h,4,7,6,e,y,q,1,d,i,4,6p,h,2q,h,i,c,z,15,7,g,6n,h,2q,h,j,a,11,14,5,j,6m,h,2q,h,l,7,12,15,3,l,6l,h,2q,h,1v,14,2,n,6k,h,2r,f,1x,13,1,p,6j,h,2s,e,1z,11,1,p,6k,f,2u,c,22,1q,6k,e,2v,9,27,1n,6l,c,2x,7,28,1m,6n,a,5e,u,1,q,6o,7,5h,s,2,q,cd,q,4,o,cf,o,5,o,ch,k,8,m,ck,g,b,k,cm,e,d,i,co,c,f,7,4,3,ct,9,dp,5,73j'.split(','),a=new Uint8Array(250000);let p=0,v=0;for(const x of r){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return NMAP?new Uint8Array(250000):a})(),
 EXK=(()=>{const r='0,g,1,1h,2,1,1,8,h,4q,1,1g,2,b,g,6m,e,6q,a,6q,c,6p,e,45,1,2i,e,6p,d,41,2,2o,9,41,1,2r,8,40,1,2t,b,6p,b,6s,c,3r,1,2w,d,6p,c,3p,1,30,b,6r,a,6r,9,6s,a,6r,b,6p,e,1,1,1e,1,56,e,3,1,1b,1,56,h,1a,3,56,j,19,2,57,j,18,2,57,j,17,3,57,m,13,4,34,4,20,p,z,4,2z,a,1,2,1w,p,2,4,q,9,1,2,2t,f,1v,w,k,i,2s,h,1,8,1k,x,h,t,2j,u,2,1,1d,10,e,u,2g,v,1,6,2,3,14,1,3,z,b,v,2f,17,15,12,a,x,1j,1,t,12,1,8,12,13,7,11,2d,1b,10,14,5,14,2b,1c,10,15,3,17,27,1e,y,2h,26,1g,x,2e,28,1h,x,2d,27,1d,1,5,w,2d,28,1c,3,4,x,2c,29,1j,x,1,2,1,1,26,2a,1j,11,25,2a,1k,2,1,z,24,28,1p,z,23,2a,1i,3,3,z,23,2a,1i,3,3,o,1,a,23,2a,1o,o,1,a,22,2c,1m,b,2,m,1t,6,5,2d,2,2,w,3,h,b,5,6,1,1,1,b,1s,8,3,2e,1,2,t,6,i,9,g,a,1s,8,2,8,1,2,2,23,v,4,n,4,i,9,1s,a,e,23,x,1,1b,7,1s,b,e,24,1,4,23,6,1t,a,f,1a,1,z,25,1,1u,1,1,9,d,1c,1,12,1n,2,2a,7,d,1e,1,13,14,4,d,4,1,1,2p,2k,14,4,c,8,2o,2k,14,3,c,9,2n,2j,1,1,15,3,b,d,2j,2k,17,2,a,c,1,2,2h,2i,1k,f,3,1,1,2,2c,2g,1m,f,4,5,2a,2f,13,1,j,f,3,7,29,29,1,2,14,4,j,e,1,b,27,27,1b,1,j,f,1,c,27,25,1w,t,28,24,1v,u,28,23,1u,v,29,21,1u,x,28,20,1v,f,1,h,c,1,1v,1y,1,2,1t,x,c,2,1u,1z,1,1,1o,4,2,h,1,1,1,a,29,1g,1,n,1n,4,1,k,1,2,2,7,27,25,1n,4,1,k,1,2,3,5,v,2,19,27,1o,2,4,h,2,1,1,1,11,4,13,2d,1u,i,14,2,1,1,z,1,1,2e,1,1,1u,i,1k,6,g,2i,1v,h,r,6,m,8,e,2k,1u,i,p,7,l,9,d,1u,1,r,1t,i,p,6,k,e,8,1w,1,r,1t,i,p,4,m,e,8,2p,1r,j,1g,a,c,1v,1,s,1r,i,h,2,y,a,d,2n,1,1,1o,j,1i,7,f,2n,1r,h,1k,3,k,2k,1t,f,2a,4,2,2c,6,2,1,1,1l,7,1,1,2l,2b,6,3,1,1,4f,2b,5,2,2,4,19,2,32,2a,9,4,18,4,31,2b,8,3,15,1,4,1,q,5,27,2c,1h,1,s,8,25,2d,29,9,25,2c,2a,9,27,29,2b,9,26,2b,m,2,1n,7,27,2d,j,6,1n,1,29,2e,f,3,1,6,1b,4,2h,2e,6,3,6,5,1,6,16,8,2h,2e,6,3,7,4,1,1,1,4,q,3,c,a,2f,2f,1j,1,c,4,1,4,2g,2f,18,1,p,1,2m,2f,g,2,p,3,s,3,2i,2c,18,3,r,7,2h,29,19,3,p,a,15,2,1a,28,19,1,1,2,n,b,15,2,1c,1e,1,r,18,5,m,c,2j,26,17,6,m,c,3,1,21,5,b,24,17,7,l,d,24,6,a,27,13,7,m,d,5,2,a,1,1m,7,c,25,z,1,1,8,n,c,h,1,1o,5,k,1z,v,5,1,4,p,b,6,3,1y,7,i,20,u,5,v,f,1,2,1z,8,h,1s,1,8,t,5,v,c,2,1,20,c,f,11,1,z,u,2,x,b,24,c,c,25,u,2,r,1,2,2,1,5,1,1,26,l,2,27,1o,5,2g,2k,3,4,1v,2,2c,1r,1,s,4h,1q,1,s,1z,4,2e,1p,2,t,1y,4,2f,1o,1,u,1y,4,2g,1n,1,v,18,2,o,2,2j,1l,1,z,14,3,o,5,q,5,1f,2,3,1a,a,15,10,2,8,4,d,6,o,6,1f,2,3,1a,a,17,17,7,b,7,m,7,f,2,12,1b,a,17,5,1,10,8,a,8,6,2,b,9,2,2,b,3,12,1a,b,16,5,2,i,1,g,a,8,9,4,7,8,8,3,3,a,3,18,13,c,16,1,4,k,4,c,d,3,d,3,8,6,8,4,1,1p,11,c,1c,b,3,6,4,9,17,5,7,1v,11,c,1c,b,3,8,2,7,1a,3,8,1x,z,c,1c,b,6,2,7,4,1m,1x,10,b,1d,8,h,1,1,1,1m,1y,3,1,w,b,1e,2,3,1,27,27,r,b,3p,29,r,b,3q,1i,1,q,p,c,3r,1f,4,p,7,6,c,c,3r,1f,4,13,a,d,3s,1f,1,1a,3,f,3s,38,1,1,3q,f,1,2s,1,1,3q,g,2,2q,1,1,3p,g,1,d,1,2e,3r,d,3,2t,3q,e,3,2t,1,1,3o,f,1,2u,3p,3b,3p,3b,3q,3a,3q,3a,3q,3a,3q,3a,3t,37,1,1,3r,37,1,1,3r,37,3r,39,3r,39,21,6,1h,3c,1i,1,3,a,5,6,1g,3d,15,1,9,j,2,7,1f,3e,14,3,1,z,m,1,q,3f,15,14,1,1,2,1,f,4,6,1,f,3f,16,1a,e,4,7,1,d,3g,5,1,10,1e,1,1,2,1,4,6,6,2,c,3h,17,1k,2,7,4,3,b,3i,14,1k,5,e,a,3j,14,4,2,1e,5,d,9,3o,11,4,1,1y,7,3q,10,26,1,3t,z,2q,3,38,z,2m,1,4,3,37,2,1,1,1,u,2k,6,1,2,4,2,32,z,2j,7,2,1,3,2,33,1,1,x,2j,7,35,2,4,z,2i,8,34,6,1,y,2j,8,34,6,1,x,2i,a,36,11,2i,b,36,11,2i,b,38,1,2,u,2j,c,3b,u,2j,e,39,t,2j,g,b,4,2l,4,4,t,2,1,2g,h,9,6,2k,6,2,w,2g,h,8,8,2j,5,3,w,2h,h,7,8,2m,1,4,z,2f,g,6,9,2r,1,1,y,2b,j,5,a,2f,2,a,11,2a,i,6,a,7,3,24,3,a,12,2a,h,6,a,5,7,22,2,b,12,2b,f,8,l,21,2,c,12,28,2,2,d,a,l,20,2,1,4,7,12,28,3,1,c,c,3,1,i,22,4,6,12,2d,9,8,2,1,1,7,h,21,4,7,11,2e,8,5,2,2,5,6,h,21,5,6,x,1,2,28,4,3,8,5,9,5,c,2,4,21,4,7,1,1,x,29,4,3,7,7,8,5,b,28,2,9,1,1,v,2c,3,3,7,7,9,4,b,26,1,1,3,8,1,1,w,6,1,2a,8,6,8,3,c,2k,z,4,4,2,1,1,2,21,a,6,2,3,1,1,e,2l,z,3,6,1,1,1,1,21,b,d,e,2h,12,4,6,4,1,21,b,c,3,1,7,1,2,2e,15,4,5,4,2,22,a,c,8,3,1,2g,15,6,1,2b,9,h,2,2l,4,3,y,2h,a,32,2,2,2,3,y,2h,9,31,5,5,14,2c,9,31,5,4,15,2c,9,1,1,2z,5,5,14,2e,7,31,4,6,12,2c,1,4,6,3c,12,2g,6,3c,12,2c,2,1,7,3c,11,2e,1,2,6,3c,1,1,x,3,3,2d,6,3c,z,3,4,2d,4,3d,1,1,y,2,3,5v,1,1,y,5x,4,1,y,5u,7,1,y,5u,15,5i,2,a,8,1,x,5h,3,a,16,5h,3,a,16,5j,4,6,14,5l,6,5,11,1,1,53,7,c,7,3,11,55,a,a,6,1,1,1,12,54,d,8,5,2,14,53,f,7,1,2,3,1,15,n,1,4d,i,4,1g,j,5,2s,2,1f,23,k,5,1v,2,r,2,1,1,1g,23,5,4,4,d,1s,5,q,2,1h,23,6,4,5,6,1,6,1r,5,q,2,y,5,b,1,1,24,6,3,6,2,7,1,1,1,1v,1,1r,6,a,26,8,1,45,7,9,26,g,1,28,4,1l,7,a,25,2l,1,4,3,1n,5,i,1w,2i,5,6,1,1n,6,h,1v,2j,5,3,2,1p,9,e,1v,2m,1,1s,d,c,1w,4f,d,6,2,3,1x,2w,2,1h,2o,4e,2m,1j,2,2u,2m,1h,3,2u,2p,1e,3,2v,2o,4d,2o,47,1,4,2p,48,2t,48,3,1,2s,43,3,2,2t,f,1,3r,2,3,2p,e,1,3x,2o,e,1,3y,2m,4e,1c,1,19,1f,2,30,17,3,18,1h,1,32,13,4,19,37,3,19,11,7,1a,19,4,1s,7,3,2,14,2,1,u,7,1c,18,4,1r,8,2,3,15,s,9,6,1,12,1,3,19,4,1r,c,16,r,6,1c,39,e,12,r,8,1b,2n,1,l,g,l,3,d,8,4,b,b,1c,s,2,1s,4,j,g,k,5,s,1,1,4,b,c,1,10,r,4,12,1,i,1,5,4,j,g,k,5,q,3,f,1d,1y,3,2,1,d,3,g,3,7,g,k,b,11,1e,1x,5,e,3,f,7,7,e,m,9,11,e,1,y,y,2,y,4,w,9,7,d,r,1,13,f,1,g,4,1,1,2,1,6,11,2,y,1,1,3,v,9,9,a,1w,f,1,f,2j,5,t,a,8,9,1w,x,2m,1,e,2,c,b,b,3,1y,13,2v,5,9,c,2c,14,2f,1,d,6,8,d,2c,15,2s,6,8,d,2c,f,1,q,35,e,2c,7,8,q,37,d,2c,4,a,q,36,f,2c,1,c,q,36,g,2o,r,35,g,2o,r,34,1,2,1,1,c,2o,r,2y,3,2,2,3,d,2o,q,2y,8,2,d,2p,q,2y,6,1,1,2,c,2q,1,1,m,1,4,27,3,l,5,4,c,2r,n,3,2,28,3,m,3,6,3,1,5,2t,m,2e,2,3y,l,c,1,62,l,b,2,1u,1,f,3,n,3,2z,l,2o,2,l,6,2y,l,3b,6,2y,m,3a,5,2z,m,1,2,1,4,66,t,1y,2,47,s,68,n,2,2,69,n,2,2,67,o,6b,p,6b,q,69,r,68,s,68,s,5y,3,5,t,5y,5,4,t,35,3,2q,5,4,u,36,1,2r,5,4,5,1,o,33,2,2v,1,1,1,9,p,2z,3,2x,4,8,q,2y,3,8,3,2t,v,2z,2,8,5,2p,w,39,7,2n,9,1,l,3a,9,2,6,2d,w,7,3,30,i,2a,z,5,5,2y,j,2a,10,3,6,2r,5,1,l,29,11,2,6,2r,r,29,12,1,5,2s,r,28,18,2s,3,2,m,28,17,2u,2,2,m,29,17,2y,m,29,17,2y,n,b,1,1x,17,2y,l,b,3,1w,16,2v,2,3,h,d,5,1v,15,2u,6,2,d,f,6,1v,16,2s,1,1,5,3,5,l,8,1u,d,1,v,2q,6,5,2,l,9,1t,1c,3l,a,1c,3,e,e,1,x,5,3,3d,9,1c,3,e,1e,4,3,3d,9,1d,1,f,1e,3,3,3f,6,1v,1d,4,3,38,3,4,6,a,4,1j,19,26,3,18,2,6,4,b,4,k,1,11,14,25,7,1t,5,1n,14,l,1,1i,8,10,1,r,5,t,1,u,13,l,2,1h,7,z,4,r,4,1o,12,6,4,a,5,1h,2,1,3,z,4,24,1,e,12,6,3,7,a,e,2,25,4,2i,13,7,2,6,c,d,3,4p,14,8,1,5,f,c,2,4o,15,f,e,c,2,4n,15,g,d,9,3,4k,2,3,16,f,1,2,5,2,2,b,3,4i,3,3,16,j,2,4,2,c,1,4k,3,3,15,l,1,2,1,c,1,4r,18,m,1,c,1,2j,5,24,18,31,1,h,4,25,18,1,2,2z,3,e,4,26,18,1,1,2k,3,p,3,2d,17,1,1,2i,4,p,3,21,1,g,8,1,y,2f,5,p,2,y,5,x,2,1,1,1,1,g,v,1,7,1e,3,z,3,4,1,1i,1,2,7,t,2,1,1,m,12,1d,4,w,3,2,7,1d,2,4,7,u,5,7,3,b,12,1b,5,t,1,1,d,x,2,7,4,2,3,4,7,x,1,8,3,b,12,1b,1,1,1,w,f,v,3,8,2,4,1,7,5,w,3,7,2,c,12,1e,1,r,j,w,3,1l,5,k,x,1,3,26,4,1,g,2j,5,k,2,1,s,2c,2,2,7,1,3,2p,5,f,1,4,2,1,t,f,2,20,2,2,2,2t,4,c,5,3,1,1,u,f,2,5,2,b,3,1d,1,1,2,3c,6,3,1,1,v,h,7,8,5,30,2,1g,3,8,6,3,y,4,2,8,a,7,5,11,1,1w,4,1g,3,9,3,5,z,1,6,5,d,7,1,u,1,6,5,1u,3,1g,4,2,7,8,1p,i,1,l,a,3a,g,5,1q,3,3,a,6,i,c,37,j,5,1n,5,3,9,9,f,f,2u,3,7,k,6,1l,5,5,7,a,5,1,7,1,1,g,14,1,z,1,m,8,1,o,5,1m,3,8,5,a,g,d,1,1,23,3,j,10,4,1m,2,p,e,c,2,1,15,5,u,3,j,11,3,1m,2,p,f,5,3,1,u,1,f,8,1c,3i,g,1,1,5,t,5,d,6,1,1,1b,3k,i,3,w,3,b,8,1c,3l,11,4,p,8,1c,3n,10,5,o,4,y,3,8,1,4,3p,10,5,p,2,y,5,a,3q,11,b,1d,1,1,2,2,7,7,3p,z,f,17,1,4,5,2,7,7,3o,x,1,1,h,15,4,2,4,3,9,6,3n,x,j,15,4,2,3,4,9,b,3i,c,3,h,m,14,2,7,1,4,1,1,1,1,1,1,2,b,2b,3,12,b,5,h,l,23,r,4,1e,5,11,b,5,h,f,3,4,25,n,5,1e,6,10,b,5,k,9,6,4,24,n,7,1c,8,10,d,1,m,5,9,4,25,l,8,1b,a,r,2,7,1d,3,1v,2,9,b,3,4,f,16,h,h,6,7,3a,4,8,9,r,12,j,b,c,1,1,1,n,3,2n,4,7,7,b,3,i,z,m,6,f,2,n,4,27,1,f,4,7,4,d,4,i,11,15,4,m,3,1,1,x,4,1v,4,d,3,j,11,15,3,6,2,d,7,w,5,2y,12,14,2,6,4,c,6,x,5,2y,12,o,2,l,5,1,1,b,4,y,5,3,4,2d,1,d,13,11,1,8,4,1,1,c,3,i,5,e,2,2,8,2a,3,1,2,9,13,1a,3,1,2,c,3,g,9,f,9,2b,1,1,7,5,13,5,2,15,3,w,a,d,b,2d,7,4,13,5,2,16,1,w,c,a,d,2i,1,5,15,1,1,1,2,1,2,q,3,17,d,9,g,2l,1,1,14,3,4,q,3,16,f,7,h,2l,1,1,1b,f,6,5,3,w,1,1,1,7,g,5,j,1d,3,14,19,1,2,f,7,t,1,7,1,1,2,9,i,2,h,2,1,1c,4,14,18,k,6,r,3,3,9,2,1,4,17,2i,18,m,1,t,i,4,17,25,3,b,z,2,7,1i,g,3,10,4,2,27,3,b,z,2,7,1g,1,1,g,3,10,h,1,1v,4,a,z,3,6,19,1,3,2,2,i,1,r,2,6,i,3,28,z,3,4,1b,1,7,1,1,g,1,q,6,1,l,3,27,y,1r,i,3,n,u,3,26,y,1t,g,3,n,u,3,26,y,1t,c,7,n,5,3,n,1,27,x,1v,2,1,5,a,n,4,5,2u,w,20,2,f,l,3,5,2u,w,2j,k,2,5,2u,w,2k,j,4,3,2u,v,2k,d,1,6,31,v,23,4,c,d,3,4,32,v,1u,1,1,3,1,9,a,d,h,3,2p,v,1t,h,8,d,4,3,a,5,2o,v,6,1,9,2,1d,g,7,c,5,4,8,7,2n,x,3,2,8,3,18,1,2,i,6,d,5,3,9,7,2n,y,d,2,14,1,3,1,3,1,1,g,1,1,3,f,4,2,a,6,2n,y,1c,2,d,1,1,g,4,h,g,4,2o,u,5,1,19,4,e,e,1,1,1,1,1,j,37,t,1i,2,e,c,1,2,4,j,2s,3,c,s,21,7,2,1,8,j,2n,3,1,6,9,r,q,1,1e,4,b,k,2m,7,1,2,9,p,t,1,1d,1,e,k,2m,4,9,4,2,p,y,2,1m,l,2y,4,2,u,s,4,1k,m,2z,3,2,w,q,4,1j,n,34,w,q,3,1k,o,33,w,2d,o,33,y,a,5,j,3,19,s,30,y,9,6,j,5,16,t,30,y,b,4,j,6,15,t,30,w,1,4,8,5,j,6,u,3,7,o,1,3,31,x,1,4,7,5,8,3,8,5,u,5,6,o,2,1,32,t,g,5,9,2,9,5,t,5,7,m,28,3,v,t,17,3,u,4,c,h,28,4,u,t,17,3,1a,i,27,3,v,s,a,1,2,3,1c,1,1,2,p,a,2,6,35,t,d,1,19,2,1,6,n,a,3,6,35,1,1,t,3,1,1,3,1f,1,3,3,n,1,2,7,4,4,36,1,1,t,4,5,1i,3,s,5,3e,w,4,4,1j,3,r,4,3f,w,5,3,5w,w,62,y,61,z,60,10,1g,1,4i,10,1g,3,4h,11,1g,1,4j,11,5z,12,10,2,o,5,44,12,z,5,i,a,45,z,y,6,a,1,6,a,1u,2,2a,1,1,x,z,1,e,1,5,a,1u,4,29,1,1,y,1f,3,1,a,8,2,1,1,1i,3,26,14,1e,f,8,6,a,1,1,1,a,1,s,3,25,15,j,5,q,g,7,7,7,h,6,4,g,4,23,17,4,4,b,6,m,2,1,g,8,7,5,k,3,7,e,4,20,1k,9,7,n,i,6,8,3,m,3,7,f,4,1x,1r,1,a,c,1,9,3,1,1,1,d,5,18,6,2,g,2,1q,22,8,8,5,k,4,19,6,2,2,1,1,1,a,6,18,4,a,26,7,5,8,20,1,2,g,4,18,9,6,28,5,5,9,20,t,1,10,a,5,2i,7,23,m,1,4,3,y,7,9,2f,a,23,n,3,n,4,g,1,a,2g,1,5,1,25,p,1,m,7,p,4s,1c,7,p,4s,c,5,v,7,o,4u,4,d,w,5,n,5d,d,6,13,5h,9,9,n,2,7,1,4,5j,6,b,m,3,4,4,2,5l,5,d,f,3,1,60,3,f,c,6q,4,2k4,1,252'.split(','),a=new Uint8Array(126000);let p=0,v=0;for(const x of r){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return a})()/* ١٧ ديسمبر: عوائق الجزء الجديد يسار (x من -٤٤٠ لين ٦٤) ٢٥٢×٥٠٠ من صورة القطع */,
 BLK=(i,j)=>NMAP?(i<0||j<0||i>499||j>499?1:GMK[j*500+i]):i<32?EXK[j*252+i+220]:(GMK[j*500+i]||BMK[j*500+i]),
 OKC=(()=>{const b=atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAgMAB+BAAAAAAAPAAfDwAAAAB4eAAP/AAPAAAAOAAf+AAADgD//AAOABgPAAAAGAAf+AAAD///gAAMABgAAAAACAAf+AAAD//4AAB8AHAAAAAACAAf+AAAB//4AAP4AHAAAAAADgAB/wAAB//wAAH4AHAAAAAAHgAABwAAB//gAAH4AHgAAAAAfwAAAAAAB//gAAH8AD+AAAAAPwAAAAAAH//gAAHgABAAAOAADwAAAAAAD//4AAHAIgAAAAAAAYAHgAAIA//4AAfAAAAAAAAAAIAP/wAIA//4AAfAQGACAAAAAAAP/wAIA///gA/wwHAD8AAAAAAeBAAIAf//gD//wHwDAAAAHBACAAAIAf//x///wB8HACAAHBADwAAIAf///////B//AAAAHBAB/AAMAf//////+B//AAAABAAAHgAAAf//////+B/wAAAAAAAAHgAAAf///////B/gAAAAAAAAHAAAAf/////////gAAAAAAAABEAAAf/////////gAAAAAAAAAGAAAf////8P///gAAAAAAAAAP/gAf////4Hh///wAAAAAABwP/gB//4P/gBh////gAAAAAB///AB//4P/gAh///+AAAAAAB///AB//wP/gAh///+AAAD4AA///AD//gP/gAh///8AAAD+AA///AD//gAfgB////4AAAP/4AP/+AH//gAf4GH///wAAAH/4AD/8AB//4Af/+GH//wAAAH/8AB/8AB///Af/+EH//wAAAB/8AB/4AAP//Af//8H//wAAAB/8AB/4AAH//A///8H//wAAAB/8AD/4AABgRB///+H//wAAAB/+AH/+AAAAAAP////w/wAAAD/+D//4AAAAAAP////g/4AAAD/+D/+AAAAAAAP////g/AAAAAf//H8AB4AAAAP////g/AAAAAH+CHAABwAAAAPw///x/AAAAAH+CAAAAAAAAAPgf////AAAAAEeCAAAAAAAOAPAP/x//AAAAA8eD/AAAAAAMAPAP/x//4AAAAcGH/AAAAfD8APAP////8AAAAcH/BAAAAfD8APAP////8AAAAEBAAgAAAP/4APgf////8AAADAAAAgAAAP/wAHw//////wAAHDwAAgAAAP/AAH///////4AAHjwAAx8AB//AAD///////4AAf/wAH/8AAB/AAB///////4AAP/gAH//x4B/wAB///////4AAP/AAP//h4B/gAB//4f//+IAAP/AYf//BwB/AAD//wP//+AAAf/Dx//8AAB/AAA//wP///AAAf//gf/8AAD/AAAf/wP//+AAAP//gH/8AP//gAAPwcP//8AAAP//gA/8AH//wAAPwcP//8AAAH//AA/8AEP/AAAPwAI//8AAAD//AAPgAAP+AAAfwCA//+AAAAfwAAOAAAP+AAAf+AA///AAAADw+AOAAAP/AAA/+IA///wAAADwwGOAAAP/8AB/4YA///wAAAAeAHBAAAP/8AH/4cA///wAAAEAAABAAAP/////4AB///wAAAAACABwAAP//////gB///wAAAAADwAAAAf//////gB//+IAAAAAAAAAAAf//////w///8AAAAAAAAAAAA///////4///8AAAAAAAAAAAA///////4///4AAAAAAAMAAAA///////////4AAAAAAAMAAAB///////////4AAAAAAAH4AAcf///w//wf//4AAAAAAAD8MEcf///g/+Af//4AAAAAAAA8MAMf///gB4ABwf4AAAAEAAA8MAP////AAwABwf4AAAD8AAA//gP///AAAAAAQf/gAAB4AAH//gB//4AAAAAAQf/gAAAIAAH/4BwD/wAAAAAAf//gAAAAAAH/4EAB/gAAAAAAf//wAAADgA//AAAB/gAAAAAA///wAAAAAA//DgAB/gAAAQAA//+AAABAAAx/DAAD/wAAA8AD//8AAAD4GBx//AAH/4AAf/8D//4AAAHAA/w//AAP/8Bwf/8D//wAAAAAAAAfiAAP//xwf/+D//gAAAAAAAAEAAAfghD///+ACDAAAAAAAAAAAAA4AgD8AH/gADAAAAAAAAAAAAA4AABwAHgAAAAAAAAAAAAAAAAAAABAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'),a=new Uint8Array(14400);for(let i=0;i<14400;i++)a[i]=(b.charCodeAt(i>>3)>>(7-(i&7)))&1;return a})(),/* الأماكن المتاحة للقلاع (خانات ١٠، من XMIN) نفس السيرفر */
  gmBox=(x,y)=>{if(!NMAP){const c=Math.floor((x-XMIN)/10),r=Math.floor(y/10);if(c>=0&&c<144&&r>=0&&r<100)return !OKC[r*144+c];}if(x>=0&&y>=0&&x<1000&&y<1000&&OMK[Math.floor(y/2)*500+Math.floor(x/2)])return false;if(x<XMIN+6)return true;const i0=Math.max(-220,Math.floor((x-14)/2)),i1=Math.min(499,Math.floor((x+14)/2)),j0=Math.max(0,Math.floor((y-14)/2)),j1=Math.min(499,Math.floor((y+6)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(BLK(i,j))return true;return false},
 gmHit=(x,y,d)=>{const i0=Math.max(-220,Math.floor((x-d)/2)),i1=Math.min(499,Math.floor((x+d)/2)),j0=Math.max(0,Math.floor((y-d)/2)),j1=Math.min(499,Math.floor((y+d)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(i<32?EXK[j*252+i+220]:GMK[j*500+i])return true;return false};
/* ١٥ ديسمبر: ٦ أنواع أرض (تصميمه) موزعة مناطق كبيرة بضجيج ناعم، وتتداخل بنعومة بينها عشان ما يبين تكرار ولا حدود */
const NGS=[24,27,30,25.5,28.5,32],NGO=[[0,0],[5.3,9.1],[11.7,3.2],[7.9,13.4],[2.6,6.8],[14.1,10.5]],NGB=[1,.92,.82,.88,.78,.72];
let NGIM=null,NGM=null,NGT=null;const NGI=()=>NGIM||(NGIM=NGS.map((_,i)=>img('ng_'+i+'.webp?v=1')));
function ngMasks(){if(NGM)return NGM;const N=200,K=38,n=NGS.length,cv=[],dd=[];for(let t=0;t<n;t++){const c=document.createElement('canvas');c.width=c.height=N;cv.push(c);dd.push(c.getContext('2d').createImageData(N,N))}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*MS/N,y=(j+.5)*MS/N,w=[];let sm=0;for(let t=0;t<n;t++){const v=(vn(x,y,101+t*7,190)*.7+vn(x,y,151+t*7,65)*.3)*NGB[t];const e=Math.exp(K*v);w.push(e);sm+=e}
  for(let t=0;t<n;t++){const k=(j*N+i)*4,d=dd[t].data;d[k]=d[k+1]=d[k+2]=255;d[k+3]=Math.round(255*w[t]/sm)}}
 for(let t=0;t<n;t++)cv[t].getContext('2d').putImageData(dd[t],0,0);return NGM=cv}
function ngPat(im,s,t){const size=s*NGS[t],p=gctx.createPattern(im,'repeat'),k=size/im.naturalWidth;p.setTransform(new DOMMatrix([k,0,0,k,(SX(0)+NGO[t][0]*s)%size,(SY(0)+NGO[t][1]*s)%size]));return p}
function ngDraw(c,s,gb){const I=NGI();if(!ready(I[0])){c.fillStyle=ready(gb)?gpat(gb,s*GBT,1024):'#5f8a3e';c.fillRect(0,0,GW,GH);return}
 c.fillStyle=ngPat(I[0],s,0);c.fillRect(0,0,GW,GH);const M=ngMasks();if(!NGT)NGT=document.createElement('canvas');if(NGT.width!==GW||NGT.height!==GH){NGT.width=GW;NGT.height=GH}const T=NGT.getContext('2d');
 const x0=SX(0),y0=SY(0),wM=SX(MS)-x0,hM=SY(MS)-y0;
 for(let t=1;t<I.length;t++){if(!ready(I[t]))continue;T.globalCompositeOperation='source-over';T.clearRect(0,0,GW,GH);T.fillStyle=ngPat(I[t],s,t);T.fillRect(0,0,GW,GH);T.globalCompositeOperation='destination-in';T.imageSmoothingEnabled=true;T.drawImage(M[t],x0,y0,wM,hM);c.drawImage(NGT,0,0)}}
/* تنويع الأرض: بقع كبيرة ناعمة فاتحة وغامقة فوق نقشة العشب عشان ما يبين تكرارها */
let NTZ=null;const NTOFF=1,NBS={pn:[1,1.5,.93],bi:[1,1.25,.95],cf:[3,1.12,.72],rk:[1,1.35,.82],fw:[1,1.3,.86],bu:[1,1.35,.85]};/* ١٥ ديسمبر: الأرض فاضية من القطع لين نرتبها من جديد */function ntNz(){if(NTZ)return NTZ;const N=128,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d'),d=x.createImageData(N,N);
 const tv=(i,j,sd,P)=>vn(((i%P)+P)%P*N/P,((j%P)+P)%P*N/P,sd,N/P),sm=(px,py,sd,P)=>{const fx=px*P/N,fy=py*P/N,i=Math.floor(fx),j=Math.floor(fy),u=fx-i,v=fy-j,U=u*u*(3-2*u),V=v*v*(3-2*v),h=(a,b)=>tv(a,b,sd,P);return (h(i,j)*(1-U)+h(i+1,j)*U)*(1-V)+(h(i,j+1)*(1-U)+h(i+1,j+1)*U)*V};
 for(let py=0;py<N;py++)for(let px=0;px<N;px++){const n=sm(px,py,71,6)*.65+sm(px,py,72,16)*.35,k=(py*N+px)*4;const t=Math.max(0,Math.min(1,(n-.5)*2.2+.5));d.data[k]=Math.round(70+t*120);d.data[k+1]=Math.round(90+t*110);d.data[k+2]=Math.round(40+t*60);d.data[k+3]=255}
 x.putImageData(d,0,0);NTZ=cv;NTZ.complete=true;return NTZ}
function ntDraw(c,s){if(NMAP)return;if(!GMON){const z=ntNz();c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=.55;c.fillStyle=gpat(z,s*520,128);c.fillRect(0,0,GW,GH);c.restore()}
 if(s<6||NTOFF)return;const [xa,xb,ya,yb]=view(20),C=50,L=[];for(let i=Math.floor(xa/C);i<=Math.floor(xb/C);i++)for(let j=Math.floor(ya/C);j<=Math.floor(yb/C);j++){const A=GBG.get(gbKey(i,j));if(A)for(const p of A)if((p.b||s>=3)&&p.x>xa&&p.x<xb&&p.y>ya&&p.y<yb)L.push(p)}
 L.sort((a,b)=>a.y-b.y);/* قاعدة أرض تحت كل قطعة (نفس قواعد القلاع) */for(const p of L){const im=gbImg(p.t),k2=p.t.slice(0,2),B=NBS[k2];if(!B||!ready(im)||!gbFree(p))continue;const bi=img('nt_b'+B[0]+'.webp?v=3');if(!ready(bi))continue;const w=p.w*s,h=w*im.naturalHeight/im.naturalWidth,bw=w*B[1],bh=bw*bi.naturalHeight/bi.naturalWidth,cy=SY(p.y)-h*.62+h*B[2];c.drawImage(bi,SX(p.x)-bw/2,cy-bh/2,bw,bh)}
 for(const p of L){const im=gbImg(p.t);if(!ready(im)||!gbFree(p))continue;const w=p.w*s,h=w*im.naturalHeight/im.naturalWidth,X=SX(p.x),Y=SY(p.y)-h*.62;if(p.f){c.save();c.translate(X,0);c.scale(-1,1);c.drawImage(im,-w/2,Y,w,h);c.restore()}else c.drawImage(im,X-w/2,Y,w,h)}}
const gtHi=()=>cam.s>=2.8,gtImg=(i,h)=>img((h?'gth_':'gt_')+String(i).padStart(2,'0')+'.webp?v=1');
function gtVis(){const [xa,xb,ya,yb]=view(4),T=GTT,o=[],n=MS/T;for(let i=Math.max(0,Math.floor(xa/T-GTO));i<=Math.min(n-1,Math.floor(xb/T+GTO));i++)for(let j=Math.max(0,Math.floor(ya/T-GTO));j<=Math.min(n-1,Math.floor(yb/T+GTO));j++)o.push([i,j,GTL[j*n+i]]);return o}
function gtKey(){const h=gtHi();let k=h?'h':'l';for(const [i,j,t] of gtVis())k+=(ready(gtImg(t,h))?2:0)+(ready(gtImg(t,0))?1:0);return k}
function gtDraw(c,s){c.fillStyle='rgb(42,62,47)';c.fillRect(0,0,GW,GH);const T=GTT,D=T*(1+2*GTO);
 const h=gtHi();for(const [i,j,t] of gtVis()){let im=gtImg(t,h);if(!ready(im)){im=gtImg(t,0);if(!ready(im))continue}const x=SX(i*T-GTO*T),y=SY(j*T-GTO*T),w=D*s,N=im.naturalWidth,k=N/w;
  const lx0=Math.max(0,-x),lx1=Math.min(w,GW-x),ly0=Math.max(0,-y),ly1=Math.min(w,GH-y);if(lx1<=lx0||ly1<=ly0)continue;
  c.drawImage(im,lx0*k,ly0*k,(lx1-lx0)*k,(ly1-ly0)*k,x+lx0,y+ly0,lx1-lx0,ly1-ly0)}
 /* من قريب: نقشة العشب الحادة فوقها بشكل خفيف عشان ما تطلع مغبشة */
 if(s>=9){const g=img('g_lt.webp?v=1');if(ready(g)){c.save();c.globalCompositeOperation='overlay';c.globalAlpha=Math.min(.55,(s-9)/20+.25);c.fillStyle=gpat(g,s*26,1024);c.fillRect(0,0,GW,GH);c.restore()}}}
/* أماكن البحيرات والصخور والغابات بالقطع: ما تنحط فوقها مدن ولا موارد ولا نقل */
function gtHit(x,y){if(!TL()||GTON!==1)return false;const T=GTT,n=MS/T,i=Math.floor(x/T),j=Math.floor(y/T);if(i<0||j<0||i>=n||j>=n)return false;
 const t=GTL[j*n+i],D=T*(1+2*GTO),u=Math.floor((x-i*T+GTO*T)/D*32),v=Math.floor((y-j*T+GTO*T)/D*32);return GTM[t-1].charCodeAt(v*32+u)===49}
function heavySnow(c,s){const im=img('g_hv.webp?v=1');if(!ready(im))return;if(!HSC||HSC.width!==gcv.width||HSC.height!==gcv.height){HSC=document.createElement('canvas');HSC.width=gcv.width;HSC.height=gcv.height}
 const t=HSC.getContext('2d'),size=s*26,p=t.createPattern(im,'repeat'),k=size/1024;p.setTransform(new DOMMatrix([k,0,0,k,SX(0)%size,SY(0)%size]));
 t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,HSC.width,HSC.height);t.setTransform(gd,0,0,gd,0,0);t.fillStyle=p;t.fillRect(0,0,GW,GH);
 t.globalCompositeOperation='destination-in';t.imageSmoothingEnabled=true;t.drawImage(hsMask(),SX(0),SY(0),MS*s,MS*s);t.globalCompositeOperation='source-over';
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(HSC,0,0);c.restore()}

/* فقاعة حماية قلعة الظلام (مؤقتة لين يجي تصميمك) */
function palDome(X,Y,w){if(!(w>1)||w>W*6)return;{const im=img('pal_dome.webp?v=1');if(ready(im)){const cw=256,ch=195,fr=Math.floor(performance.now()/110)%36,k=w*1.2/218.5;ctx.save();ctx.globalAlpha=.9;ctx.drawImage(im,(fr%6)*cw,Math.floor(fr/6)*ch,cw,ch,X-128*k,Y-131.6*k,cw*k,ch*k);ctx.restore();need=true;return}}const t=performance.now()/1000,R=w*.6,ry=R*.42,H=R*.95;ctx.save();
 ctx.beginPath();ctx.ellipse(X,Y,R,ry,0,0,Math.PI);ctx.ellipse(X,Y,R,H,0,Math.PI,0,false);ctx.closePath();
 const g=ctx.createRadialGradient(X,Y-H*.35,R*.1,X,Y-H*.2,R*1.05);g.addColorStop(0,'rgba(90,170,255,.10)');g.addColorStop(.7,'rgba(60,140,255,.28)');g.addColorStop(1,'rgba(150,210,255,.6)');ctx.fillStyle=g;ctx.fill();
 ctx.lineWidth=Math.max(2,R*.02);ctx.strokeStyle='rgba(190,230,255,.85)';ctx.shadowColor='#4fb0ff';ctx.shadowBlur=R*.08;ctx.stroke();ctx.shadowBlur=0;
 ctx.clip();ctx.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const ph=(t*.35+i/5)%1,yy=Y-H+ph*(H+ry);ctx.strokeStyle=`rgba(120,200,255,${.25*(1-Math.abs(ph-.5)*2)})`;ctx.lineWidth=R*.015;ctx.beginPath();ctx.ellipse(X,yy,R*Math.sqrt(Math.max(0,1-Math.pow((yy-Y)/(yy<Y?H:ry),2))),R*.12,0,0,7);ctx.stroke()}
 for(let j=0;j<3;j++){const a=t*.8+j*2.1,x0=X+Math.cos(a)*R*.6,y0=Y-H*.5+Math.sin(a*1.3)*H*.3;ctx.strokeStyle='rgba(200,240,255,.55)';ctx.lineWidth=Math.max(1,R*.008);ctx.beginPath();ctx.moveTo(x0,y0);let px=x0,py=y0;for(let k=0;k<6;k++){px+=(hsh(j,k,Math.floor(t*6))-.5)*R*.25;py+=(hsh(k,j,Math.floor(t*6)+3)-.3)*R*.12;ctx.lineTo(px,py)}ctx.stroke()}
 ctx.restore();need=true}
/* لوحة القلعة مثل «النجاة»: الاسم وتحته الوقت */
function palTag(X,Y,kk,q,Hd,col,nm){const t1=Hd?`[${Hd.tg}] ${Hd.nm}`:(nm||'قلعة الظلام'),t2=q.open?'الحرب شغالة · '+dhm(q.left):'تنفتح بعد '+dhm(q.left);
 ctx.save();ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';const f1=Math.round(15*kk),f2=Math.round(12*kk);ctx.font=`900 ${f1}px Cairo,sans-serif`;const w1=ctx.measureText(t1).width;ctx.font=`800 ${f2}px Cairo,sans-serif`;const w2=ctx.measureText(t2).width,w=Math.max(w1,w2)+26*kk,h=44*kk;
 ctx.fillStyle='rgba(18,30,58,.85)';ctx.strokeStyle='rgba(120,170,255,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(X-w/2,Y,w,h,8*kk);ctx.fill();ctx.stroke();
 ctx.font=`900 ${f1}px Cairo,sans-serif`;ctx.fillStyle=Hd?col:'#e9d2ff';ctx.fillText(t1,X,Y+h*.3);ctx.font=`800 ${f2}px Cairo,sans-serif`;ctx.fillStyle=q.open?'#ffb4a0':'#9fd4ff';ctx.fillText(t2,X,Y+h*.72);ctx.restore()}
/* حلقة النار حول القصر وقت الحرب */
function palFire(X,Y,w){if(!(w>1))return;const t=performance.now()/1000,rx=w*.5,ry=rx*.42;ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=0;j<3;j++){ctx.strokeStyle=`rgba(255,${90+j*60},${20+j*20},${.35-j*.08+.08*Math.sin(t*3+j)})`;ctx.lineWidth=(14-j*4)*Math.max(.4,w/300);ctx.shadowColor='#ff5a00';ctx.shadowBlur=20;ctx.beginPath();ctx.ellipse(X,Y,rx+j*3,ry+j*2,0,0,7);ctx.stroke()}
 ctx.shadowBlur=0;const n=46;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+t*.25,fl=.5+.5*Math.sin(t*7+i*2.3),x=X+Math.cos(a)*rx,y=Y+Math.sin(a)*ry,hh=(10+fl*16)*Math.max(.4,w/300),g=ctx.createLinearGradient(x,y,x,y-hh);g.addColorStop(0,'rgba(255,120,20,.85)');g.addColorStop(1,'rgba(255,230,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-4,y);ctx.quadraticCurveTo(x,y-hh*1.2,x+4,y);ctx.fill()}
 if(Math.sin(t*1.7)>.75){ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;const a0=(t*2)%(Math.PI*2);ctx.beginPath();let px=X+Math.cos(a0)*rx,py=Y+Math.sin(a0)*ry;ctx.moveTo(px,py);for(let i=1;i<7;i++){const a=a0+i*.12;px=X+Math.cos(a)*rx+(Math.random()-.5)*10;py=Y+Math.sin(a)*ry-(Math.random()*18);ctx.lineTo(px,py)}ctx.stroke()}
 ctx.restore();need=true}
/* البحيرات والجسور (من تصميمك) */
let LK=null;
function lakeList(){if(LK)return LK;LK=[];return LK;const r=rng(4242);
 for(let k=0;k<260&&LK.length<55;k++){const x=20+r()*(MS-40),y=20+r()*(MS-40);
  if(Math.hypot(x-WD.me.x,y-WD.me.y)<16)continue;if(near(x,y,9).length)continue;if(LK.some(o=>Math.hypot(o.x-x,o.y-y)<40))continue;
  let bad=false;for(const Ln of WD.lines){for(const [a,b] of Ln)if(Math.abs(a-x)<10&&Math.abs(b-y)<8){bad=true;break}if(bad)break}if(bad)continue;
  LK.push({x,y,z:.85+r()*.35,f:r()<.5,br:r()<.7})}
 return LK}
function nearLake(x,y,d){for(const o of lakeList())if(Math.abs(o.x-x)<d*o.z*1.3&&Math.abs(o.y-y)<d*o.z*.9)return true;return false}
/* حركة مويّة البحيرة: تموّج خفيف + لمعة تمشي + بريق (fx_glint من تصميمك) */
const LKP=[0.573,0.248,0.326,0.448,0.762,0.478,0.496,0.770,0.772,0.520,0.755,0.561,0.445,0.626,0.457,0.441,0.595,0.537,0.568,0.676,0.558,0.413,0.482,0.646,0.573,0.567,0.650,0.417,0.585,0.487,0.455,0.391,0.404,0.483,0.522,0.326,0.515,0.496,0.673,0.554,0.649,0.400,0.558,0.380,0.591,0.315,0.531,0.741,0.542,0.624,0.435,0.507,0.520,0.554,0.524,0.446,0.604,0.448,0.459,0.737,0.568,0.320,0.327,0.622,0.591,0.287,0.476,0.598,0.704,0.513,0.368,0.433];
let LWC=null;
function lakeWater(x0,y0,w,h,q){const wi=img('lake_w.webp');if(!ready(wi))return;FXON=1;const t=performance.now()/1000,iw=wi.naturalWidth,ih=wi.naturalHeight;
 const N=46,sh=ih/N,dh=h/N,amp=w*.0025;
 for(let r=0;r<N;r++){const dx=Math.sin(r*.3+t*.35+q)*amp+Math.sin(r*.12-t*.22)*amp*.6;ctx.drawImage(wi,0,r*sh,iw,sh+.6,x0+dx,y0+r*dh,w,dh+.6)}
 if(!LWC)LWC=document.createElement('canvas');const cw=Math.max(1,Math.ceil(w)),ch=Math.max(1,Math.ceil(h));if(LWC.width!==cw||LWC.height!==ch){LWC.width=cw;LWC.height=ch}
 const g=LWC.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);g.drawImage(wi,0,0,cw,ch);g.globalCompositeOperation='source-in';
 const ph=((t*.025+q)%1)*1.8-.4,gx=ph*cw,gr=g.createLinearGradient(gx-cw*.25,ch*.1,gx+cw*.25,ch*.9);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(235,250,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,cw,ch);
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.22;ctx.drawImage(LWC,x0,y0,w,h);
 if(0)for(let k=0;k<LKP.length/2;k++){const p=(t*.45+((k*0.618+q)%1))%1;if(p>.3)continue;const al=Math.sin(p/.3*Math.PI),sz=w*.05*al;ctx.globalAlpha=al*.9;ctx.drawImage(gl,x0+LKP[k*2]*w-sz/2,y0+LKP[k*2+1]*h-sz/2,sz,sz)}
 ctx.restore()}
/* الشلالات (من تصميمك): جنب الجبال من قدّام، بعيد عن المدن والبحيرات والممرات */
let WFL=null;
function wfList(){if(WFL)return WFL;WFL=[];return WFL;const r=rng(7373),C=[];
 for(const Ln of WD.lines)for(let i=2;i<Ln.length-2;i+=3){const [x,y]=Ln[i],[ax,ay]=Ln[i-2],[bx,by]=Ln[i+2];if(Math.abs(bx-ax)<Math.abs(by-ay)*1.5)continue;C.push([x,y+10])}
 C.sort(()=>r()-.5);
 for(const [x,y] of C){if(WFL.length>=26)break;if(x<16||x>MS-16||y<16||y>MS-16)continue;
  if(Math.hypot(x-WD.me.x,y-WD.me.y)<18)continue;if(near(x,y,9).length)continue;if(WFL.some(o=>Math.hypot(o.x-x,o.y-y)<36))continue;if(lakeList().some(o=>Math.hypot(o.x-x,o.y-y)<22))continue;
  let bad=false;for(const Ln of WD.lines){for(const [a,b] of Ln)if(Math.abs(a-x)<8&&b>y-6&&b<y+9){bad=true;break}if(bad)break}if(bad)continue;
  WFL.push({x,y,z:.9+r()*.25,f:r()<.5})}
 return WFL}
function nearWf(x,y,d){for(const o of wfList())if(Math.abs(o.x-x)<d*o.z*1.2&&Math.abs(o.y-y-3)<d*o.z)return true;return false}
let WFC=null;
function wfDraw(o){const im=img('wf_base.webp');if(!ready(im))return;const [X,Y,k]=PJ(o.x,o.y);if(!(k>0))return;const w=19*o.z*cam.s*k,h=w*712/839,x0=X-w/2,y0=Y-h*.78;
 ctx.save();if(o.f){ctx.translate(X,0);ctx.scale(-1,1);ctx.translate(-X,0)}ctx.drawImage(im,x0,y0,w,h);
 if(cam.s>=CDET){const t=performance.now()/1000+o.x*.13,u=w/300;FXON=1;
  /* البحيرة: تموّج هادي */
  const pi=img('wf_pool.webp');if(ready(pi)){const PX=x0+.2741*w,PY=y0+.6004*h,PW=.4678*w,PH=.2633*h,N=24,iw=pi.naturalWidth,ih=pi.naturalHeight,sh=ih/N,dh=PH/N,amp=w*.0025;
   for(let r2=0;r2<N;r2++){const dx=Math.sin(r2*.3+t*.35)*amp+Math.sin(r2*.12-t*.22)*amp*.6;ctx.drawImage(pi,0,r2*sh,iw,sh+.6,PX+dx,PY+r2*dh,PW,dh+.6)}}
  /* الشلال: نفس حركة مويّة قلعتك (تنزل لتحت) */
  const fi=img('wf_fall.webp');if(ready(fi)){const FX=x0+.4398*w,FY=y0+.0309*h,FW=.1609*w,FH=.6103*h;if(!WFC)WFC=document.createElement('canvas');const cw=Math.max(1,Math.ceil(FW)),ch=Math.max(1,Math.ceil(FH));if(WFC.width!==cw||WFC.height!==ch){WFC.width=cw;WFC.height=ch}
   const g=WFC.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,cw,ch);const sh=(t*28*u)%ch;g.drawImage(fi,0,sh,cw,ch);g.drawImage(fi,0,sh-ch,cw,ch);g.globalCompositeOperation='destination-in';g.drawImage(fi,0,0,cw,ch);
   ctx.globalAlpha=.85;ctx.drawImage(WFC,FX,FY,FW,FH);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25+.15*Math.sin(t*3);ctx.drawImage(WFC,FX,FY,FW,FH)}}
 ctx.restore()}
function falls(L){const [xa,xb,ya,yb]=view(16);for(const o of wfList()){if(o.x<xa||o.x>xb||o.y<ya-6||o.y>yb+6||explored(o.x,o.y)<.5)continue;L.push({y:o.y,f(){wfDraw(o)}})}}
/* ===== الجبال الجديدة (من تصميمه): قطع كاملة تنحط بشكلها ===== */
const MTD={"wf":[24,0.692,[[0.0,-16.8],[2.0,-16.8],[-4.0,-14.8],[-2.0,-14.8],[0.0,-14.8],[2.0,-14.8],[4.0,-14.8],[-4.0,-12.8],[-2.0,-12.8],[0.0,-12.8],[2.0,-12.8],[4.0,-12.8],[-6.0,-10.8],[-4.0,-10.8],[-2.0,-10.8],[0.0,-10.8],[2.0,-10.8],[4.0,-10.8],[6.0,-10.8],[-8.0,-8.8],[-6.0,-8.8],[-4.0,-8.8],[-2.0,-8.8],[0.0,-8.8],[2.0,-8.8],[4.0,-8.8],[6.0,-8.8],[-8.0,-6.8],[-6.0,-6.8],[-4.0,-6.8],[-2.0,-6.8],[0.0,-6.8],[2.0,-6.8],[4.0,-6.8],[6.0,-6.8],[8.0,-6.8],[-10.0,-4.8],[-8.0,-4.8],[-6.0,-4.8],[-4.0,-4.8],[-2.0,-4.8],[0.0,-4.8],[2.0,-4.8],[4.0,-4.8],[6.0,-4.8],[8.0,-4.8],[10.0,-4.8],[-12.0,-2.8],[-10.0,-2.8],[-8.0,-2.8],[-6.0,-2.8],[-4.0,-2.8],[-2.0,-2.8],[0.0,-2.8],[2.0,-2.8],[4.0,-2.8],[6.0,-2.8],[8.0,-2.8],[10.0,-2.8],[-10.0,-0.8],[-8.0,-0.8],[-6.0,-0.8],[-4.0,-0.8],[-2.0,-0.8],[0.0,-0.8],[2.0,-0.8],[4.0,-0.8],[6.0,-0.8],[8.0,-0.8],[10.0,-0.8],[-10.0,1.2],[-8.0,1.2],[-6.0,1.2],[-4.0,1.2],[-2.0,1.2],[0.0,1.2],[2.0,1.2],[4.0,1.2],[6.0,1.2],[8.0,1.2],[-6.0,3.2],[-4.0,3.2],[-2.0,3.2],[0.0,3.2],[2.0,3.2],[4.0,3.2],[6.0,3.2],[-4.0,5.2],[-2.0,5.2],[0.0,5.2],[2.0,5.2],[4.0,5.2],[-2.0,7.2],[0.0,7.2],[2.0,7.2]]],"mass":[32,0.725,[[0.0,-19.5],[2.0,-19.5],[-2.0,-17.5],[0.0,-17.5],[2.0,-17.5],[-2.0,-15.5],[0.0,-15.5],[2.0,-15.5],[4.0,-15.5],[-4.0,-13.5],[-2.0,-13.5],[0.0,-13.5],[2.0,-13.5],[4.0,-13.5],[6.0,-13.5],[-10.0,-11.5],[-8.0,-11.5],[-6.0,-11.5],[-4.0,-11.5],[-2.0,-11.5],[0.0,-11.5],[2.0,-11.5],[4.0,-11.5],[6.0,-11.5],[8.0,-11.5],[-12.0,-9.5],[-10.0,-9.5],[-8.0,-9.5],[-6.0,-9.5],[-4.0,-9.5],[-2.0,-9.5],[0.0,-9.5],[2.0,-9.5],[4.0,-9.5],[6.0,-9.5],[8.0,-9.5],[-14.0,-7.5],[-12.0,-7.5],[-10.0,-7.5],[-8.0,-7.5],[-6.0,-7.5],[-4.0,-7.5],[-2.0,-7.5],[0.0,-7.5],[2.0,-7.5],[4.0,-7.5],[6.0,-7.5],[8.0,-7.5],[10.0,-7.5],[12.0,-7.5],[-14.0,-5.5],[-12.0,-5.5],[-10.0,-5.5],[-8.0,-5.5],[-6.0,-5.5],[-4.0,-5.5],[-2.0,-5.5],[0.0,-5.5],[2.0,-5.5],[4.0,-5.5],[6.0,-5.5],[8.0,-5.5],[10.0,-5.5],[12.0,-5.5],[14.0,-5.5],[-16.0,-3.5],[-14.0,-3.5],[-12.0,-3.5],[-10.0,-3.5],[-8.0,-3.5],[-6.0,-3.5],[-4.0,-3.5],[-2.0,-3.5],[0.0,-3.5],[2.0,-3.5],[4.0,-3.5],[6.0,-3.5],[8.0,-3.5],[10.0,-3.5],[12.0,-3.5],[14.0,-3.5],[-14.0,-1.5],[-12.0,-1.5],[-10.0,-1.5],[-8.0,-1.5],[-6.0,-1.5],[-4.0,-1.5],[-2.0,-1.5],[0.0,-1.5],[2.0,-1.5],[4.0,-1.5],[6.0,-1.5],[8.0,-1.5],[10.0,-1.5],[12.0,-1.5],[14.0,-1.5],[-12.0,0.5],[-10.0,0.5],[-8.0,0.5],[-6.0,0.5],[-4.0,0.5],[-2.0,0.5],[0.0,0.5],[2.0,0.5],[4.0,0.5],[6.0,0.5],[8.0,0.5],[10.0,0.5],[12.0,0.5],[14.0,0.5],[-8.0,2.5],[-6.0,2.5],[-4.0,2.5],[-2.0,2.5],[0.0,2.5],[2.0,2.5],[4.0,2.5],[6.0,2.5],[8.0,2.5],[10.0,2.5],[12.0,2.5],[-6.0,4.5],[-4.0,4.5],[-2.0,4.5],[0.0,4.5],[2.0,4.5],[4.0,4.5],[10.0,4.5],[-2.0,6.5],[0.0,6.5],[2.0,6.5],[4.0,6.5]]],"big":[32,0.707,[[-2.0,-20.7],[0.0,-20.7],[2.0,-20.7],[-2.0,-18.7],[0.0,-18.7],[2.0,-18.7],[-4.0,-16.7],[-2.0,-16.7],[0.0,-16.7],[2.0,-16.7],[4.0,-16.7],[-6.0,-14.7],[-4.0,-14.7],[-2.0,-14.7],[0.0,-14.7],[2.0,-14.7],[4.0,-14.7],[6.0,-14.7],[-6.0,-12.7],[-4.0,-12.7],[-2.0,-12.7],[0.0,-12.7],[2.0,-12.7],[4.0,-12.7],[6.0,-12.7],[-8.0,-10.7],[-6.0,-10.7],[-4.0,-10.7],[-2.0,-10.7],[0.0,-10.7],[2.0,-10.7],[4.0,-10.7],[6.0,-10.7],[8.0,-10.7],[-12.0,-8.7],[-10.0,-8.7],[-8.0,-8.7],[-6.0,-8.7],[-4.0,-8.7],[-2.0,-8.7],[0.0,-8.7],[2.0,-8.7],[4.0,-8.7],[6.0,-8.7],[8.0,-8.7],[10.0,-8.7],[12.0,-8.7],[-12.0,-6.7],[-10.0,-6.7],[-8.0,-6.7],[-6.0,-6.7],[-4.0,-6.7],[-2.0,-6.7],[0.0,-6.7],[2.0,-6.7],[4.0,-6.7],[6.0,-6.7],[8.0,-6.7],[10.0,-6.7],[12.0,-6.7],[-14.0,-4.7],[-12.0,-4.7],[-10.0,-4.7],[-8.0,-4.7],[-6.0,-4.7],[-4.0,-4.7],[-2.0,-4.7],[0.0,-4.7],[2.0,-4.7],[4.0,-4.7],[6.0,-4.7],[8.0,-4.7],[10.0,-4.7],[12.0,-4.7],[14.0,-4.7],[-14.0,-2.7],[-12.0,-2.7],[-10.0,-2.7],[-8.0,-2.7],[-6.0,-2.7],[-4.0,-2.7],[-2.0,-2.7],[0.0,-2.7],[2.0,-2.7],[4.0,-2.7],[6.0,-2.7],[8.0,-2.7],[10.0,-2.7],[12.0,-2.7],[14.0,-2.7],[-12.0,-0.7],[-10.0,-0.7],[-8.0,-0.7],[-6.0,-0.7],[-4.0,-0.7],[-2.0,-0.7],[0.0,-0.7],[2.0,-0.7],[4.0,-0.7],[6.0,-0.7],[8.0,-0.7],[10.0,-0.7],[12.0,-0.7],[-12.0,1.3],[-10.0,1.3],[-8.0,1.3],[-6.0,1.3],[-4.0,1.3],[-2.0,1.3],[0.0,1.3],[2.0,1.3],[4.0,1.3],[6.0,1.3],[8.0,1.3],[10.0,1.3],[-10.0,3.3],[-8.0,3.3],[-6.0,3.3],[-4.0,3.3],[-2.0,3.3],[0.0,3.3],[2.0,3.3],[4.0,3.3],[6.0,3.3],[8.0,3.3],[10.0,3.3],[-8.0,5.3],[-6.0,5.3],[-4.0,5.3],[-2.0,5.3],[0.0,5.3],[2.0,5.3],[4.0,5.3],[-4.0,7.3],[-2.0,7.3],[0.0,7.3],[2.0,7.3],[4.0,7.3],[0.0,9.3]]],"long":[56,0.698,[[6.0,-10.9],[8.0,-10.9],[14.0,-10.9],[-4.0,-8.9],[4.0,-8.9],[6.0,-8.9],[8.0,-8.9],[10.0,-8.9],[12.0,-8.9],[14.0,-8.9],[16.0,-8.9],[18.0,-8.9],[-4.0,-6.9],[-2.0,-6.9],[0.0,-6.9],[2.0,-6.9],[4.0,-6.9],[6.0,-6.9],[8.0,-6.9],[10.0,-6.9],[12.0,-6.9],[14.0,-6.9],[16.0,-6.9],[18.0,-6.9],[20.0,-6.9],[-18.0,-4.9],[-16.0,-4.9],[-6.0,-4.9],[-4.0,-4.9],[-2.0,-4.9],[0.0,-4.9],[2.0,-4.9],[4.0,-4.9],[6.0,-4.9],[8.0,-4.9],[10.0,-4.9],[12.0,-4.9],[14.0,-4.9],[16.0,-4.9],[18.0,-4.9],[20.0,-4.9],[22.0,-4.9],[-22.0,-2.9],[-20.0,-2.9],[-18.0,-2.9],[-16.0,-2.9],[-14.0,-2.9],[-12.0,-2.9],[-10.0,-2.9],[-8.0,-2.9],[-6.0,-2.9],[-4.0,-2.9],[-2.0,-2.9],[0.0,-2.9],[2.0,-2.9],[4.0,-2.9],[6.0,-2.9],[8.0,-2.9],[16.0,-2.9],[18.0,-2.9],[20.0,-2.9],[22.0,-2.9],[24.0,-2.9],[-24.0,-0.9],[-22.0,-0.9],[-20.0,-0.9],[-18.0,-0.9],[-16.0,-0.9],[-14.0,-0.9],[-12.0,-0.9],[-10.0,-0.9],[-8.0,-0.9],[-6.0,-0.9],[-4.0,-0.9],[-2.0,-0.9],[0.0,-0.9],[2.0,-0.9],[4.0,-0.9],[18.0,-0.9],[20.0,-0.9],[22.0,-0.9],[24.0,-0.9],[-24.0,1.1],[-22.0,1.1],[-20.0,1.1],[-18.0,1.1],[-16.0,1.1],[-14.0,1.1],[-12.0,1.1],[-10.0,1.1],[-8.0,1.1],[-6.0,1.1],[-4.0,1.1],[-2.0,1.1],[22.0,1.1],[24.0,1.1],[26.0,1.1],[-26.0,3.1],[-24.0,3.1],[-22.0,3.1],[-14.0,3.1],[-12.0,3.1],[-10.0,3.1],[-8.0,3.1],[-6.0,3.1],[-4.0,3.1],[-24.0,5.1],[-10.0,5.1],[-8.0,5.1]]],"arc":[56,0.5,[[0.0,-10.8],[2.0,-10.8],[4.0,-10.8],[-8.0,-8.8],[-6.0,-8.8],[-4.0,-8.8],[-2.0,-8.8],[0.0,-8.8],[2.0,-8.8],[4.0,-8.8],[6.0,-8.8],[12.0,-8.8],[-10.0,-6.8],[-8.0,-6.8],[-6.0,-6.8],[-4.0,-6.8],[-2.0,-6.8],[0.0,-6.8],[2.0,-6.8],[4.0,-6.8],[6.0,-6.8],[8.0,-6.8],[10.0,-6.8],[12.0,-6.8],[14.0,-6.8],[-12.0,-4.8],[-10.0,-4.8],[-8.0,-4.8],[-6.0,-4.8],[-4.0,-4.8],[-2.0,-4.8],[0.0,-4.8],[2.0,-4.8],[4.0,-4.8],[6.0,-4.8],[8.0,-4.8],[10.0,-4.8],[12.0,-4.8],[14.0,-4.8],[16.0,-4.8],[18.0,-4.8],[-18.0,-2.8],[-16.0,-2.8],[-14.0,-2.8],[-12.0,-2.8],[-10.0,-2.8],[-8.0,-2.8],[-6.0,-2.8],[-4.0,-2.8],[-2.0,-2.8],[0.0,-2.8],[4.0,-2.8],[6.0,-2.8],[8.0,-2.8],[10.0,-2.8],[12.0,-2.8],[14.0,-2.8],[16.0,-2.8],[18.0,-2.8],[20.0,-2.8],[-20.0,-0.8],[-18.0,-0.8],[-16.0,-0.8],[-14.0,-0.8],[-12.0,-0.8],[-10.0,-0.8],[-8.0,-0.8],[12.0,-0.8],[14.0,-0.8],[16.0,-0.8],[18.0,-0.8],[20.0,-0.8],[22.0,-0.8],[-22.0,1.2],[-20.0,1.2],[-18.0,1.2],[-16.0,1.2],[-14.0,1.2],[-12.0,1.2],[14.0,1.2],[16.0,1.2],[18.0,1.2],[20.0,1.2],[22.0,1.2],[24.0,1.2],[-22.0,3.2],[-20.0,3.2],[-18.0,3.2],[-16.0,3.2],[-14.0,3.2],[16.0,3.2],[18.0,3.2],[20.0,3.2],[22.0,3.2],[24.0,3.2],[-24.0,5.2],[-22.0,5.2],[-20.0,5.2],[-18.0,5.2],[18.0,5.2],[20.0,5.2],[22.0,5.2],[24.0,5.2],[26.0,5.2],[-24.0,7.2],[-22.0,7.2],[-20.0,7.2],[-18.0,7.2],[20.0,7.2],[22.0,7.2],[24.0,7.2],[26.0,7.2],[-26.0,9.2],[-24.0,9.2],[-22.0,9.2],[-20.0,9.2],[20.0,9.2],[22.0,9.2],[24.0,9.2],[26.0,9.2],[-26.0,11.2],[-24.0,11.2],[22.0,11.2],[24.0,11.2],[26.0,11.2]]]},MTK=['long','arc','big','mass','wf'],MTW=[.24,.2,.16,.2,.2];
let MTB=null,MTL=null;
/* أماكن ثابتة لكل اللاعبين (ما تعتمد على مكانك) */
function mtBase(){if(MTB)return MTB;MTB=[];const r=rng(9191);
 for(let k=0;k<1500&&MTB.length<62;k++){const x=24+r()*(MS-48),y=24+r()*(MS-48);let q=r(),t=0;while(t<MTK.length-1&&q>MTW[t]){q-=MTW[t];t++}const ty=MTK[t],D=MTD[ty],f=r()<.5,pts=D[2].map(([dx,dy])=>[x+(f?-dx:dx),y+dy]);
  if(pts.some(([a,b])=>a<6||b<6||a>MS-6||b>MS-6))continue;
  if(MTB.some(o=>Math.hypot(o.x-x,o.y-y)<(o.w+D[0])*.5+10))continue;
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const [a,b] of pts){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
  MTB.push({x,y,ty,f,w:D[0],ay:D[1],pts,bb:[x0,x1,y0,y1]})}
 return MTB}
/* نشيل أي جبل فوق مدينتك أو مدينة لاعب حقيقي */
function mtList(){if(MTL)return MTL;MTL=[];return MTL;/* انشالت (طلبه) */const H=P?P.home:[0,0],C=[[H[0],H[1]],...REAL.map(p=>[p.x,p.y])];
 MTL=mtBase().filter(o=>!C.some(([cx,cy])=>cx>o.bb[0]-9&&cx<o.bb[1]+9&&cy>o.bb[2]-9&&cy<o.bb[3]+9&&o.pts.some(([a,b])=>Math.hypot(a-cx,b-cy)<9)));return MTL}
/* ===== تجربة خريطة مرسومة (تصميمه): مربع ١٠٠×١٠٠ شرق مدينتك ===== */
const TLG='0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000001100000000000000000000000000000000000000010000000110000000011000000000000000000000000000000100011111110011011111000000000000000000000000000001101111111111111111111000000000000000000000000010111111111111111111111000000000000000000000000000000101011111111111111100000000000000000000000000000000000011111111111111000000000000000000000000000000000101111111111111111000000000000000000000000000000111111111111111111111100000000000000000000000000011111111111000111111110000000000000000000000000001110011110000000111111100000000000000000000000000001000011000000000111111100000000000000000000000000000001111000000011111111111000000000000000000000000001111100000000110111111111000000000000000000000001111111000000011000111111111000000000000000000000011111100000010000011111111100000000000000000011001111111100000000000111111111100000000000000000011111111111111001001011111111111010000000000000000011111111111111000011111111111100000000000000000001111111111111100000001111111111000000000000000000001011111111110000000001110111100000000000000000000000011111111100000110000000111000000000000000000000001111111111100000110000001100000000000000000000001111001111111110011110000000000000000000000000000001100001111111111100100000000000000000000000000000000000011111111110000000010000000000000000000000000000000101111111000000000000000000000000000000000000100000000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';
function tileAt(){const H=P?P.home:[300,300];return {x0:Math.max(0,Math.min(MS-100,H[0]+12)),y0:Math.max(0,Math.min(MS-100,H[1]-50)),n:100}}
function tileHit(x,y,d){const T=tileAt(),c=T.n/50;const i0=Math.floor((x-d-T.x0)/c),i1=Math.floor((x+d-T.x0)/c),j0=Math.floor((y-d-T.y0)/c),j1=Math.floor((y+d-T.y0)/c);
 for(let j=Math.max(0,j0);j<=Math.min(49,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(49,i1);i++)if(TLG.charCodeAt(j*50+i)===49)return true;return false}
/* ===== قطع الخريطة المرسومة (تصميمه): كل قطعة ٥٠×٥٠ — أطرافها تذوب مع الأرض ===== */
const PCT={"stumps":{"im":"p8_stumps.webp?v=3","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"oak":{"im":"p8_oak.webp","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111000000000000000000000000000000000111111110000000000000000000000000000000111111111100000000000000000000000000000111111111111000000000000000000000000000111111111111110000000000000000000000000011111111111111100000000000000000000000011111111111111100000000000000000000000001111111111111111000000000000000000000000001111111111111100000000000000000000000000111111111111100000000000000000000000000001111111111100000000000000000000000000001111111111111000000000000000000000000000111111111111100000000000000000000000000011111111111111000000000000000000000000011111111111111100000000000000000000000000111111111111110000000000000000000000000000111111111110000000000000000000000000000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"stones":{"im":"p8_stones.webp","g":"0000000000000000000000000000000000000000011100000000000000000000000000000000000011110000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001110000000000000000000000000000000000000111000000000000000000000000000000000000000000000000001111000000000000000000000000000000000000011000000000000000000000000000000000000000000100000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100000000000000000000000000000000000110000000000000000000000000000000000000011001000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000111100000000000000000000000000000000000001110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"palms":{"im":"p8_palms.webp?v=2","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000011100000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011000000000000000000001000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000000000000000111000000000000000000001000000000000000011000000000000000000001100000000000000000000000000000000000000000000000000100000000000000000001000000000000000000011000000000000000000110000000000000000000000000000000000000011000000000000000000000000000000000000000000000000000100000000000000000001000000000000000000000000000000000000000011100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010001100000000000000000000000000000000011100110000000000000000000000000000000000110000000000000000000000000000000000000000000000000000000000000"},"trees":{"im":"p8_trees.webp?v=2","g":"0000000000000001000000000000000000000000000000000000001110000000000000000000000000000000000001111100000000000000000000000000000000000011100000000000000000000100000000000000001111000000000000000000011000000000000000010000000000000000000001100000000000000000000000000000100000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011100000000000000000000000000000000000001110000000000000000000000000000000000000000000000000000110010000000000000000000000000000000000000111100000000000000000000000000000000000000100000000000000000000000000000000000000000000011001111000000000000000000000000110000011100011000000000000000000000000001110000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001100001100000000000000000000000001000000010001110000000000000000000011000000000000000000000000000000000000000000000000110000000000000000000000000000000000000001000000000000000000000000000000000000000100000000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"grove":{"im":"p8_grove.webp","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000000000000000000000000000011000110001100000000000100000000000000000000011000010000000000011000000000000000000000000000000000000001100000000000000000000000000000000000000000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111101110011000000000000000000000000001111111111111110000000000000000000000000111111111111110000000000000000000000000011111111111000111000000000000000000000000111111110000000000000000000000000000000111111111000000000000011000000000000000011111111100000111110011100000000000000001111111110000001111100110000000000000000011001110000000011110000000000000000000001100010000000000111000000000000000000001111000010001100011100000011100000000000011000011100110001110000011111000001111011000001111111100011000001111100001111101000000001111100001100000111110000111111000000000111000000000000001111000001111000000000110000000000000001111100000111100000000000011100000000000011100000011100111000000000111000110000000000000000000011110000000011110111000000000000000000001111000000001111111100000000000000000000000000000000000000000000000000000000000000000000000000000000111000000000000000000000000000000000000111110000000000000000000000000000000000011111000000000000000000001000000000000001111000000000000000000011110000000000000011110000000000000000001111000000000000001111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"ponds":{"im":"p8_ponds.webp","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101110000000000000000000000000000000000111111100000000000000000111111100000000111111111000000000000000111111111100000011111111111000000000000111111111100000001111111111100000000001111111111100000000111111111110000000000111111111111000000011111111111100000000011111111111000000000111111111110000000011111111111100000000011111111111000000001111111111111000000001111111111110000000111111111111000000000011111111111000000001111111111100000000011111111111100000000011111111110000000000111111111100000000000001111111000000000011111111100000000000000111111000000000000001011100000000000000001111100000000000000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","w":"p8_ponds_w.webp","wr":[0.1426,0.3813,0.6865,0.2397]},"hill":{"im":"p8_hill.webp","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001110000000000000000000000000000000000111111111000000000000000000000000000000011011111110000000000000000000000000001110111111111111000000000000000000000001111111111111111110000000000000000000001111111111111111111100000000000000000001111111111111111111111000000000000000000111111111111111111111100000000000000000011111111111111111111100000000000000000000111111111111111111110000000000000000000001111111111111111110000000000000000000000000111111111111110000000000000000000000000000011111111000000000000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"forest":{"im":"p8_forest.webp","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000100000000001000000000000000011111000000011000111111100000000000000000111110000111100011111110000000000000000011111100011111011111111000000000000000011111111011111111111111100000000000000111111111111111111111111100000000000000011111111111111111111111111000000000000000111111111111111111111111000000000000000011111111111111111111110000000000000001111111111111111111111110110000000000000111111111111111111111111111110000000000001111111111111111111111111111100000000011111111111111111111111111111111000000111111111111111111111111111111111110000011111111111111111111111111111111111000011111111111111111111111111111111111000001111111111111111111111111111111100000000001111111111111111111111111111111000000000000011111111111111111111111111100000000000000111111111111111111111111110000000000011111111111111111111111111110000000000001111111111111111111111111100000000000000111111111111111111111111100000000000000011111111111111111111111111000000000000001111111111111111100111111100000000000000111110011111110000011111111000000000000000100000111111000000011111100000000000000000000011111100000000011100000000000000000000001111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"},"pond":{"im":"p8_pond.webp","g":"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100000000100000000000000000000000001111111111001110000000000000000000000000111111111111111010000000000000000000000011111111111111011100000000000000000000011111111111111111111100000000000000000111111111111111111111111000000000000000011111111111111111111111100000000000000011111111111111111111111111000000000000001111111111111111111111100000000000000011111111111111111111111110000000000000000011111111111111111111111110000000000000001111111111111111111111111000000000000000001111111111111111111111000000000000000000001111111111111111111100000000000000000000000111111111111111100000000000000000000000111111111111100000000000000000000000000001111111111100000110000000000000000000000000010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","w":"p8_pond_w.webp","wr":[0.2588,0.353,0.5015,0.3125]}},PCK=Object.keys(PCT);
/* قطع الخريطة (تصاميمه على أرض اللعبة نفسها): كل قطعة ٨٠×٨٠ وتغطي العالم كله ٨×٨ */
const PCN=80;let PCL=null;
function pcList(){if(PCL)return PCL;PCL=[];const r=rng(8080),H=P?P.home:[-99,-99],C=[[H[0],H[1]],...REAL.map(p=>[p.x,p.y])],M=Math.ceil(MS/PCN),T=[];
 const PK=PCK.filter(k=>k!=='pond'&&k!=='ponds'),ZC=new Set(Object.values(ZONE).map(([x,y])=>Math.floor(x/PCN)+','+Math.floor(y/PCN)));
 for(let j=0;j<M;j++)for(let i=0;i<M;i++){let t=PK[Math.floor(r()*PK.length)];const fx=r()<.5,up=j?T[(j-1)*M+i]:'',lf=i?T[j*M+i-1]:'';
  for(let k=0;k<PK.length&&(t===up||t===lf);k++)t=PK[(PK.indexOf(t)+1)%PK.length];if(ZC.has(i+','+j))t='pond';if(i===3&&j===3)t='stumps';T.push(t);PCL.push({t,x0:i*PCN,y0:j*PCN,fx:t==='pond'?false:fx,fy:false})}
 /* القطعة اللي تحت قلعة (أشجار/صخور/مويّة) ما تنشال كاملة (كانت تخلّي مربع فاضي): نجرّب نوع ثاني أو نقلبها لين ما يصير شي تحت القلعة */
 const hitC=o=>C.some(([cx,cy])=>pcHit1(o,cx,cy,4));
 PCL=PCL.filter(o=>{if(!hitC(o))return true;const t0=o.t,f0=o.fx;const PK2=t0==='pond'?['pond']:PK;for(let a=0;a<PK2.length;a++)for(const fx of [f0,!f0]){o.t=PK2[(Math.max(0,PK2.indexOf(t0))+a)%PK2.length];o.fx=fx;if(!hitC(o))return true}o.t=t0;o.fx=f0;return false});return PCL}
function pcHit1(o,x,y,d){if(x<o.x0-d||x>o.x0+PCN+d||y<o.y0-d||y>o.y0+PCN+d)return false;const G=PCT[o.t].g,N=Math.round(Math.sqrt(G.length)),c=PCN/N;
 for(let j=Math.floor((y-d-o.y0)/c);j<=Math.floor((y+d-o.y0)/c);j++)for(let i=Math.floor((x-d-o.x0)/c);i<=Math.floor((x+d-o.x0)/c);i++){if(i<0||j<0||i>=N||j>=N)continue;const ii=o.fx?N-1-i:i,jj=o.fy?N-1-j:j;if(G.charCodeAt(jj*N+ii)===49)return true}return false}
function pcHit(x,y,d){for(const o of pcList())if(pcHit1(o,x,y,d))return true;return false}
function pcDraw(c,s){for(const o of pcList()){const im=img(PCT[o.t].im);if(!ready(im))continue;const X=SX(o.x0),Y=SY(o.y0),n=PCN*s;if(X>GW||Y>GH||X+n<0||Y+n<0)continue;
 c.save();c.translate(X+n/2,Y+n/2);c.scale(o.fx?-1:1,o.fy?-1:1);c.drawImage(im,-n/2,-n/2,n,n);c.restore()}}
/* المويّة تتحرك: طبقة فوق الأرض تنرسم كل فريم (تموّج هادي + لمعة بطيئة) */
let wcv=null,wctx=null,FOGON=false,PWC=null;
function pcWater(){if(!wcv)return;const c=wctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,wcv.width,wcv.height);const s=cam.s;if(s<2.2)return;c.setTransform(gd,0,0,gd,0,0);
 const t=performance.now()/1000;let any=false;
 for(const o of pcList()){const T=PCT[o.t];if(!T.w)continue;const wi=img(T.w);if(!ready(wi))continue;const X=SX(o.x0),Y=SY(o.y0),n=PCN*s;if(X>GW||Y>GH||X+n<0||Y+n<0)continue;any=true;
  c.save();c.translate(X+n/2,Y+n/2);c.scale(o.fx?-1:1,o.fy?-1:1);const x0=-n/2+T.wr[0]*n,y0=-n/2+T.wr[1]*n,w=T.wr[2]*n,h=T.wr[3]*n,iw=wi.naturalWidth,ih=wi.naturalHeight,N=60,sh=ih/N,dh=h/N,amp=n*.0035;
  for(let r=0;r<N;r++){const dx=Math.sin(r*.45+t*1.1)*amp+Math.sin(r*.17-t*.7)*amp*.6;c.drawImage(wi,0,r*sh,iw,sh+.6,x0+dx,y0+r*dh,w,dh+.6)}
  /* لمعة تمشي على سطح المويّة */
  if(!PWC)PWC=document.createElement('canvas');const cw=Math.max(1,Math.ceil(w)),ch=Math.max(1,Math.ceil(h));if(PWC.width!==cw||PWC.height!==ch){PWC.width=cw;PWC.height=ch}
  const g=PWC.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);g.drawImage(wi,0,0,cw,ch);g.globalCompositeOperation='source-in';
  const gr=g.createLinearGradient(0,0,cw,ch*.6);for(let k=0;k<=8;k++){const ph=(k/8+t*.12)%1,v=Math.max(0,Math.sin(ph*Math.PI*6));gr.addColorStop(k/8,'rgba(235,250,255,'+(v*.6).toFixed(3)+')')}
  g.fillStyle=gr;g.fillRect(0,0,cw,ch);c.globalCompositeOperation='lighter';c.globalAlpha=.45;c.drawImage(PWC,x0,y0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.restore()}
 if(any){FXON=1;if(FOGON&&fogC){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.drawImage(fogC,0,0);c.restore()}}}
function mtHit(x,y,d){if(pcHit(x,y,d))return true;for(const o of mtList()){const b=o.bb;if(x<b[0]-d||x>b[1]+d||y<b[2]-d||y>b[3]+d)continue;for(const [a,c] of o.pts)if(Math.abs(a-x)<d+1&&Math.abs(c-y)<d+1)return true}return false}
let MWC=null;
function mtDraw(o){const im=img('mt_'+o.ty+'.webp');if(!ready(im))return;const [X,Y,k]=PJ(o.x,o.y);if(!(k>0))return;const w=o.w*cam.s*k,h=w*im.naturalHeight/im.naturalWidth,x0=X-w/2,y0=Y-h*o.ay;
 ctx.save();if(o.f){ctx.translate(X,0);ctx.scale(-1,1);ctx.translate(-X,0)}ctx.drawImage(im,x0,y0,w,h);
 if(o.ty==='wf'&&cam.s>=CDET){const t=performance.now()/1000+o.x*.13,u=w/300;FXON=1;
  const pi=img('mt_wf_pool.webp');if(ready(pi)){const PX=x0+.2803*w,PY=y0+.7091*h,PW=.4684*w,PH=.2545*h,N=24,iw=pi.naturalWidth,ih=pi.naturalHeight,sh=ih/N,dh=PH/N,amp=w*.0025;
   for(let r2=0;r2<N;r2++){const dx=Math.sin(r2*.3+t*.35)*amp+Math.sin(r2*.12-t*.22)*amp*.6;ctx.drawImage(pi,0,r2*sh,iw,sh+.6,PX+dx,PY+r2*dh,PW,dh+.6)}}
  const fi=img('mt_wf_fall.webp');if(ready(fi)){const FX=x0+.45*w,FY=y0+.2811*h,FW=.1224*w,FH=.4406*h;if(!MWC)MWC=document.createElement('canvas');const cw=Math.max(1,Math.ceil(FW)),ch=Math.max(1,Math.ceil(FH));if(MWC.width!==cw||MWC.height!==ch){MWC.width=cw;MWC.height=ch}
   const g=MWC.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,cw,ch);const sh=(t*28*u)%ch;g.drawImage(fi,0,sh,cw,ch);g.drawImage(fi,0,sh-ch,cw,ch);g.globalCompositeOperation='destination-in';g.drawImage(fi,0,0,cw,ch);
   ctx.globalAlpha=.85;ctx.drawImage(MWC,FX,FY,FW,FH);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25+.15*Math.sin(t*3);ctx.drawImage(MWC,FX,FY,FW,FH)}}
 ctx.restore()}
function mountains(L){const [xa,xb,ya,yb]=view(34);for(const o of mtList()){if(o.x<xa||o.x>xb||o.y<ya||o.y>yb||explored(o.x,o.y)<.4)continue;L.push({y:o.y,f(){mtDraw(o)}})}}
function lakes(L){const [xa,xb,ya,yb]=view(14);
 for(const o of lakeList()){if(o.x<xa||o.x>xb||o.y<ya||o.y>yb||explored(o.x,o.y)<.5)continue;
  L.push({y:o.y-8,f(){const im=img('lake3.webp');if(!ready(im))return;const [X,Y,k]=PJ(o.x,o.y);if(!(k>0))return;const w=17*o.z*cam.s*k,h=w*460/740;
   ctx.save();if(o.f){ctx.translate(X,0);ctx.scale(-1,1);ctx.translate(-X,0)}ctx.drawImage(im,X-w/2,Y-h/2,w,h);if(cam.s>=CDET)lakeWater(X-w/2,Y-h/2,w,h,o.x*.37+o.y*.11);ctx.restore();
   if(0&&o.br){const b=img('bridge.webp');if(ready(b)){const bw=w*.22,bh=bw*214/335,bx=X+(o.f?-1:1)*w*.27,by=Y+h*.14;ctx.save();if(o.f){ctx.translate(bx,0);ctx.scale(-1,1);ctx.translate(-bx,0)}ctx.drawImage(b,bx-bw/2,by-bh/2,bw,bh);ctx.restore()}}}})}}
/* ===== الجنود (من تصميمك) ===== */
const UA={"ban": {"cw": 121, "ch": 150}, "barb": {"cw": 140, "ch": 150}, "sie": {"cw": 188, "ch": 170}, "cav": {"cw": 155, "ch": 190}, "arc": {"cw": 107, "ch": 150}, "inf": {"cw": 102, "ch": 150}, "infa": {"cw": 155, "ch": 159}, "arca": {"cw": 152, "ch": 154}, "cava": {"cw": 238, "ch": 239}, "siea": {"cw": 201, "ch": 210}, "sc": {"cw": 205, "ch": 190}};
const NA={"dm_sk":{"cw":258,"ch":240,"n":8,"b":215,"r":[8,8],"f":"./","v":1},"dm_cu":{"cw":262,"ch":240,"n":8,"b":215,"r":[8,8],"f":"./","v":1},"dm_gi":{"cw":348,"ch":240,"n":8,"b":215,"r":[8,8],"f":"./","v":1},"inf":{"cw":248,"ch":225,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"arc":{"cw":406,"ch":253,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"cav":{"cw":362,"ch":213,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"sie":{"cw":304,"ch":243,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"barb":{"cw":182,"ch":223,"n":8,"b":200,"r":[8,8],"f":"n2_","v":5},"ban":{"cw":164,"ch":206,"n":8,"b":200,"r":[8],"f":"n2_","v":5},"sc":{"cw":282,"ch":218,"n":8,"b":200,"r":[8,8],"f":"n2_","v":5},"L_fr":{"cw":256,"ch":222,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_joan":{"cw":260,"ch":282,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_roland":{"cw":258,"ch":247,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_othman":{"cw":382,"ch":223,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_diego":{"cw":252,"ch":222,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_ramon":{"cw":242,"ch":214,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_batu":{"cw":348,"ch":216,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_subutai":{"cw":290,"ch":213,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_bjorn":{"cw":205,"ch":261,"n":10,"b":200,"r":[10,10,7],"f":"n2_"},"L_es":{"cw":278,"ch":221,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_mn":{"cw":352,"ch":219,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_ar":{"cw":272,"ch":212,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_vk":{"cw":258,"ch":220,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_khutulun":{"cw":268,"ch":221,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_khawla":{"cw":222,"ch":216,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_lagertha":{"cw":354,"ch":232,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_isabella":{"cw":254,"ch":219,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5},"L_bjorn":{"cw":250,"ch":221,"n":8,"b":200,"r":[8,8,8],"f":"n2_","v":5}};
/* الأطلس الجديد: صف r وصورة i، والحجم محسوب على طول الجسم */
function frameN(u,r,i,X,Y,h,flip,alpha){const A=NA[u],im=img((A.f||'n_')+u+'.webp?v='+(A.v||(u==='L_joan'?4:3)));if(!ready(im))return;const n=A.r[r],c=((i%n)+n)%n,H=h*A.ch/A.b,w=H*A.cw/A.ch;
 ctx.save();if(alpha!=null)ctx.globalAlpha=alpha;ctx.translate(X,Y);if(flip)ctx.scale(-1,1);
 ctx.fillStyle='rgba(30,40,20,.22)';ctx.beginPath();ctx.ellipse(0,-h*.02,h*.3*(u==='sie'?1.8:u==='cav'?1.3:1),h*.07,0,0,7);ctx.fill();
 ctx.drawImage(im,c*A.cw,r*A.ch,A.cw,A.ch,-w/2,-H,w,H);ctx.restore()}
/* ذهاب وإياب للحركات اللي ما تلف دورة كاملة (الراية) */
const pp=(t,n)=>{const m=2*n-2,k=Math.floor(t)%m;return k<n?k:m-k};
function frame(u,i,X,Y,h,flip,alpha){const A=UA[u],im=img('u_'+u+(u==='sie'||u==='siea'?'2':'')+'.webp'+(u==='sc'?'?v=2':''));if(!ready(im))return;const w=h*A.cw/A.ch,c=i%8,r=Math.floor(i/8);
 ctx.save();if(alpha!=null)ctx.globalAlpha=alpha;ctx.translate(X,Y);if(flip)ctx.scale(-1,1);
 ctx.fillStyle='rgba(30,40,20,.22)';ctx.beginPath();ctx.ellipse(w*.04,-h*.02,w*.28,h*.07,0,0,7);ctx.fill();
 ctx.drawImage(im,c*A.cw,r*A.ch,A.cw,A.ch,-w/2,-h,w,h);ctx.restore()}
/* البرابرة: ٥ محاربين وحامل راية، يتمايلون (أو يضربون وقت المعركة) */
const BF=[[0,-1.1],[-1.3,-.3],[1.3,-.4],[-.7,.7],[.8,.8],[1.9,.4]];
const fortSt=o=>o.lv>=20?3:o.lv>=10?2:1;
/* وحوش الظلام: هيكل ١–١٠، مقنّع ١١–٢٠، ملعون ٢١–٣٠ (حشد بس). قوة كل مستوى ×١٫٥٨٥ (مستوى ١ ≈ ٥ آلاف، مستوى ٢١ = ٥٠ مليون). تنفتح مستوى مستوى */
const DMN=['','هيكل الظلام','مقنّع الظلام','الملعون'],DMS=['','dm_sk','dm_cu','dm_gi'],dmT=lv=>lv<=10?1:lv<=20?2:3,dmPow=lv=>Math.round(lv<=20?5e7*Math.pow(1.585,lv-21):5e7*Math.pow(6,(lv-21)/9)),
 barPow=o=>o.m?dmPow(o.lv):barPow(o),dmMax=()=>(P&&P.dmx)||0,dmLock=o=>o.m&&o.lv>dmMax()+1;
function barbGroup(o,X,Y,sk,k){const t=performance.now()/1000,fight=MARCHES.some(M=>M.tg===o&&M.ph==='fight');
 BF.forEach(([dx,dy],i)=>{const x=X+dx*sk,y=Y+dy*sk*CT,h=sk*1.35;
  if(i===0)frameN('ban',0,Math.floor(t*8),x,y,h*1.1,false);
  else if(fight)frameN('barb',1,Math.floor(t*10+i*2.3),x,y,h,true);
  else frameN('barb',0,Math.floor(t*6+i*3.1),x,y,h,i%2===1)})}
/* المسيرة: الجيش يطلع من قلعتك ويمشي للهدف، يقاتل، ويرجع */
let MARCH=null,MARCHES=[];
/* ===== القادة: لين ٤ جيوش مع بعض، كل قائد ياخذ لين ٣٠٠ ألف جندي وله مهارة ===== */
const HMAX=4;
/* بيانات القائد (الاسم، السعة، المهارة) من المدينة حسب مستواه */
const HS=h=>{const st=h&&window.City&&City.heroStat?City.heroStat(h):null;if(!st||!st.nm)return null;const v=st.v,m={};for(const u of ['inf','arc','cav','sie'])if(v[u])m[u]=1+v[u];if(v.all)for(const u of ['inf','arc','cav','sie'])m[u]=(m[u]||1)+v.all;
 return {nm:st.nm,sk:st.txt,lv:st.lv,cap:st.cap,m,wd:v.wd?1-v.wd:1,lt:v.lt?1+v.lt:1,bar:v.bar?1+v.bar:1,spd:v.spd||0,sk2:st.sk2||[]}};
/* سرعة المسير مع مهارة القائد */
const VMh=h=>VM()*(1+((h&&HSK[h]&&HSK[h].spd)||0));
const HSK=new Proxy({},{get:(_,h)=>HS(h)});
/* القادة المساعدين: كل واحد يضيف نص إضافاته على الأساسي */
function rkMerge(H,h2){const m={...(H.m||{})};let bar=H.bar||1;for(const k of h2){const X=HSK[k];if(!X)continue;for(const u of ['inf','arc','cav','sie'])if(X.m&&X.m[u])m[u]=(m[u]||1)+(X.m[u]-1)*.5;if(X.bar&&X.bar!==1)bar+=(X.bar-1)*.5}return {...H,m,bar}}
const hCap=h=>{const H=HS(h);return H?H.cap:10000};
const myHeroes=()=>{const h=window.City&&City.heroes?City.heroes():[];return h.length?h.filter(k=>HS(k)):['']};
const busyH=()=>[...MARCHES.map(M=>M.h),...MARCHES.flatMap(M=>M.h2||[]),...(RL?RL.parts.map(p=>p[0]):[])];
const freeH=()=>myHeroes().filter(k=>!busyH().includes(k));
function heroPow(T,h,o,h2){const H0=HSK[h]||{},H=h2&&h2.length?rkMerge(H0,h2):H0,TV=k=>window.City&&City.tv?City.tv(k):0,TT=o&&inTerr(o.x,o.y)?.05+TV('tatk'):0,F=u=>(window.City&&City.tierF?City.tierF(u):1)*((H.m&&H.m[u])||1)*(1+TV('atk_'+u)+TV('def_'+u)+TV('hp_'+u)+TV('all')+TT+palBuff()),W={inf:1,arc:1,cav:2,sie:3};
 let p=0;for(const u in W)p+=(T[u]||0)*W[u]*F(u);if(H.bar&&H.bar!==1&&o&&o.k==='bar'&&!o.pal)p*=H.bar;return Math.round(p)}
function troopWin(o,kind,keepHs){
 if(MARCHES.length>=HMAX){G.toast('عندك ٤ جيوش طالعة، انتظر واحد يرجع');return}
 const FH=freeH();if(!FH.length){G.toast('كل قادتك طالعين بمهمات، انتظر واحد يرجع');return}
 const isC=o.k==='city',atk=kind==='att'||kind==='ral',T=window.City&&City.troops?City.troops():{inf:0,arc:0,cav:0,sie:0},NM={inf:'المشاة',arc:'الرماة',cav:'الفرسان',sie:'المجانيق'};
 const bp=atk?(isC?o.pw:barPow(o)):0,ico=!atk?`rs_${o.t}.webp`:isC?`ban_${o.civ}.webp`:o.m?`dmi_${o.m}.webp`:o.f?`bf${fortSt(o)}.webp`:'barb.webp',tnm=!atk?`جمع من ${RN[o.t]}`:isC?`مدينة ${o.nm}`:o.m?DMN[o.m]:o.f?'حصن برابرة':'برابرة';
 const keys=Object.keys(NM).filter(u=>T[u]>0);let hs=(keepHs||[]).filter(k=>FH.includes(k));if(!hs.length)hs=[FH[0]];const sel={};const capT=()=>hs.reduce((a,k)=>a+hCap(k),0);
 const el=$('mpop');el.style.width='min(330px,calc(94*var(--vw)))';el.style.maxHeight=(H-16)+'px';el.style.overflowY='auto';
 const head=`<div class="mpt"><img src="${ico}" alt=""><div><b>${atk?'جهّز جيشك':tnm}</b><small>${atk?`${tnm} مستوى ${o.lv} · قوتهم ${bp.toLocaleString('en')}`:`مستوى ${o.lv} · فيه ${o.amt.toLocaleString('en')} ${RNM[o.t]}`}</small></div></div>`;
 if(!keys.length){el.innerHTML=head+`<div class="mpr"><span>ما عندك جيش</span><b>درّب جنود من الثكنات</b></div>`;el.classList.add('on');const w=el.offsetWidth;el.style.left=(W-w)/2+'px';el.style.top='90px';el.onclick=null;return}
 const MH=myHeroes().filter(k=>k).slice(0,HMAX);let hrow=MH.map(k=>`<button class="hpk ${busyH().includes(k)?'busy':''}" data-h="${k}" aria-label="${HSK[k].nm}"><div class="hpi"><img src="lead_${k}.webp" alt=""></div><small>${busyH().includes(k)?'طالع':HSK[k].nm}</small><em>${'★'.repeat(HSK[k].lv)}<i>${'★'.repeat(5-HSK[k].lv)}</i></em></button>`).join('');
 if(hrow)for(let i=MH.length;i<HMAX;i++)hrow+=`<button class="hpk emp" data-e="1" aria-label="خانة قائد فاضية"><div class="hpi"><span>+</span></div><small>أضف قائد</small><em>&nbsp;</em></button>`;
 el.innerHTML=head+(atk&&isC&&City.shield&&City.shield()>0?'<div class="mpr" style="color:#ffcf6b"><span>⚠️ تنبيه</span><b>الهجوم يكسر درعك</b></div>':'')+
  (hrow?`<div class="hrow">${hrow}</div>`+(atk&&FH.length>1?`<div class="mrow"><button class="bt" data-x="allh">كل القادة يهجمون</button></div>`:'')+`<div class="hsk" id="hsk"></div>`:'')+
  `<div class="mpr"><span id="hcapl">سعة القائد</span><b id="hcap"></b></div>`+
  keys.map(u=>`<div class="msl"><div><span>${NM[u]} <small style="opacity:.7">(عندك ${T[u].toLocaleString('en')})</small></span><b id="sv_${u}">0</b></div><input type="range" min="0" max="${T[u]}" value="0" data-u="${u}" aria-label="${NM[u]}"></div>`).join('')+
  `<div class="mrow"><button class="bt" data-p="eq">متساوي من كل فئة</button><button class="bt" data-p="max">الأقوى</button><button class="bt" data-p="0">صفر</button></div>`+
  (atk?`<div class="mpr"><span>قوة جيشك</span><b id="apw"></b></div>`:`<div class="mpr"><span>يقدرون يشيلون</span><b id="gcap"></b></div><div class="mpr"><span>وقت الجمع</span><b id="gtm"></b></div>`)+
  `<button class="bt blue" data-x="go">${atk?'إرسال الجيش':'إرسال للجمع'}</button>`;
 el.classList.add('on');
 const tot=()=>keys.reduce((a,u)=>a+(sel[u]||0),0);
 const setU=(u,v)=>{sel[u]=Math.max(0,Math.min(v,T[u],capT()-(tot()-(sel[u]||0))));const r=el.querySelector(`[data-u="${u}"]`);if(r)r.value=sel[u];$('sv_'+u).textContent=sel[u].toLocaleString('en')};
 const preset=p=>{keys.forEach(u=>sel[u]=0);
  if(p==='eq'){let left=capT(),ks=[...keys].sort((a,b)=>T[a]-T[b]);ks.forEach((u,i)=>{const v=Math.min(T[u],Math.floor(left/(ks.length-i)));sel[u]=v;left-=v})}
  else if(p==='max'){let left=capT();for(const u of ['sie','cav','arc','inf'])if(keys.includes(u)){const v=Math.min(T[u],left);sel[u]=v;left-=v}}
  else if(p!=='0'&&keys.includes(p))sel[p]=Math.min(T[p],capT());
  keys.forEach(u=>setU(u,sel[u]))};
 const upd=()=>{if($('hsk'))$('hsk').innerHTML=hs.map(k=>{const H=HSK[k];return H?`<div><b>${H.nm}</b> ${'★'.repeat(H.lv)} · ${H.sk}</div>`:''}).join('');el.querySelectorAll('.hpk').forEach(b=>b.classList.toggle('on',hs.includes(b.dataset.h)));
  $('hcapl').textContent=hs.length>1?`سعة ${hs.length} قادة`:'سعة القائد';$('hcap').textContent=`${tot().toLocaleString('en')} / ${capT().toLocaleString('en')}`;
  if(atk){const ap=splitT(sel,hs).reduce((a,[k,t])=>a+heroPow(t,k,o),0)*10,e=$('apw');e.textContent=ap.toLocaleString('en');e.style.color=ap>=bp?'#6f6':'#f86'}
  else{const c=capOf(sel),g=Math.min(c,o.amt);$('gcap').textContent=`${RIC[o.t]} ${g.toLocaleString('en')}`;$('gtm').textContent=Math.round(gTime(o,sel))+' ثانية'}
  const g=el.querySelector('[data-x="go"]');if(g)g.disabled=!tot()};
 el.oninput=e=>{const u=e.target.dataset.u;if(!u)return;setU(u,+e.target.value);upd()};
 /* نافذة القائد: يهجم/ما يهجم + تبديله بقائد ثاني من قادتك */
 const swap=(k)=>{const own=City.owned?City.owned():[],tm=myHeroes().filter(x=>x),others=own.filter(x=>!tm.includes(x));
  const H=k?HSK[k]:null,box=document.createElement('div');box.className='hsw';
  box.innerHTML=`<div class="hswt">${H?`<b>${H.nm}</b> ${'★'.repeat(H.lv)}`:'<b>أضف قائد لقائمة الحرب</b>'}<button class="hswx" aria-label="رجوع">✕</button></div>`+
   (k?`<button class="bt ${hs.includes(k)?'':'blue'}" data-sw="tog">${hs.includes(k)?(atk?'شيله من الهجوم':'مختار'):(atk?'خلّه يهجم':'اختاره')}</button>`:'')+
   `<p class="hswp">${k?'بدّله بقائد ثاني:':'اختار قائد:'}</p>`+
   (others.length?`<div class="hswg">${others.map(x=>{const X=HSK[x];return X?`<button class="hpk" data-sw="${x}"><div class="hpi"><img src="lead_${x}.webp" alt=""></div><small>${X.nm}</small><em>${'★'.repeat(X.lv)}<i>${'★'.repeat(5-X.lv)}</i></em></button>`:''}).join('')}</div>`:`<p class="hswp" style="opacity:.75">ما عندك قادة ثانيين، تطلع من الصندوق الذهبي في الحانة</p>`);
  el.appendChild(box);el.scrollTop=0;
  box.onclick=ev=>{ev.stopPropagation();const b=ev.target.closest('button');if(!b)return;if(b.classList.contains('hswx')){box.remove();return}
   const v=b.dataset.sw;if(!v)return;
   if(v==='tog'){if(atk){if(hs.includes(k)){if(hs.length>1)hs=hs.filter(x=>x!==k);else return G.toast('لازم قائد واحد على الأقل يهجم')}else hs=[...hs,k]}else hs=[k];box.remove();if(tot()>capT())preset('eq');else if(atk&&hs.includes(k))preset('max');upd();return}
   const nt=k?tm.map(x=>x===k?v:x):[...tm,v];City.setTeam(nt);const nh=hs.map(x=>x===k?v:x);if(!k)nh.push(v);G.toast(`${HSK[v].nm} صار في قائمة الحرب`);troopWin(o,kind,atk?nh:[v])}};
 el.onclick=e=>{if(e.target.closest('[data-e]')){swap(null);return}
  if(e.target.closest('[data-x="allh"]')){hs=freeH().slice(0,HMAX);preset(atk?'max':'eq');upd();return}
  const hb=e.target.closest('[data-h]');if(hb){const k=hb.dataset.h;if(busyH().includes(k)){G.toast('هالقائد طالع بمهمة');return}swap(k);return}
  const p=e.target.closest('[data-p]');if(p){preset(p.dataset.p);upd();return}
  const b=e.target.closest('[data-x="go"]');if(!b||b.disabled)return;closePop();const S2={};keys.forEach(u=>{if(sel[u]>0)S2[u]=sel[u]});
  if(kind==='ral'){startRally(o,splitT(S2,hs));return}
  if(atk){const parts=splitT(S2,hs),grp=parts.length>1?{n:0,list:[]}:null;parts.forEach(([k,t])=>send(o,t,k,grp,1));G.toast(parts.length>1?`${parts.length} قادة طلعوا للهجوم مع بعض`:((HSK[parts[0][0]]?HSK[parts[0][0]].nm:'جيشك')+' طلع للهجوم'))}else sendG(o,S2,hs[0])};
 preset(atk?'max':'eq');upd();const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=(W-w)/2+'px';el.style.top=Math.max(8,Math.min(60,(H-hh)/2))+'px'}
/* ===== ١٦ ديسمبر: واجهة الهجوم مثل رايز — بطاقة البرابرة، قائمة الانتظار، نافذة «قوات جديدة» بقائد أساسي + قائدين مساعدين ===== */
const RKU=[['inf','المشاة'],['arc','الرماة'],['cav','الفرسان'],['sie','المجانيق']],RKI={food:'rs_food.webp',wood:'rs_wood.webp',stone:'rs_stone.webp',gold:'rs_gold.webp'};
function rkLoot(o){const L=o.f?{food:o.lv*4500,wood:o.lv*3600,stone:o.lv*1500,gold:o.lv*600}:{food:o.lv*1500,wood:o.lv*1200};return L}
/* ١٧ ديسمبر: البرابرة مثل رايز — تقدر تهاجم لين أعلى مستوى هزمته +١، وأول مرة تهزم كل مستوى تاخذ مكافآت القتل الأول */
const barMx=()=>(P&&P.bmx)|0,barLock=o=>o.k==='bar'&&!o.f&&!o.m&&o.lv>barMx()+1,
 fkLoot=lv=>[['gkey',1],['book',1],['sp_g15',1]],
 rkSlot=(img,n)=>`<div class="rkc-it">${img?`<img src="${img}" alt="">`:''}${n?`<em>${n}</em>`:''}</div>`,
 rkSlots=(L,k)=>{let h=L.map(([img,n])=>rkSlot(img,n)).join('');for(let i=L.length;i<k;i++)h+=rkSlot();return h},
 fkImg=id=>id==='gkey'?'key_g.webp':id==='book'?'it_book.webp':'it_spg.webp';
/* ١٧ ديسمبر: صور جيمني (ui3_*) — كل شي بمكانه بالضبط مثل رايز */
const U3=(W,H)=>(x0,y0,x1,y1)=>`left:${(x0/W*100).toFixed(2)}%;top:${(y0/H*100).toFixed(2)}%;width:${((x1-x0)/W*100).toFixed(2)}%;height:${((y1-y0)/H*100).toFixed(2)}%`;
const u3it=(st,img,n,rar)=>`<div class="u3 u3it${img&&rar?' r_'+rar:''}" style="${st}">${img?`<img src="${img}" alt="">`:''}${n?`<em>${n}</em>`:''}</div>`;
/* ١٧ ديسمبر: مثل رايز — أنواع البرابرة، ٦ مكافآت، مؤقت الاختفاء، المشاركة، سهم الإشارة، ونقاط الحرب */
const BTN=['مروض الذئاب','رماة العظام','محاربو الفأس','حراس الصخر'],barT=o=>((Math.round(o.x)*31+Math.round(o.y)*17)>>>0)%4,
 BLIFE=6*3600e3,BGONE=10*60e3,barEnd=o=>{const off=((Math.round(o.x)*7919+Math.round(o.y)*104729)>>>0)%BLIFE,now=Date.now();return Math.floor((now+off)/BLIFE)*BLIFE-off+BLIFE},
 hms=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/36e5),m=Math.floor(ms/6e4)%60,ss=Math.floor(ms/1e3)%60;return [h,m,ss].map(v=>String(v).padStart(2,'0')).join(':')},
 bar6=o=>{const L=rkLoot(o);return [['i_gem.webp','10','1','purple'],['it_spg.webp','5د','1','green'],['it_book.webp',String(100),'1','blue'],['rs_food.webp',(L.food||0).toLocaleString('en'),'','green'],['rs_wood.webp',(L.wood||0).toLocaleString('en'),'','green'],['rs_stone.webp',(L.stone||o.lv*500).toLocaleString('en'),'','green']]},
 AP_MAX=1000,AP_REG=9000,AP_COST=50,apNow=()=>{if(!P)return AP_MAX;if(P.ap==null){P.ap=AP_MAX;P.apT=Date.now()}const v=Math.min(AP_MAX,P.ap+Math.floor((Date.now()-P.apT)/AP_REG));return v},
 apUse=n=>{const v=apNow();P.ap=v-n;P.apT=Date.now()-(v>=AP_MAX?0:(Date.now()-P.apT)%AP_REG);saveMap()};
/* البرابري يختفي آخر دورته (٦ ساعات) ويرجع بعد ١٠ دقايق بنفس مكانه */
setInterval(()=>{try{const now=Date.now();for(const o of (WD&&WD.bars)||[]){if(o.m||o.f)continue;const e=barEnd(o);if(e-now<1000&&!(o.dead&&o.dead>now)){o.dead=e+BGONE;need=true}}}catch(e){}},1000);
const u3it2=(st,img,n,c,rar)=>`<div class="u3 u3it${img&&rar?' r_'+rar:''}" style="${st}">${img?`<img src="${img}" alt="">`:''}${n?`<em>${n}</em>`:''}${c?`<b>${c}</b>`:''}</div>`;
function rkBar(o,x,y){const el=$('mpop');el.oninput=null;el.classList.add('rk');clearInterval(el._tm);
 const L=o.f?Object.entries(rkLoot(o)).map(([r,v])=>[RKI[r],v.toLocaleString('en'),'','green']):bar6(o),bt=barT(o),pic=o.f?'bf'+fortSt(o)+'.webp':'bt.webp?v=1',lk=barLock(o),nm=o.f?'حصن البرابرة':'البرابرة',tt=o.f?'حصن البرابرة':`${BTN[bt]} البرابرة`;let h;
 const img=`<img ${o.f?'':'class="u3bt"'} src="${pic}" alt="" onerror="this.onerror=null;this.className='';this.src='barb.webp'">`;
 if(!lk){const P_=U3(1952,1768),SL=[[842,485],[1180,485],[1501,485],[842,812],[1179,812],[1501,812]];el.style.width='min(340px,calc(94*var(--vw)))';
  h=`<div class="u3w u3b">
  <div class="u3 u3tag" style="${P_(30,40,380,140)}">${nm}</div><div class="u3 u3xy" style="${P_(420,40,1540,140)}">X:${DX(o.x)} Y:${o.y}</div><button class="u3 u3shr" data-x="shr" aria-label="مشاركة" style="${P_(1560,6,1730,196)}"></button>
  <i class="u3 u3inf" style="${P_(65,212,210,362)}"></i><b class="u3 u3tt" style="${P_(240,215,1840,335)}">مستوى ${o.lv} ${tt}</b>
  <div class="u3 u3pic" style="${P_(155,409,701,963)}">${img}</div>${o.f?'':`<div class="u3 u3tm" style="${P_(200,1022,660,1112)}"><i></i><span>${hms(barEnd(o)-Date.now())}</span></div>`}
  <small class="u3 u3lb" style="${P_(830,370,1780,480)}">المكافآت المحتملة:</small>
  ${SL.map(([a,b],k)=>u3it2(P_(a,b,a+267,b+272),...(L[k]||[]))).join('')}
  <button class="u3 u3btn" data-x="${o.f?'ral':'att'}" style="${P_(504,1195,1399,1503)}">${o.f?'حشد':'هجوم'}</button>
  <label class="u3 u3chk" style="${P_(492,1547,1760,1693)}"><input type="checkbox" ${P.stay?'checked':''}><i style="width:${(149/1268*100).toFixed(2)}%"></i><span>اثبت مكانك بعد الهجوم</span></label><i class="u3arw"></i></div>`}
 else{const P_=U3(1393,1539),S6=[[603,345],[843,345],[1072,345],[603,578],[843,578],[1072,578]],S3=[[350,931],[586,931],[823,931]],F=fkLoot(o.lv).map(([id,n])=>[fkImg(id),'',n,id==='gkey'?'gold':'blue']);el.style.width='min(300px,calc(90*var(--vw)))';
  h=`<div class="u3w u3l">
  <div class="u3 u3tag" style="${P_(34,34,270,103)}">${nm}</div><div class="u3 u3xy" style="${P_(300,34,1080,103)}">X:${DX(o.x)} Y:${o.y}</div><button class="u3 u3shr" data-x="shr" aria-label="مشاركة" style="${P_(1100,4,1230,150)}"></button>
  <i class="u3 u3inf" style="${P_(46,150,150,256)}"></i><b class="u3 u3tt" style="${P_(170,152,1340,232)}">مستوى ${o.lv} ${tt}</b>
  <div class="u3 u3pic" style="${P_(108,289,503,688)}">${img}</div><div class="u3 u3tm" style="${P_(130,726,480,792)}"><i></i><span>${hms(barEnd(o)-Date.now())}</span></div>
  <small class="u3 u3lb" style="${P_(590,262,1280,342)}">المكافآت المحتملة:</small>
  ${S6.map(([a,b],k)=>u3it2(P_(a,b,a+190,b+190),...(L[k]||[]))).join('')}
  <small class="u3 u3dv" style="${P_(420,835,980,900)}">مكافآت القتل الأول:</small>
  ${S3.map(([a,b],k)=>u3it2(P_(a,b,a+190,b+190),...(F[k]||[]))).join('')}
  <p class="u3 u3lk" style="${P_(90,1125,1300,1205)}">يرجى هزيمة البرابرة <b>مستوى ${barMx()+1}</b> أولاً.</p>
  <button class="u3 u3btn" data-x="srch" style="${P_(373,1210,1021,1430)}">بحث</button><i class="u3arw"></i></div>`}
 el.innerHTML=h;el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight,lx=Math.max(8,Math.min(W-w-8,x-w/2)),ty=Math.max(60,Math.min(H-hh-8,y-hh-14));el.style.left=lx+'px';el.style.top=ty+'px';
 {const a=el.querySelector('.u3arw');if(a){if(ty+hh<y+4){a.style.left=Math.max(14,Math.min(w-14,x-lx))+'px'}else a.remove()}}
 const tm=el.querySelector('.u3tm span');if(tm)el._tm=setInterval(()=>{if(!el.classList.contains('on'))return clearInterval(el._tm);tm.textContent=hms(barEnd(o)-Date.now())},1000);
 const cb=el.querySelector('.u3chk input');if(cb)cb.onchange=()=>{P.stay=cb.checked?1:0;saveMap()};
 el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;
  if(b.dataset.x==='shr'){const t=`${tt} مستوى ${o.lv} — X:${DX(o.x)} Y:${o.y}`;if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>G.toast('انسخت الإحداثيات 📋')).catch(()=>{});return}
  closePop();if(b.dataset.x==='srch'){BS.t='bar';BS.lv=barMx()+1;window.rkSearch&&window.rkSearch();return}if(b.dataset.x==='ral'){rallyTimeWin(o);return}attackWin(o)}}
/* قائمة الانتظار يمين الشاشة: الجيوش الطالعة + خانة «+» ولوحة «إرسال جيش جديد من مدينتك» */
function rkQueue(o,kind){if(MARCHES.length>=HMAX){G.toast(`عندك ${HMAX} جيوش طالعة، انتظر واحد يرجع`);return}if(!freeH().length&&myHeroes().some(k=>k)){G.toast('كل قادتك طالعين بمهمات، انتظر واحد يرجع');return}
 let q=$('rkq');if(!q){q=document.createElement('div');q.id='rkq';$('mside').parentNode.appendChild(q)}
 const hx=MARCHES.map(M=>`<div class="rkq-hx busy"><span><img src="lead_${M.h}.webp" alt="" onerror="this.remove()"></span><i>${mIc(M)}</i></div>`).join('');
 q.innerHTML=`<div class="rkq-col"><b class="rkq-t">قائمة انتظار ${MARCHES.length}/${HMAX}</b>${hx}<button class="rkq-hx add" data-q="new" aria-label="جيش جديد"><span>+</span></button></div>
  <div class="rkq-pop"><div class="rkq-msg">إرسال جيش جديد من مدينتك</div><button class="rkb blue" data-q="new">${kind==='gat'?'جمع':'قوات جديدة'}</button></div>`;
 q.className='on';const off=e=>{if(!q.contains(e.target)){q.className='';document.removeEventListener('pointerdown',off,true)}};setTimeout(()=>document.addEventListener('pointerdown',off,true),0);
 q.onclick=e=>{if(e.target.closest('[data-q="new"]')){q.className='';document.removeEventListener('pointerdown',off,true);rkWin(o,kind)}}}
/* نافذة «قوات جديدة» */
function rkWin(o,kind){const atk=kind!=='gat',isC=o.k==='city',T=window.City&&City.troops?City.troops():{inf:0,arc:0,cav:0,sie:0};
 const FH=freeH().filter(k=>k);let hs=[FH[0]||'',null,null];const sel={};const keys=RKU.map(r=>r[0]).filter(u=>T[u]>0);
 let w=$('rkw');if(!w){w=document.createElement('div');w.id='rkw';$('mside').parentNode.appendChild(w)}
 const cap=()=>hCap(hs[0]),tot=()=>keys.reduce((a,u)=>a+(sel[u]||0),0),sec=()=>hs.slice(1).filter(Boolean);
 const bp=atk?(isC?o.pw:barPow(o)):0,tgN=!atk?`جمع ${RNM[o.t]}`:isC?`مدينة ${o.nm}`:o.f?`حصن برابرة مستوى ${o.lv}`:`${BTN[barT(o)]} مستوى ${o.lv}`;
 const ttime=()=>{const a=[WD.me.x,WD.me.y],d=Math.hypot(o.x-a[0],o.y-a[1]);return Math.max(3,d/VMh(hs[0]))*1000};
 const pick=(slot)=>{const used=hs.filter(Boolean),opts=FH.filter(k=>!used.includes(k)||k===hs[slot]);const box=document.createElement('div');box.className='rkw-pk';
  box.innerHTML=`<div class="rkw-pkh"><b>${slot?'اختر قائد مساعد':'اختر القائد الأساسي'}</b><button data-pk="x" aria-label="إغلاق">✕</button></div><div class="rkw-pkg">${slot&&hs[slot]?'<button class="rkw-pki rm" data-pk="-"><span>✕</span><small>شيله</small></button>':''}${opts.map(k=>{const H=HSK[k]||{};return `<button class="rkw-pki ${hs[slot]===k?'on':''}" data-pk="${k}"><img src="lead_${k}.webp" alt=""><small>${H.nm||k}</small><em>${'★'.repeat(H.lv||1)}</em></button>`}).join('')||'<p>ما فيه قادة فاضيين</p>'}</div>`;
  w.querySelector('.rkw-in2').appendChild(box);box.onclick=ev=>{ev.stopPropagation();const b=ev.target.closest('[data-pk]');if(!b)return;const v=b.dataset.pk;if(v!=='x'){if(v==='-')hs[slot]=null;else{const j=hs.indexOf(v);if(j>=0&&j!==slot)hs[j]=hs[slot];hs[slot]=v}if(!hs[0])hs[0]=FH[0]||''}box.remove();draw()}};
 const setU=(u,v)=>{sel[u]=Math.max(0,Math.min(Math.round(v)||0,T[u],cap()-(tot()-(sel[u]||0))))};
 const draw=()=>{const H0=HSK[hs[0]]||{},ap=atk?heroPow(sel,hs[0],o,sec())*10*skA(hs[0]):0;
  {const P_=U3(2059,1404);const RW=keys.length?Math.min(180,746/keys.length):180;
  w.innerHTML=`<div class="u3w u3m rkw-in2">
  <b class="u3 u3mt" style="${P_(300,18,1750,108)}">قوات جديدة</b><button class="u3 u3x" data-w="x" aria-label="إغلاق" style="${P_(1930,12,2042,112)}"></button>
  <button class="u3 u3ld" data-sl="0" style="${P_(190,210,840,1060)}"><b>${H0.nm||'اختر قائد'}</b>${hs[0]?`<img src="lead_${hs[0]}.webp" alt="">`:'<span>+</span>'}</button>
  ${[1,2].map(i=>{const x=i===1?214:686;return `<button class="u3 u3hs${hs[i]?' on':''}" data-sl="${i}" aria-label="قائد مساعد" style="${P_(x,300,x+130,430)}">${hs[i]?`<img src="lf_${hs[i]}.webp" alt="">`:''}</button>`}).join('')}
  ${[206,320,430,542,652].map((x,k)=>`<i class="u3 u3sk${k&&hs[0]&&HSK[hs[0]]&&HSK[hs[0]].sk2[k-1]&&!HSK[hs[0]].sk2[k-1].on?' u3skl':''}" data-sk="${k}" style="${P_(x,1114,x+91,1206)};background-image:url(${k===0?(hs[0]&&SKT[hs[0]]?'ui4_sk_'+hs[0]:'ui4_sk_lock'):(hs[0]&&SK2.has(hs[0])?'ui4_sk'+(k+1)+'_'+hs[0]:'ui4_sk_lock')}.webp?v=1)"></i>`).join('')}
  <div class="u3 u3pl u3pa" style="${P_(196,1236,436,1300)}">+${Math.round((window.City&&City.tv?City.tv('atk'):0)*100)}%</div><div class="u3 u3pl u3px" style="${P_(446,1236,686,1300)}">+${Math.round((window.City&&City.tv?City.tv('hxp'):0)*100)}%</div><button class="u3 u3pl u3pm2" data-sl="0" style="${P_(696,1236,846,1300)}">المزيد</button>
  <button class="u3 u3fill" data-w="fill" aria-label="تعبئة سريعة" style="${P_(1908,232,2002,322)}"></button>
  <div class="u3 u3tr" style="${P_(904,188,1895,934)}">${keys.length?keys.map(u=>`<div class="u3row" style="height:${(RW/746*100).toFixed(2)}%"><span class="u3sh"><img src="p_${u}.webp" alt=""><i style="background-image:url(ui4_un_t${window.City&&City.topTier?City.topTier(u):1}.webp)"></i></span><div class="u3rc"><span><i class="u3ut" style="background-image:url(ui4_un_${u}.webp)"></i>${RKU.find(r=>r[0]===u)[1]}</span><div class="u3rs"><input type="range" min="0" max="${T[u]}" value="${sel[u]||0}" data-u="${u}" style="--p:${T[u]?(sel[u]||0)/T[u]*100:0}%" aria-label="${RKU.find(r=>r[0]===u)[1]}"><b data-c="${u}">${(sel[u]||0).toLocaleString('en')}</b></div></div></div>`).join(''):'<p class="u3no">ما عندك جيش — درّب جنود من الثكنات</p>'}</div>
  <div class="u3 u3st" style="${P_(930,962,1880,1158)}"><span><i class="u3q" data-w="h1"></i>الوحدات: <b>${tot().toLocaleString('en')}/${cap().toLocaleString('en')}</b></span>${atk&&o.k==='bar'&&!o.f&&!o.m?`<span><i class="u3q" data-w="h3"></i>سعر نقطة الحرب: <i class="u3ap"></i><b>${AP_COST}</b>&nbsp;<small>(عندك ${apNow()})</small></span>`:''}${atk?`<span><i class="u3q" data-w="h2"></i>القوة الإجمالية: <b>${Math.round(ap).toLocaleString('en')}</b></span>`:''}</div>
  <button class="u3 u3btn" data-w="clr" style="${P_(938,1182,1279,1323)}">مسح</button>
  <button class="u3 u3btn u3go" data-w="go" ${tot()?'':'disabled'} style="${P_(1356,1180,1853,1323)}"><b>مسير</b><small><i class="u3hg"></i>${mmss(ttime())}</small></button>
  ${atk&&tot()?`<div class="u3 u3pr" style="${P_(1356,1322,1853,1385)};color:${ap>=bp?'#7de07d':'#ff8a7a'}">${ap>=bp*1.5?'نصر حتمي':ap>=bp?'فوز متوقع':'خسارة متوقعة'}</div>`:''}</div>`}
  w.className='on'};
 const fill=()=>{keys.forEach(u=>sel[u]=0);let left=cap();for(const u of ['sie','cav','arc','inf'])if(keys.includes(u)){const v=Math.min(T[u],left);sel[u]=v;left-=v}};
 w.oninput=e=>{const u=e.target.dataset.u||e.target.dataset.n;if(!u)return;setU(u,+e.target.value);const r=w.querySelector(`[data-u="${u}"]`),n=w.querySelector(`[data-n="${u}"]`);if(e.target.dataset.u){r.value=sel[u];r.style.setProperty('--p',(T[u]?sel[u]/T[u]*100:0)+'%');if(n)n.value=sel[u];{const c=w.querySelector(`[data-c="${u}"]`);if(c)c.textContent=sel[u].toLocaleString('en')}clearTimeout(w._t);w._t=setTimeout(draw,250)}else{draw();const n2=w.querySelector(`[data-n="${u}"]`);if(n2){n2.focus();n2.setSelectionRange&&0}}};
 w.onclick=e=>{const s=e.target.closest('[data-sl]');if(s){pick(+s.dataset.sl);return}{const q=e.target.closest('[data-sk]');if(q){const H=hs[0]&&HSK[hs[0]],k=+q.dataset.sk;if(!H)return;if(!k){G.toast('⚔️ '+(SKD[hs[0]]?SKD[hs[0]][0]+': ':'')+H.sk);return}const S2=H.sk2[k-1];if(S2)G.toast((S2.on?'✨ ':'🔒 ')+S2.nm+': '+S2.t+(S2.on?'':' — تنفتح عند '+S2.st+' نجوم'));return}}const b=e.target.closest('[data-w]');if(!b)return;const v=b.dataset.w;
  if(v==='x'){w.className='';return}if(v==='clr'){keys.forEach(u=>sel[u]=0);draw();return}if(v==='fill'){fill();draw();return}if(v==='h1'){G.toast('الوحدات: عدد الجنود اللي اخترتهم / أكثر عدد يقدر القائد ياخذه');return}if(v==='h2'){G.toast('القوة الإجمالية: قوة جيشك مع القائد ومهارته');return}if(v==='h3'){G.toast(`نقاط الحرب: كل هجوم على البرابرة ياخذ ${AP_COST} نقطة، وترجع نقطة كل ${AP_REG/1000} ثواني (الأقصى ${AP_MAX})`);return}
  if(v==='go'&&tot()&&o.k==='bar'&&!o.f&&!o.m&&apNow()<AP_COST){G.toast(`نقاط الحرب ما تكفي (عندك ${apNow()} من ${AP_MAX}) — ترجع نقطة كل ${AP_REG/1000} ثواني`);return}if(v==='go'&&tot()){const S2={};keys.forEach(u=>{if(sel[u]>0)S2[u]=sel[u]});w.className='';
   send(o,S2,hs[0],null,0,0,sec())}};
 fill();draw()}
/* توزيع الجنود على القادة المختارين حسب سعة كل قائد */
function splitT(sel,hs){const caps=hs.map(hCap),C=caps.reduce((a,b)=>a+b,0)||1,out=hs.map(()=>({})),room=[...caps];
 for(const u of ['sie','cav','arc','inf']){const n=sel[u]||0;if(!n)continue;let left=n;
  hs.forEach((k,i)=>{const v=Math.min(room[i],Math.floor(n*caps[i]/C));if(v){out[i][u]=v;room[i]-=v;left-=v}});
  for(let i=0;left>0&&i<hs.length;i++){const v=Math.min(room[i],left);if(v){out[i][u]=(out[i][u]||0)+v;room[i]-=v;left-=v}}}
 return hs.map((k,i)=>[k,out[i]]).filter(([k,t])=>Object.values(t).some(v=>v>0))}
function armyPow(T){const F=u=>window.City&&City.tierF?City.tierF(u):1;return Math.round((T.inf||0)*F('inf')+(T.arc||0)*F('arc')+(T.cav||0)*2*F('cav')+(T.sie||0)*3*F('sie'))}
function attackWin(o){if(barLock(o)){G.toast(`لازم تهزم البرابرة مستوى ${barMx()+1} أول`);return}if(o.real){G.toast('الهجوم على اللاعبين الحقيقيين ينفتح قريب ⚔️');return}if(o.k==='city'&&o.sh){G.toast('🛡️ هذي المدينة محمية بدرع السلام، ما تقدر تهاجمها');return}armyPick(o,'att')}
/* نقطة وقوف الجيش: قبل الهدف بمسافة حجمه، من نفس الجهة اللي جاي منها (ما يدخل جوا القلعة) */
function tgR(o){if(o.thr)return 10;if(o.twr!=null)return 10;if(o.pal)return 15*PHW/18;if(o.k==='city'){const l=o.lv||1;return CSZ()*.5*(3.4+Math.min(30,l)*.14)*1.4+1.4}if(o.k==='bar'&&o.f)return .5*(3.6+fortSt(o)*.9)+1.3;if(o.k==='bar')return 2.4;return 1.6}
function stopPt(o,a,GO){const tx=o.x+(GO?GO[0]:0),ty=o.y+(GO?GO[1]:0),dx=tx-a[0],dy=ty-a[1],L=Math.hypot(dx,dy)||1,R=Math.min(L*.8,tgR(o)+1.7);return [tx-dx/L*R,ty-dy/L*R]}
function send(o,T,h,grp,quiet,noOut,h2){if(o.k==='city'&&City.breakShield)City.breakShield();const GO=[[0,0],[-2.2,1.3],[2.2,1.3],[0,2.6]][grp?grp.n++:0],a=[WD.me.x,WD.me.y],b=stopPt(o,a,GO),d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(City.sendOut&&!noOut)City.sendOut(T);
 if(o.k==='bar'&&!o.f&&!o.m&&!grp)apUse(AP_COST);const NM_={stay:o.k==='bar'&&!o.m&&P&&P.stay?1:0,h:h||'',h2:h2||[],grp:grp||null,tg:o,T,a:[a[0]+(MARCHES.length%2?.8:-.8)*Math.min(1,MARCHES.length),a[1]+MARCHES.length*.5],b,ph:'go',t0:performance.now(),dur:1};{const p0=wPath(NM_.a,b);NM_.a1=exitPt(NM_.a,p0.pts[1]);NM_.pg=wPath(NM_.a1,b);NM_.dur=Math.max(3,NM_.pg.L/VMh(h))*1000}MARCHES.push(NM_);if(grp)grp.list.push(NM_);need=true;if(!quiet)G.toast((HSK[h]?HSK[h].nm:'جيشك')+' طلع للهجوم')}


/* ===== أراضي التحالف: الحصن والرايات ===== */
const TR_F=20,TR_G=9;
const terr=()=>window.City&&City.terr?City.terr():null;
function terrCircles(all){const t=terr();if(!t||!t.fort)return [];const C=[];if(all||t.fort.st==='done')C.push([t.fort.x,t.fort.y,TR_F]);for(const f of t.flags||[])if(all||f.st==='done')C.push([f.x,f.y,TR_G]);return C}
function inTerr(x,y){return terrCircles().some(([cx,cy,r])=>Math.hypot(x-cx,y-cy)<=r)}
let TBC=null;
function terrDraw(){const _t=terr(),C=_t&&_t.fort&&_t.fort.st==='done'?[[_t.fort.x,_t.fort.y,TR_F]]:[];/* الحدود: دايرة الحصن لحالها (طلبه) */if(!C.length)return;const N=160,poly=(cx,cy,r)=>{const P=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2;P.push(PJ(cx+Math.cos(a)*r,cy+Math.sin(a)*r))}return P};
 const path=(c,P)=>{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]);c.closePath()};
 /* التعبئة الزرقا الخفيفة */
 ctx.save();ctx.beginPath();for(const [cx,cy,r] of C)path(ctx,poly(cx,cy,r));ctx.fillStyle='rgba(47,134,232,.16)';ctx.fill('nonzero');ctx.restore();
 /* الخط: نرسم كل الدواير على طبقة لحالها ونمسح داخلها، فيطلع خط واحد متصل حول الأرض كلها */
 const lw=Math.max(2,cam.s*.12),cw=cv.width,ch=cv.height;if(!TBC)TBC=document.createElement('canvas');if(TBC.width!==cw||TBC.height!==ch){TBC.width=cw;TBC.height=ch}
 const c=TBC.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cw,ch);c.setTransform(ctx.getTransform());
 c.strokeStyle='#2f86e8';c.lineWidth=lw;c.lineJoin='round';c.beginPath();for(const [cx,cy,r] of C)path(c,poly(cx,cy,r));c.stroke();
 const sh=lw*.5/Math.max(.1,cam.s);c.globalCompositeOperation='destination-out';c.beginPath();for(const [cx,cy,r] of C)path(c,poly(cx,cy,Math.max(.1,r-sh)));c.fill('nonzero');c.globalCompositeOperation='source-over';
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(TBC,0,0);ctx.restore()}
function terrObjs(L){const t=terr();if(!t||!t.fort)return;const s=cam.s,now=Date.now();
 const one=(o,kind)=>L.push({y:o.y,f(){const [X,Y,k]=PJ(o.x,o.y);const im=img(kind==='fort'?'al_fort.webp?v=2':'al_flagb.webp'),h=(kind==='fort'?13.5:3)*s*k,bld=o.st!=='done';
  if(TL()&&kind==='fort'&&FAR>0){const fi=img('mi_fort.webp?v=1');if(ready(fi)){const fh=MIH()*1.5,fw=fh*fi.naturalWidth/fi.naturalHeight;ctx.save();ctx.globalAlpha=FAR;ctx.drawImage(fi,X-fw/2,Y-fh*.85,fw,fh);ctx.restore()}if(FAR>=1){hits.push({o:{k:'afort',ref:o,x:o.x,y:o.y},x:X,y:Y-fh2(),r:22});return}}
  if(ready(im)){const w=h*im.naturalWidth/im.naturalHeight;ctx.save();ctx.globalAlpha=(bld?.55:1)*(TL()&&kind==='fort'?1-FAR:1);if(!(window.flagCanvas&&flagCanvas(ctx,kind==='fort'?'al_fort.webp?v=2':'al_flagb.webp',X-w/2,Y-h*.85,w,h,performance.now()/1000)))ctx.drawImage(im,X-w/2,Y-h*.85,w,h);else FXON=1;ctx.restore()}
  /* الصورة لسا تتحمّل: ما نرسم مربع بدالها */
  if(bld){const q=Math.max(0,Math.min(1,1-(o.end-now)/(o.dur*1000)));gBar(X,Y-h-10,q,'بناء');need=true}
  hits.push({o:{k:kind==='fort'?'afort':'aflag',ref:o,x:o.x,y:o.y},x:X,y:Y-h*.4,r:Math.max(18,h*.5)})}});
 one(t.fort,'fort');(t.flags||[]).forEach(f=>one(f,'flag'));
 /* مزرعة التحالف: نقطة جمع قمح لكل أعضاء التحالف */
 if(t.farm){const o=t.farm;L.push({y:o.y,f(){const [X,Y,k]=PJ(o.x,o.y);const im=img((City.NODES[o.t||'food']||City.NODES.food)[1]),h=4.5*s*k,bld=o.st!=='done';
  if(ready(im)){const w=h*im.naturalWidth/im.naturalHeight;ctx.save();if(bld)ctx.globalAlpha=.55;ctx.drawImage(im,X-w/2,Y-h*.8,w,h);ctx.restore()}
  if(bld){const q=Math.max(0,Math.min(1,1-(o.end-now)/(o.dur*1000)));gBar(X,Y-h-10,q,'بناء');need=true}
  hits.push({o:{k:'afarm',ref:o,x:o.x,y:o.y},x:X,y:Y-h*.4,r:Math.max(18,h*.5)})}})}
 /* فخاخ الصيد والغول وقت الصيد (تصاميمه al_trap وbear) */
 (t.traps||[]).forEach((o,i)=>L.push({y:o.y,f(){const [X,Y,k]=PJ(o.x,o.y),h=6*s*k,r=h*.45,bld=o.st!=='done',on=o.ev&&now<o.ev.e,im=img('al_trap.webp?v=3');
  if(ready(im)){const w=h*im.naturalWidth/im.naturalHeight;ctx.save();if(bld)ctx.globalAlpha=.55;ctx.drawImage(im,X-w/2,Y-h*.6,w,h);ctx.restore()}
  if(on){const bi=img('ghoul_sheet.webp?v=3');if(ready(bi)){const tn=performance.now(),fw=bi.naturalWidth/8,fh=bi.naturalHeight/2,bh=h*.42,ch=bh*1.25,cw=ch*fw/fh,bot=Y+bh*.22;
   /* الغول: الصف الأول وقفة (يتنفس ويزمجر)، والصف الثاني هجوم لما جيش يقاتله أو يوصل ضرر جديد */
   const tot=Object.values(o.ev.d||{}).reduce((a,b)=>a+b,0);if(BEARD[i]!=null&&tot>BEARD[i])BEARA[i]=tn;BEARD[i]=tot;
   const fight=MARCHES.some(M=>M.tg&&M.tg.bear&&M.tg.i===i&&M.ph==='fight'),att=fight||tn-(BEARA[i]||-1e9)<8*110,fr=att?Math.floor(tn/110)%8:Math.floor(tn/170)%8;
   ctx.drawImage(bi,fr*fw,(att?1:0)*fh,fw,fh,X-cw/2,bot-ch,cw,ch);need=true}}
  if(bld){const q=Math.max(0,Math.min(1,1-(o.end-now)/(o.dur*1000)));gBar(X,Y-h*.6-14,q,'بناء');need=true}
  else if(on){const q=Math.max(0,(o.ev.e-now)/(30*60e3));gBar(X,Y-h*.6-14,q,'👹 صيد');need=true}
  hits.push({o:{k:'atrap',i,ref:o,x:o.x,y:o.y},x:X,y:Y-r*.3,r:Math.max(18,r)})}}))}
const BEARA={},BEARD={};

/* عمود نور طويل فوق قلعة الظلام والعروش: فيديو كلينق تحت + عمود ممتد لفوق + نجمة بالرأس (يبين حتى لو بعّدت) */
function crownFx(X,by,kk){const bm=img('thr_cr.webp?v=1');if(!ready(bm))return pin(X,by,kk*1.15);const CW=240,CH=230,ft=performance.now()/75,f0=Math.floor(ft)%40,f1=(f0+1)%40,t=ft-Math.floor(ft),w=84*kk,h=w*CH/CW;ctx.save();ctx.globalAlpha=1-t;ctx.drawImage(bm,(f0%8)*CW,Math.floor(f0/8)*CH,CW,CH,X-w/2,by-h,w,h);ctx.globalAlpha=t;ctx.drawImage(bm,(f1%8)*CW,Math.floor(f1/8)*CH,CW,CH,X-w/2,by-h,w,h);ctx.restore();need=true}
function lightFx(src,X,baseY,w){const bm=img(src);if(!ready(bm))return;const CW=128,CH=360,ft=performance.now()/120,f0=Math.floor(ft)%40,f1=(f0+1)%40,t=ft-Math.floor(ft),SW=Math.max(w*1.05,60),VH=SW*200/204+Math.max(SW*160/204,Math.min(H*.16,140)),VW=VH*CW/CH,top=baseY-VH;
 ctx.save();ctx.globalAlpha=1-t;ctx.drawImage(bm,(f0%8)*CW,Math.floor(f0/8)*CH,CW,CH,X-VW/2,top,VW,VH);ctx.globalAlpha=t;ctx.drawImage(bm,(f1%8)*CW,Math.floor(f1/8)*CH,CW,CH,X-VW/2,top,VW,VH);ctx.restore();need=true}
function vortexFx(src,X,baseY,w){const bm=img(src);if(!ready(bm))return;const CW=186,CH=360,ft=performance.now()/120,f0=Math.floor(ft)%40,f1=(f0+1)%40,t=ft-Math.floor(ft),VW=Math.max(w*.5,34),VH=VW*CH/CW,top=baseY-VH*.92;
 ctx.save();ctx.globalAlpha=1-t;ctx.drawImage(bm,(f0%8)*CW,Math.floor(f0/8)*CH,CW,CH,X-VW/2,top,VW,VH);ctx.globalAlpha=t;ctx.drawImage(bm,(f1%8)*CW,Math.floor(f1/8)*CH,CW,CH,X-VW/2,top,VW,VH);ctx.restore();need=true}
function beamStar(src,X,baseY,w){const bm=img(src);if(!ready(bm))return;const ft=performance.now()/250,f0=Math.floor(ft)%40,f1=(f0+1)%40,t=ft-Math.floor(ft),SW=Math.max(w*1.05,60),SH=SW*200/204,BL=Math.max(SW*160/204,Math.min(H*.16,140)),top=baseY-BL-SH;
 const one=(f,a)=>{const sx=(f%8)*204,sy=Math.floor(f/8)*360;ctx.globalAlpha=a;ctx.drawImage(bm,sx,sy,204,200,X-SW/2,top,SW,SH+.5);ctx.drawImage(bm,sx,sy+200,204,160,X-SW/2,top+SH,SW,BL)};
 ctx.save();one(f0,1-t);one(f1,t);ctx.restore();need=true}
function beamDraw(src,X,baseY,w,rgb,star){const bm=img(src);if(!ready(bm))return;const tn=performance.now(),fw=240,fh=360,N=40,ft=tn/250,f0=Math.floor(ft)%N,f1=(f0+1)%N,t=ft-Math.floor(ft),
 bw=Math.max(w*.28,16),sh=bw*2.25,TH=Math.max(sh,Math.min(H*.16,140)),top=baseY-TH,cw=bw*.34;
 /* قطعة وحدة: فيديو النور نفسه يتمدد لين النجمة (بدون عمود ثاني فوقه) */
 ctx.save();ctx.globalAlpha=1-t;ctx.drawImage(bm,(f0%8)*fw,Math.floor(f0/8)*fh,fw,fh,X-bw/2,top,bw,TH);ctx.globalAlpha=t;ctx.drawImage(bm,(f1%8)*fw,Math.floor(f1/8)*fh,fw,fh,X-bw/2,top,bw,TH);ctx.globalAlpha=1;
 /* النجمة (فيديو كلينق) */
 const si=img(star);if(ready(si)){const z=Math.max(bw*1.7,40),sf=Math.floor(tn/250)%N,sg=(sf+1)%N;ctx.globalAlpha=1-t;ctx.drawImage(si,(sf%8)*200,Math.floor(sf/8)*200,200,200,X-z/2,top-z/2,z,z);ctx.globalAlpha=t;ctx.drawImage(si,(sg%8)*200,Math.floor(sg/8)*200,200,200,X-z/2,top-z/2,z,z)}
 ctx.restore();need=true}
/* ---------- قصر الملوك: يفتح كل خميس ٧ المغرب لين الجمعة ١ الفجر (بتوقيت السعودية) ---------- */
const PAL_AT=16*3600e3,PAL_DUR=6*3600e3,PWK=7*864e5,PAL_G0=10e6;
const palWk=now=>Math.floor((now-PAL_AT)/PWK)*PWK+PAL_AT;
let PALS=null,palAt=0,palBusy=false;
function palSt(now=Date.now()){const ws=palWk(now),open=now-ws<PAL_DUR,cur=PALS&&PALS.wk===ws;
 return {open,ws,left:open?ws+PAL_DUR-now:ws+PWK-now,h:PALS&&PALS.h||null,g:open?(cur?+PALS.g||PAL_G0:(PALS&&PALS.h?Math.max(+PALS.g||0,PAL_G0/2):PAL_G0)):0,win:PALS&&(cur?PALS.win:PALS.h?{...PALS.h}:PALS.win)||null}}
async function palSync(force){if(palBusy||(!force&&Date.now()-palAt<30e3))return;palBusy=true;
 try{const d=await firebase.firestore().collection('config').doc('palace').get();PALS=d.exists?d.data():{};palAt=Date.now();need=true;try{palClaimTry()}catch(e){}}catch(e){}finally{palBusy=false}}
const palMy=()=>window.City&&City.raMe?City.raMe():{aid:''};
const dhm=ms=>{const m=Math.ceil(Math.max(0,ms)/60e3),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mi=m%60;return [d?d+' يوم':'',h?h+' ساعة':'',!d&&mi?mi+' دقيقة':''].filter(Boolean).join(' و')||'أقل من دقيقة'};
const fmtN=n=>Math.round(n).toLocaleString('en');
/* ١٨ ديسمبر: قلعة الحدث المتحركة (فيديو جيمني) — الفيديو فوق نصه لون ونص تحت شفافية، ونرسمه بـWebGL لكانفس شفاف. الدرع فيديو على أسود يندمج بـscreen */
const EVV={};function evVid(src,stk){let o=EVV[src];if(o)return o;const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.src=src;o=EVV[src]={v,stk,on:false,t:0,c:null,gl:null,lt:-1};
 if(stk){try{const c=document.createElement('canvas'),gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:true});if(gl){const sh=(t,x)=>{const q=gl.createShader(t);gl.shaderSource(q,x);gl.compileShader(q);return q},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=(p+1.)*.5;gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,(stk==='lum'?'precision mediump float;uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,vec2(u.x,1.-u.y)).rgb;float m=max(c.r,max(c.g,c.b)),a=clamp((m-.04)*1.1,0.,1.);gl_FragColor=vec4(c*(a/max(m,.001)),a);}':'precision mediump float;uniform sampler2D t;varying vec2 u;void main(){float y=(1.-u.y)*.5;vec3 c=texture2D(t,vec2(u.x,y)).rgb;float a=texture2D(t,vec2(u.x,y+.5)).r;gl_FragColor=vec4(min(c,vec3(a)),a);}')));gl.linkProgram(pr);gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);for(const [k,v2] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v2);o.c=c;o.gl=gl}}catch(e){}}
 return o}
/* يرجّع شي ينرسم (كانفس الفيديو) أو null لو الفيديو ما جهز — ويشغّل الفيديو لو واقف */
function evFrame(src,stk){const o=evVid(src,stk),v=o.v,now=performance.now();if(!o.on||(v.paused&&now-o.t>2000)){o.on=true;o.t=now;const p=v.play();if(p&&p.catch)p.catch(()=>{})}WVFX=1;
 /* ١٨ ديسمبر: حتى لو الفيديو واقف (توفير الطاقة بالآيفون) نرسم آخر فريم بدل ما يختفي */
 if(v.readyState<2||!v.videoWidth)return null;if(!stk)return v;const W2=v.videoWidth,H2=stk==='lum'?v.videoHeight:v.videoHeight/2;
 if(o.gl&&!o.bad){const gl=o.gl;if(o.c.width!==W2||o.c.height!==H2){o.c.width=W2;o.c.height=H2;gl.viewport(0,0,W2,H2)}if(v.currentTime!==o.lt||!o.ok){o.lt=v.currentTime;try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(gl.getError()!==gl.NO_ERROR)throw 0;o.ok=1}catch(e){o.bad=1}}if(!o.bad)return o.c}
 /* احتياط بدون WebGL: نعالج البكسلات بنص الدقة */
 try{const w=W2>>1,h=H2>>1;if(!o.c2){o.c2=document.createElement('canvas');o.x2=o.c2.getContext('2d');o.t2=document.createElement('canvas');o.tx=o.t2.getContext('2d',{willReadFrequently:true})}
  if(o.c2.width!==w){o.c2.width=w;o.c2.height=h;o.t2.width=w;o.t2.height=stk==='lum'?h:h*2}
  if(v.currentTime!==o.lt2||!o.ok2){o.lt2=v.currentTime;o.tx.drawImage(v,0,0,o.t2.width,o.t2.height);const sd=o.tx.getImageData(0,0,o.t2.width,o.t2.height).data,od=o.x2.createImageData(w,h),d=od.data,n=w*h;
   if(stk==='lum'){for(let i=0,j=0;i<n;i++,j+=4){const r=sd[j],g=sd[j+1],b=sd[j+2],m=r>g?(r>b?r:b):(g>b?g:b);let a=(m-10)*1.1;a=a<0?0:a>255?255:a;const q=a>0?255/a:0;d[j]=r*q;d[j+1]=g*q;d[j+2]=b*q;d[j+3]=a}}
   else{const off=n*4;for(let j=0;j<off;j+=4){const a=sd[j+off],q=a>0?255/a:0;d[j]=sd[j]*q;d[j+1]=sd[j+1]*q;d[j+2]=sd[j+2]*q;d[j+3]=a}}
   o.x2.putImageData(od,0,0);o.ok2=1}return o.c2}catch(e){return null}}
function evOff(src){const o=EVV[src];if(o&&o.on){try{o.v.pause()}catch(e){}o.on=false}}
function evPause(){for(const k in EVV){const o=EVV[k];if(o.on){try{o.v.pause()}catch(e){}o.on=false}}}
function palObjs(L){palSync();const s=cam.s;L.push({y:PALY,f(){const [X,Y,k]=PJ(PALX,PALY),im=img('evt_castle.webp?v=2'),w=PHW*2.15*3.0*s*k/* ١٨ ديسمبر ١١:٥٨: أكبر ×١٫٥ زيادة عشان تبين أكبر من قلاع اللاعبين بفرق واضح */,h=w*594/616;
 const q0=palSt(),war=TL()&&(q0.open||window.__palWar),fy=Y+h*.06;if(war)palRing(X,fy,w*.98,0);
 ctx.save();ctx.globalAlpha=1-FAR;if(TL()&&FAR<1&&!NMAP)groundBase(X,Y+h*.1,w*1.25,3);ctx.restore();if(TL())domeDraw('back');ctx.save();ctx.globalAlpha=1-FAR;if(FAR<1&&!NMAP){const vf=(X>-w&&X<W+w&&Y>-h&&Y<cv.height/dpr+h*1.5)?evFrame('evt_castle.mp4?v=2',true):(evOff('evt_castle.mp4?v=2'),null);if(vf)ctx.drawImage(vf,X-w/2,Y-h*.62,w,h);else if(ready(im))ctx.drawImage(im,X-w/2,Y-h*.62,w,h)}else evOff('evt_castle.mp4?v=2');ctx.restore();
 /* ١٨ ديسمبر: من بعيد تتحول لأيقونة قلعة الظلام (تصميمه) */if(FAR>0){const pi=img('mi_pal.webp?v=1');if(ready(pi)){const ph=MIH()*1.9,pw=ph*pi.naturalWidth/pi.naturalHeight;ctx.save();ctx.globalAlpha=FAR;ctx.drawImage(pi,X-pw/2,Y-ph*.75,pw,ph);ctx.restore()}}
 if(war)palRing(X,fy,w*.98,1);
 /* الفقاعة صارت كبيرة تغطي القلاع الصغيرة (تنرسم بعد الكل: domeObj) */
 /* عمود النور الأزرق فوق قلعة الظلام (فيديو كلينق) */
 
 const q=palSt(),my=palMy().aid,H=q.h,col=H?(my&&H.aid===my?'#5cc8ff':'#ff6b6b'):'#ffd54a';
 if(TL())labels.push(()=>{const kk=Math.min(1.1,Math.max(.7,s*k/22)),ty=FAR>0?(Y-h*.7)*(1-FAR)+(Y-MIH()*1.9*.75)*FAR:Y-h*.7;palTag(X,ty-44*kk,kk,q,H,col)});else labels.push(()=>{const kk=Math.min(1.15,Math.max(.7,s*k/22));plate(X,Y+h*.34+6,H?`👑 [${H.tg}] ${H.nm}`:'👑 قصر الملوك',col,null,kk);
  if(q.open)plate(X,Y+h*.34+6+30*kk,'⚔️ الحرب شغالة · '+mmss(q.left).replace(/^(\d+):/,(a,m)=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+':'),'#ffb4a0',null,kk*.85)});
 if(q.open)need=true;
 hits.push({o:PALO,x:X,y:Y-h*.25,r:w*.42})}})}
function palPop(x,y){palSync(true);const el=$('mpop'),q=palSt(),me=palMy(),H=q.h,mine=H&&me.aid&&H.aid===me.aid;el.style.width='min(300px,calc(92*var(--vw)))';el.oninput=null;
 const row=(a,b)=>`<div class="mpr"><span>${a}</span><b>${b}</b></div>`;
 el.innerHTML=`<div class="mpt"><div><b>👑 قصر الملوك</b><small>X:${DX(PALX)} Y:${PALY}</small></div></div>`
  +row('الحالة',q.open?'⚔️ مفتوح — يقفل بعد '+dhm(q.left):'🔒 مقفل — يفتح بعد '+dhm(q.left))
  +row(q.open?'المسيطر الحين':'👑 ملك الأسبوع',H?esc(`[${H.tg}] ${H.nm}`):'ما أحد')
  +(q.open?row('🛡️ قوة الحامية',fmtN(q.g)):'')
  +(q.open&&me.aid?row('قلاعكم الصغيرة',`${twrMine()} من ٥ · +${twrMine()*10}٪ قوة`):'')
  +(!q.open&&q.win&&H&&q.win.aid!==H.aid?row('الأسبوع اللي قبل',esc(`[${q.win.tg}] ${q.win.nm}`)):'')
  +(()=>{const D=PALS&&PALS.wk===q.ws?PALS:PALS&&PALS.last&&!q.open?PALS.last:null,L=palRank(D),me=window.CloudSave&&CloudSave.uid&&CloudSave.uid(),n=L.findIndex(x=>x.u===me)+1;
    return L.length?`<p class="mrp">ترتيب المساهمة بالحرب${q.open?'':' (آخر حرب)'}:</p>`+L.slice(0,5).map((r,i)=>row(`${i+1}. ${esc(r.nm)}`,fmtN(r.d))).join('')+(n>5?row(`ترتيبك #${n}`,fmtN(L[n-1].d)):''):''})()
  +(!q.open&&H&&palBuff()?row('⚡ بف تحالفك','+٥٪ قوة الجيش لين الحرب الجاية'):'')
  +`<p class="mrp">الجوائز: صندوق لكل أعضاء التحالف الفائز، وتاج «ملك» لقائده، و+٥٪ قوة لين الحرب الجاية، وجوائز لكل اللي شاركوا حسب ترتيب المساهمة (الهجوم والتعزيز).</p>`
  +`<p class="mrp">يفتح كل خميس ٧ المغرب لين الجمعة ١ الفجر. التحالف اللي يكسر الحامية يحتل القصر، والتحالف اللي ماسكه وقت القفل هو ملك الأسبوع.</p>`
  +(q.open?(me.aid?(mine?`<button class="bt blue" data-x="patt">🛡️ عزّز الحامية</button>`:`<button class="bt red" data-x="patt">⚔️ هاجم القصر</button>${allyMem().length&&!RL?'<button class="bt gold" data-x="pral">🚩 حشد على القصر</button>':''}`):'<p class="mrp">لازم تكون بتحالف عشان تهاجم القصر</p>'):'');
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';
 const tg={k:'bar',pal:1,lv:25,x:PALX,y:PALY,nm:'قصر الملوك'};
 el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const a=b.dataset.x;closePop();
  if(!palSt().open){G.toast('القصر مقفل الحين');return}
  if(a==='patt')armyPick(tg,'att');else if(a==='pral')rallyTimeWin(tg)}}

/* جوائز قصر الملوك */
const PAL_BUFF=.05;
function palBuff(){const q=palSt();return !q.open&&q.h&&palMy().aid&&q.h.aid===palMy().aid?PAL_BUFF:0}
function palKing(uid){const q=palSt();return !q.open&&q.h&&q.h.lu&&q.h.lu===uid}
function palRank(D){return Object.entries((D&&D.d)||{}).sort((a,b)=>b[1]-a[1]).map(([u,d])=>({u,d,nm:(D.n||{})[u]||'حاكم',a:(D.a||{})[u]||''}))}
function palRw(n){return n===1?{gem:1000,food:500000,wood:500000,stone:250000,gold:120000,sp_g480:5,sp_t480:3}:n<=3?{gem:600,food:300000,wood:300000,stone:150000,gold:80000,sp_g480:3,sp_t480:2}:n<=10?{gem:300,food:150000,wood:150000,stone:80000,gold:40000,sp_g60:8}:{gem:100,food:60000,wood:60000,stone:30000,gold:15000,sp_g60:3}}
const PAL_WIN={gem:500,food:300000,wood:300000,stone:150000,gold:80000,sp_g480:3};
function palClaimTry(){if(!PALS||!window.City||!City.palClaim)return;const now=Date.now(),ws=palWk(now),me=window.CloudSave&&CloudSave.uid&&CloudSave.uid(),my=palMy().aid;if(!me)return;
 const D=PALS.wk===ws&&now>ws+PAL_DUR+120e3?{wk:PALS.wk,h:PALS.h,d:PALS.d,n:PALS.n,a:PALS.a}:PALS.last&&PALS.last.wk<ws?PALS.last:null;if(!D||City.palDone(D.wk))return;
 const L=palRank(D),n=L.findIndex(x=>x.u===me)+1,win=!!(D.h&&my&&D.h.aid===my);if(!n&&!win)return;
 const R={},add=o=>{for(const k in o)R[k]=(R[k]||0)+o[k]};if(n)add(palRw(n));if(win)add(PAL_WIN);
 City.palClaim(D.wk,R,(win?'👑 تحالفك ملك الأسبوع! ':'⚔️ خلصت حرب القصر — ')+(n?`ترتيبك بالمساهمة #${n} من ${L.length}`:'جائزة التحالف الفائز'),win||n<=3?2:n<=10?1:0)}
const PERR={p_off:'القصر مقفل الحين',slow:'انتظر شوي قبل الهجوم الجاي',no_ally:'لازم تكون بتحالف',busy:'السيرفر مشغول، جرّب مرة ثانية'};
function palSend(ap,n){srv('/aly/pal',{ap:Math.round(ap||0),n:n||1}).then(j=>{PALS=j.pal;palAt=Date.now();need=true;
  G.toast(j.res==='cap'?`👑 احتليتوا قصر الملوك! [${j.pal.h.tg}] ${j.pal.h.nm}`:j.res==='reinf'?`🛡️ عزّزت حامية القصر — قوتها ${fmtN(j.pal.g)}`:`⚔️ ضربت الحامية — باقي ${fmtN(j.pal.g)}`)})
 .catch(e=>G.toast('⛔ '+(PERR[e.message]||e.message)))}
/* ---------- عرش الملك: لكل حضارة عرش بنص منطقتها، يفتح كل ٣ أيام ساعتين (٤–٦ العصر بتوقيت السعودية) ----------
   ما يدخله إلا تحالفات نفس الحضارة (حضارة القائد)، والتحالف اللي يمسكه أطول وقت يصير له لين الفعالية الجاية، والجوائز صناديق حسب ترتيب المساهمة */
const THR_AT=13*3600e3,THR_P=3*864e5,THR_DUR=2*3600e3,THR_G0=3e6;
const thrWin=now=>Math.floor((now-THR_AT)/THR_P)*THR_P+THR_AT;
const THRS={};let thrAt=0,thrBusy=false;
const civNm=c=>((window.G&&G.CIVS||[]).find(x=>x.id===c)||{}).short||c;
function thrBest(P){if(!P||!P.wk)return null;const T={...(P.t||{})};if(P.h)T[P.h.aid]=(T[P.h.aid]||0)+Math.max(0,Math.min(Date.now(),P.wk+THR_DUR)-P.h.at);let b=null,bt=0;for(const k in T)if(T[k]>bt){bt=T[k];b=k}return b?{aid:b,ms:bt,...((P.tn||{})[b]||{})}:null}
function thrSt(c,now=Date.now()){const P=THRS[c]||{},ws=thrWin(now),open=now-ws<THR_DUR,cur=P.wk===ws;
 /* المالك: وقت الحرب = اللي ماسكه الحين؛ بعدها = اللي مسكه أطول وقت بآخر فعالية */
 const own=open?(cur?P.own||null:thrBest(P)):(cur?thrBest(P):thrBest(P)||P.own||null);
 return {open,ws,left:open?ws+THR_DUR-now:ws+THR_P-now,h:open&&cur?P.h||null:null,own,g:open?(cur?+P.g||THR_G0:THR_G0):0,P}}
const THRC_XY=[[213,155],[487,155],[60,243],[639,243],[32,375],[668,375],[257,365],[452,365],[180,480],[520,480]].map(([x,y])=>[x/700,y/664]);
const thrG=c=>{const q=thrSt(c);return Math.max(1,q.g||THR_G0)};
async function thrSync(force){if(thrBusy||(!force&&Date.now()-thrAt<60e3))return;thrBusy=true;
 try{const db=firebase.firestore();await Promise.all(THRC.map(c=>db.collection('config').doc('thr_'+c).get().then(d=>{THRS[c]=d.exists?d.data():{}})));thrAt=Date.now();need=true;try{thrClaimTry()}catch(e){}}catch(e){}finally{thrBusy=false}}
function thrObjs(L){if(!TL())return;thrSync();const s=cam.s;for(const c of THRC){const [tx,ty]=ZONE[c];L.push({y:ty,f(){const [X,Y,k]=PJ(tx,ty);if(!(k>0))return;
  const im=img('thr.webp?v=1'),w=THW*2.15*s*k,h=w*.948,top=Y-h*.72,tn=performance.now();
  groundBase(X,Y+h*.08,w*1.8,2);if(ready(im))ctx.drawImage(im,X-w/2,top,w,h);
  /* لمعة كرات الكريستال الزرقا */
  ctx.save();ctx.globalCompositeOperation='lighter';
  THRC_XY.forEach(([cx,cy],i)=>{const a=.28+.22*Math.sin(tn/700+i*1.7),r=w*.045,gx=X-w/2+cx*w,gy=top+cy*h,g=ctx.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,`rgba(120,200,255,${a})`);g.addColorStop(1,'rgba(60,140,255,0)');ctx.fillStyle=g;ctx.fillRect(gx-r,gy-r,2*r,2*r)});
  /* عمود النور الذهبي فوق التاج (فيديو كلينق) */
  ctx.restore();
  const q=thrSt(c),my=palMy().aid,H=q.open?q.h:q.own,col=H?(my&&H.aid===my?'#5cc8ff':'#ff6b6b'):'#ffd54a';
  if(s*k>=1.1||TL())labels.push(()=>{const kk=Math.min(1,Math.max(.65,s*k/22));palTag(X,top-4-44*kk,kk,q,H,col,'عرش الملك');crownFx(X,top-4-44*kk-14*kk,kk)});
  if(q.open)need=true;
  hits.push({o:{k:'thr',c,x:tx,y:ty},x:X,y:Y-h*.25,r:w*.42})}})}}
function thrPop(c,x,y){thrSync(true);const el=$('mpop'),q=thrSt(c),me=palMy(),H=q.h,mine=H&&me.aid&&H.aid===me.aid,myc=civ&&civ.id;el.style.width='min(300px,calc(92*var(--vw)))';el.oninput=null;
 const row=(a,b)=>`<div class="mpr"><span>${a}</span><b>${b}</b></div>`,[tx,ty]=ZONE[c];
 const D=q.P&&q.P.wk===q.ws?q.P:q.P&&q.P.last&&!q.open?q.P.last:null,L=palRank(D),uid=window.CloudSave&&CloudSave.uid&&CloudSave.uid(),n=L.findIndex(r=>r.u===uid)+1;
 el.innerHTML=`<div class="mpt"><div><b>عرش الملك</b><small>X:${DX(Math.round(tx))} Y:${Math.round(ty)}</small></div></div>`
  +row('الحالة',q.open?'مفتوح — يقفل بعد '+dhm(q.left):'مقفل — يفتح بعد '+dhm(q.left))
  +(q.open?row('ماسكه الحين',H?esc(`[${H.tg}] ${H.nm}`):'ما أحد')+row('قوة الحامية',fmtN(q.g)):'')
  +row(q.open?'صاحب العرش (آخر مرة)':'صاحب العرش',q.open?(q.P&&q.P.wk===q.ws&&q.P.own?esc(`[${q.P.own.tg}] ${q.P.own.nm}`):'ما أحد'):(q.own?esc(`[${q.own.tg}] ${q.own.nm}`):'ما أحد'))
  +(L.length?`<p class="mrp">ترتيب المساهمة${q.open?'':' (آخر فعالية)'}:</p>`+L.slice(0,5).map((r,i)=>row(`${i+1}. ${esc(r.nm)}`,fmtN(r.d))).join('')+(n>5?row(`ترتيبك #${n}`,fmtN(L[n-1].d)):''):'')
  +`<p class="mrp">يفتح كل ٣ أيام ساعتين (٤–٦ العصر). ما يدخله إلا تحالفات حضارة ${civNm(c)} (حسب حضارة قائد التحالف). التحالف اللي يمسك العرش أطول وقت يصير له لين الفعالية الجاية، وكل اللي شاركوا ياخذون صناديق حسب ترتيبهم بالمساهمة (الهجوم والتعزيز).</p>`
  +(q.open?(myc!==c?'<p class="mrp">هذا العرش لحضارة ثانية</p>':me.aid?(mine?`<button class="bt blue" data-x="att">عزّز الحامية</button>`:`<button class="bt red" data-x="att">هاجم العرش</button>${allyMem().length&&!RL?'<button class="bt gold" data-x="ral">حشد على العرش</button>':''}`):'<p class="mrp">لازم تكون بتحالف عشان تهاجم العرش</p>'):'');
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';
 const tg={k:'bar',pal:1,thr:c,lv:20,x:tx,y:ty,nm:'عرش الملك'};
 el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const a=b.dataset.x;closePop();
  if(!thrSt(c).open){G.toast('العرش مقفل الحين');return}
  if(a==='att')armyPick(tg,'att');else if(a==='ral')rallyTimeWin(tg)}}
function thrRw(n){return n===1?{gem:500,food:300000,wood:300000,stone:150000,gold:80000,sp_g480:3}:n<=3?{gem:300,food:200000,wood:200000,stone:100000,gold:50000,sp_g480:2}:n<=10?{gem:150,food:100000,wood:100000,stone:50000,gold:25000,sp_g60:5}:{gem:60,food:40000,wood:40000,stone:20000,gold:10000,sp_g60:2}}
function thrClaimTry(){if(!window.City||!City.palClaim)return;const now=Date.now(),ws=thrWin(now),uid=window.CloudSave&&CloudSave.uid&&CloudSave.uid();if(!uid)return;
 for(const c of THRC){const P=THRS[c];if(!P||!P.wk)continue;
  const D=P.wk===ws&&now>ws+THR_DUR+120e3?{wk:P.wk,d:P.d,n:P.n}:P.last&&P.last.wk<ws?P.last:null;if(!D)continue;const key='t'+c+D.wk;if(City.palDone(key))continue;
  const L=palRank(D),n=L.findIndex(x=>x.u===uid)+1;if(!n)continue;
  City.palClaim(key,thrRw(n),`خلصت فعالية عرش الملك — ترتيبك بالمساهمة #${n} من ${L.length}`,n<=3?2:n<=10?1:0)}}
const TERR={...PERR,p_off:'العرش مقفل الحين',t_civ:'هذا العرش لحضارة ثانية (حسب حضارة قائد تحالفك)'};
function thrSend(c,ap,n){srv('/aly/thr',{c,ap:Math.round(ap||0),n:n||1}).then(j=>{THRS[c]=j.thr;thrAt=Date.now();need=true;
  G.toast(j.res==='cap'?`احتليتوا عرش الملك! [${j.thr.h.tg}] ${j.thr.h.nm}`:j.res==='reinf'?`عزّزت حامية العرش — قوتها ${fmtN(j.thr.g)}`:`ضربت حامية العرش — باقي ${fmtN(j.thr.g)}`)})
 .catch(e=>G.toast('⛔ '+(TERR[e.message]||e.message)))}
/* ---------- أراضي العالم المفتوح (تصاميمه): غابة صنوبر، هضبة، كهف، بحيرة متحركة — للطول (الليل) بس ----------
   متفرقة على الخريطة بأماكن ثابتة، بعيد عن قلعة الظلام والعروش، والمدن والموارد ما تنحط فوقها */
const LMT={pine:{im:'ld_pine.webp?v=1',w:46,ar:752/900,cy:.7,r:17,up:1},cave:{im:'ld_cave.webp?v=1',w:40,ar:596/860,cy:.66,r:15,up:1},hill:{im:'ld_hill.webp?v=1',w:42,ar:563/860,cy:.56,r:16},lake:{im:'ld_lake.webp?v=1',w:44,ar:229/384,cy:.5,r:16,sh:1,cw:384,ch:229,ms:110},camp:{im:'ld_camp.webp?v=1',w:44,ar:536/860,cy:.6,r:16,up:1},spring:{im:'ld_spring.webp?v=1',w:42,ar:253/384,cy:.53,r:15,sh:1,cw:384,ch:253,ms:190}};
let LML=null;const LMG={},LMC=110,LMW=24,LMR=LMW*.6;/* الأراضي: مربعات متساوية ١١٠، وكل قطعة بنفس العرض */
function lmList(){if(LML)return LML;LML=[];const C=LMC,K=['pine','hill','cave','lake','camp','spring'];
 /* مربعات متساوية: كل قطعة بنص مربعها وكلها بنفس الحجم */
 for(let a=0;a<MS/C;a++)for(let b=0;b<MS/C;b++){const h=hsh(a,b,901);if(h>.4)continue;
  const x=a*C+C/2,y=b*C+C/2,t=K[Math.floor(hsh(a,b,904)*6)];
  if(x<LMW||y<LMW||x>MS-LMW||y>MS-LMW)continue;if(Math.hypot(x-PALX,y-PALY)<DOMER+LMR+30)continue;if(THRC.some(c=>Math.hypot(x-ZONE[c][0],y-ZONE[c][1])<THW*2+LMR+20))continue;
  const o={x,y,t,fl:hsh(a,b,905)<.5};LML.push(o);(LMG[a+','+b]=LMG[a+','+b]||[]).push(o)}
 return LML}
function lmHit(x,y,d){if(GTON===2)return TL()&&(GMON?gmHit(x,y,d):!NTOFF&&gbHit(x,y,d));if(GTON)return gtHit(x,y)||gtHit(x-d,y)||gtHit(x+d,y)||gtHit(x,y-d)||gtHit(x,y+d);if(!TL())return false;lmList();const a0=Math.floor(x/LMC),b0=Math.floor(y/LMC);for(let a=a0-1;a<=a0+1;a++)for(let b=b0-1;b<=b0+1;b++)for(const o of LMG[a+','+b]||[]){const r=LMR+d;if(Math.abs(o.x-x)<r&&o.y-y<r*1.2&&y-o.y<r*.7)return true}return false}
/* البيوت الحقيقية (قلعتك وقلاع اللاعبين) لها الأولوية: الأرض اللي تحتها ما تنرسم */
function lmFree(o){const kk=realAt+'_'+(WD?WD.me.x+'_'+WD.me.y:'');if(o.ok===kk)return o.okv;const r=LMR+6;let v=true;if(WD){if(Math.abs(WD.me.x-o.x)<r&&Math.abs(WD.me.y-o.y)<r*.8)v=false;else for(const c of WD.cities)if(c.real&&Math.abs(c.x-o.x)<r&&Math.abs(c.y-o.y)<r*.8){v=false;break}}o.ok=kk;o.okv=v;return v}
function lmDraw(o){const T=LMT[o.t],[X,Y,k]=PJ(o.x,o.y);if(!(k>0))return;const w=LMW*cam.s*k,h=w*T.ar;if(w<3||X+w<0||X-w>W||Y+h<0||Y-h>H)return;
 const im=img(T.im);if(!ready(im))return;ctx.save();ctx.translate(X,Y);if(o.fl&&!T.sh)ctx.scale(-1,1);
 if(T.sh){const cw=T.cw,ch=T.ch,ft=performance.now()/T.ms,f0=Math.floor(ft)%40;ctx.drawImage(im,(f0%8)*cw,Math.floor(f0/8)*ch,cw,ch,-w/2,-h*T.cy,w,h);need=true}
 else ctx.drawImage(im,-w/2,-h*T.cy,w,h);ctx.restore()}
/* المسطحة (الهضبة والبحيرة) تحت كل شي، والطويلة (الغابة والكهف) مرتبة مع الباقي */
function lmFlat(){if(!TL()||GTON||cam.s<3.6)return;const [xa,xb,ya,yb]=view(60);for(const o of lmList()){if(LMT[o.t].up||o.x<xa||o.x>xb||o.y<ya||o.y>yb)continue;if(lmFree(o))lmDraw(o)}}
function lmObjs(L){if(!TL()||GTON||cam.s<3.6)return;const [xa,xb,ya,yb]=view(60);for(const o of lmList()){if(!LMT[o.t].up||o.x<xa||o.x>xb||o.y<ya||o.y>yb)continue;if(!lmFree(o))continue;L.push({y:o.y+LMR*.15,f(){lmDraw(o)}})}}
/* ---------- القلاع الصغيرة الخمس حول قلعة الظلام (١٤ ديسمبر) ----------
   تفتح مع حرب قلعة الظلام. التحالف اللي يكسر حاميتها يمسكها، وكل قلعة يمسكها تحالفك تزيد قوة هجومكم وتعزيزكم على قلعة الظلام ١٠٪ (السيرفر يحسبها) */
const TWR_G0=2e6,TWR_B=0,TWRS={};let twrAt=0,twrBusy=false;
const TWR_NM=['القلعة الصغيرة ١','القلعة الصغيرة ٢','القلعة الصغيرة ٣','القلعة الصغيرة ٤','القلعة الصغيرة ٥'];
function twrSt(i,now=Date.now()){const P=TWRS[i]||{},ws=palWk(now),open=now-ws<PAL_DUR,cur=P.wk===ws;
 return {open,ws,left:open?ws+PAL_DUR-now:ws+PWK-now,h:open&&cur?P.h||null:null,g:open?(cur?+P.g||TWR_G0:TWR_G0):0}}
const twrG=i=>Math.max(1,twrSt(i).g||TWR_G0);
const twrMine=()=>{const my=palMy().aid;if(!my)return 0;let n=0;for(let i=0;i<5;i++){const q=twrSt(i);if(q.h&&q.h.aid===my)n++}return n};
async function twrSync(force){if(twrBusy||(!force&&Date.now()-twrAt<60e3))return;twrBusy=true;
 try{const db=firebase.firestore();await Promise.all([0,1,2,3,4].map(i=>db.collection('config').doc('twr_'+i).get().then(d=>{TWRS[i]=d.exists?d.data():{}})));twrAt=Date.now();need=true}catch(e){}finally{twrBusy=false}}
function twrObjs(L){if(!TL())return;twrSync();const s=cam.s;TWR.forEach(([tx,ty],i)=>{L.push({y:ty,f(){const [X,Y,k]=PJ(tx,ty);if(!(k>0))return;
  /* تصميمه tw_s */
  const im=img('tw_s.webp?v=1'),w=TWH*2.3*s*k,h=w*575/640;if(ready(im))ctx.drawImage(im,X-w/2,Y-h*.7,w,h);
  const q=twrSt(i),my=palMy().aid,H=q.h,col=H?(my&&H.aid===my?'#5cc8ff':'#ff6b6b'):'#ffd54a';
  if(s*k>=5)labels.push(()=>{const kk=Math.min(.9,Math.max(.6,s*k/22));palTag(X,Y-h*.7-44*kk,kk,q,H,col,TWR_NM[i])});
  if(q.open)need=true;
  hits.push({o:{k:'twr',i,x:tx,y:ty},x:X,y:Y-h*.25,r:w*.42})}})})}
/* فقاعة الحماية الكبيرة: تغطي قلعة الظلام والقلاع الصغيرة، وتختفي وقت الحرب */
/* ١٨ ديسمبر ١٢:٥٠: الدرع ينرسم قسمين — فوق خط قاعدة القلعة ينرسم ورا القلعة، وتحته قدّامها — عشان حلقة الدرع تلف حولها وما تقطعها من النص */
function domeCut(Y,k){const w=PHW*2.15*3.0*cam.s*k,h=w*594/616;return Y+h*.3}
function domeDraw(part){const q=palSt(),[X,Y,k]=PJ(PALX,PALY);if(!(k>0))return;if(q.open||window.__palWar)return;if(FAR>=1){evOff('evt_shield.mp4?v=1');return}
 const D=DOMER*1.536*DSC*cam.s*k,yb=Y+DOMER*DYO*cam.s*k,VW=D*1.2*640/473,VH=VW*.75,cut=domeCut(Y,k);
 ctx.save();ctx.globalAlpha=1-FAR;ctx.beginPath();if(part==='back')ctx.rect(-W,-H,W*3,cut+H);else ctx.rect(-W,cut,W*3,H*3);ctx.clip();
 try{const sv=(X>-VW&&X<W+VW&&yb>-VH*.4&&yb<cv.height/dpr+VH)?evFrame('evt_shield.mp4?v=1','lum'):(evOff('evt_shield.mp4?v=1'),null);if(sv)ctx.drawImage(sv,X-VW/2,yb-VH*.68,VW,VH);else{const si=img('evt_shield.webp?v=1');if(ready(si))ctx.drawImage(si,X-VW/2,yb-VH*.68,VW,VH)}}finally{ctx.restore()}}
function domeObj(L){if(!TL())return;L.push({y:PALY+DOMER*.5,f(){domeDraw('front')}})}
function twrPop(i,x,y){twrSync(true);const el=$('mpop'),q=twrSt(i),me=palMy(),H=q.h,mine=H&&me.aid&&H.aid===me.aid,[tx,ty]=TWR[i],n=twrMine();el.style.width='min(300px,calc(92*var(--vw)))';el.oninput=null;
 const row=(a,b)=>`<div class="mpr"><span>${a}</span><b>${b}</b></div>`;
 el.innerHTML=`<div class="mpt"><div><b>${TWR_NM[i]}</b><small>X:${DX(Math.round(tx))} Y:${Math.round(ty)}</small></div></div>`
  +row('الحالة',q.open?'مفتوحة — تقفل بعد '+dhm(q.left):'مقفلة — تفتح مع حرب قلعة الظلام بعد '+dhm(q.left))
  +(q.open?row('ماسكها الحين',H?esc(`[${H.tg}] ${H.nm}`):'ما أحد')+row('قوة الحامية',fmtN(q.g)):'')
  +(q.open&&me.aid?row('قلاع تحالفك',`${n} من ٥ · +${n*10}٪`):'')
  +`<p class="mrp">الميزة: كل قلعة صغيرة يمسكها تحالفك تزيد قوة هجومكم وتعزيزكم على قلعة الظلام ١٠٪ (الخمس = +٥٠٪). تفتح مع حرب قلعة الظلام وتقفل معها.</p>`
  +(q.open?(me.aid?(mine?`<button class="bt blue" data-x="att">عزّز الحامية</button>`:`<button class="bt red" data-x="att">هاجم القلعة</button>${allyMem().length&&!RL?'<button class="bt gold" data-x="ral">حشد على القلعة</button>':''}`):'<p class="mrp">لازم تكون بتحالف عشان تهاجم</p>'):'');
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';
 const tg={k:'bar',pal:1,twr:i,lv:20,x:tx,y:ty,nm:TWR_NM[i]};
 el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const a=b.dataset.x;closePop();
  if(!twrSt(i).open){G.toast('القلعة مقفلة الحين');return}
  if(a==='att')armyPick(tg,'att');else if(a==='ral')rallyTimeWin(tg)}}
function twrSend(i,ap,n){srv('/aly/twr',{i,ap:Math.round(ap||0),n:n||1}).then(j=>{TWRS[i]=j.twr;twrAt=Date.now();need=true;
  G.toast(j.res==='cap'?`احتليتوا ${TWR_NM[i]}! [${j.twr.h.tg}] ${j.twr.h.nm}`:j.res==='reinf'?`عزّزت حامية القلعة — قوتها ${fmtN(j.twr.g)}`:`ضربت حامية القلعة — باقي ${fmtN(j.twr.g)}`)})
 .catch(e=>G.toast('⛔ '+(PERR[e.message]||e.message)))}
function trapPop(o,x,y){const f=o.ref,i=o.i,el=$('mpop'),q=City.trapSt(f),boss=City.aBoss&&City.aBoss(),lead=City.aLead&&City.aLead(),L=f.ev?City.bearRank(f.ev):[];el.style.width='min(290px,calc(92*var(--vw)))';el.oninput=null;
 el.innerHTML=`<div class="mpt"><div><b>👹 فخ الصيد ${i+1}</b><small>X:${DX(Math.round(f.x))} Y:${Math.round(f.y)}</small></div></div><div class="mpr"><span>الحالة</span><b>${q.tx}</b></div>`
  +(L.length?`<p class="mrp">ترتيب الضرر${q.k==='on'?'':' (آخر صيد)'}:</p>`+L.slice(0,5).map((r,n)=>`<div class="mpr"><span>${n+1}. ${r.nm.replace(/[<>&]/g,'')}</span><b>${r.d.toLocaleString('en')}</b></div>`).join(''):'')
  +(q.k==='on'?`<button class="bt red" data-x="batt">⚔️ هاجم الغول</button>${allyMem().length&&!RL?'<button class="bt gold" data-x="bral">🚩 حشد على الغول</button>':''}`:q.k==='ok'?(boss?'<button class="bt gold" data-x="bgo">👹 ابدأ صيد الغول (٣٠ دقيقة)</button>':'<p class="mrp">القائد أو النائب يبدأ الصيد</p>'):'')
  +(lead?'<button class="bt red" data-x="del">🧨 اهدم الفخ</button>':'');
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';
 const tg={k:'bar',bear:1,i,lv:10,x:f.x,y:f.y,nm:'الغول'};
 el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const a=b.dataset.x;
  if(a==='batt'){closePop();armyPick(tg,'att');return}
  if(a==='bral'){closePop();rallyTimeWin(tg);return}
  if(a==='bgo'){closePop();Promise.resolve(City.bearStart(i)).then(m=>{G.toast(m);need=true});return}
  if(a==='del'){if(!confirm('متأكد تهدم الفخ؟'))return;closePop();Promise.resolve(City.terrDel('atrap',f)).then(m=>{G.toast(m);need=true})}}}
function landPop(wx,wy,sx,sy){const x=Math.round(wx),y=Math.round(wy),ally=!!(City.terr&&City.hasAlly&&City.hasAlly()),t=ally?terr():null;
 const gx=Math.floor(x/10)*10+5,gy=Math.floor(y/10)*10+5,near=Math.hypot(gx-WD.me.x,gy-WD.me.y)<6||WD.cities.some(c=>Math.hypot(gx-c.x,gy-c.y)<6)||WD.bars.some(c=>!c.dead&&Math.hypot(gx-c.x,gy-c.y)<3)||WD.res.some(c=>Math.hypot(gx-c.x,gy-c.y)<3);
 let h=`<div class="mpt"><div><b>📍 أرض فاضية</b><small>X:${DX(x)} Y:${y}${ally&&inTerr(x,y)?' · داخل أرض التحالف':''}</small></div></div>`;
 if(ally){const big=!t||!t.fort,tooClose=Math.hypot(x-WD.me.x,y-WD.me.y)<(big?15:7)||WD.cities.some(c=>Math.hypot(x-c.x,y-c.y)<(big?11:5))||WD.bars.some(c=>!c.dead&&Math.hypot(x-c.x,y-c.y)<3);
  if(City.aBoss&&!City.aBoss())h+=`<p class="mrp">بناء مباني التحالف للقائد R5 والنواب R4 بس</p>`;
  else if(!t||!t.fort)h+=tooClose?`<p class="mrp">قريب مرة من مدينة، اختار مكان أبعد شوي لحصن التحالف</p>`:`<p class="mrp">ابنِ حصن التحالف هنا، والأرض حوله تصير لتحالفكم</p><button class="bt gold" data-x="bf">🏰 ابنِ حصن التحالف</button>`;
  else if(t.fort.st!=='done')h+=`<p class="mrp">الحصن ينبني، الرايات تنفتح لما يكتمل</p>`;
  else{const c=City.flagInfo();h+=`<div class="mpr"><span>الرايات</span><b>${c.n}/${c.cap}</b></div><div class="mpr"><span>موارد التحالف</span><b>${c.ar.toLocaleString('en')} / ${c.cost.toLocaleString('en')}</b></div>`+(tooClose?`<p class="mrp">قريب مرة من مدينة أو برابرة، اختار مكان ثاني</p>`:c.near(x,y)?`<button class="bt blue" data-x="bg">🚩 ابنِ راية هنا</button>`:`<p class="mrp">الراية لازم تكون لاصقة بأرض التحالف</p>`)+(!t.farm&&!tooClose&&City.farmOk&&City.farmOk(x,y)?`<p class="mrp">نقطة جمع التحالف (وحدة بس):</p><div class="mrt">${Object.entries(City.NODES).map(([k,v])=>`<button class="bt gold" data-x="bm" data-t="${k}">${v[2]} ${v[0]}</button>`).join('')}</div>`:'')+((t.traps||[]).length<2&&!tooClose&&City.farmOk&&City.farmOk(x,y,1)?`<button class="bt blue" data-x="bt">👹 ابنِ فخ الصيد هنا</button>`:'')}}
 const n=INV.tpA|0;
 h+=`<button class="bt blue" data-x="tpa">📍 نقل متقدم ${n>0?`(عندك ${n})`:`(${TP_PRICE.adv.toLocaleString('en')} 💎)`}</button>`;
 const el=$('mpop');el.style.width='min(280px,calc(90*var(--vw)))';el.oninput=null;el.innerHTML=h;el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,sx-w/2))+'px';el.style.top=Math.max(60,sy-hh-10)+'px';
 el.onclick=async e=>{const b=e.target.closest('[data-x]');if(!b)return;const a=b.dataset.x;
  if(a==='tpa'){closePop();tpSet(gx,gy);return}
  closePop();Promise.resolve(City.terrBuild(a==='bf'?'fort':a==='bm'?'farm':a==='bt'?'trap':'flag',x,y,b.dataset.t)).then(m=>{G.toast(m);need=true})}}
/* ===== الحشد (حرب التحالف): تجمّع وقت، الأعضاء ينضمون، بعدها الكل يمشي مع بعض ===== */
let RL=null,RLW=5;
const allyMem=()=>window.City&&City.allyMem?City.allyMem():[];
const ralBtn=()=>allyMem().length&&!RL?'<button class="bt gold" data-x="ral">🚩 حشد</button>':'';
const mmss=ms=>{ms=Math.max(0,ms);const t=Math.ceil(ms/1000),mm=Math.floor(t/60),ss=t%60;return `${mm}:${String(ss).padStart(2,'0')}`};
function rallyTimeWin(o){if(RL)return G.toast('عندك حشد شغّال، انتظره يطلع');const el=$('mpop');el.style.width='min(300px,calc(92*var(--vw)))';el.oninput=null;
 el.innerHTML=`<div class="mpt"><div><b>🚩 حشد على ${o.k==='city'?'مدينة '+o.nm:o.m?DMN[o.m]+' مستوى '+o.lv:'حصن برابرة'}</b><small>أعضاء التحالف ينضمون لك خلال وقت التجمّع، وبعدها تمشون مع بعض</small></div></div><p class="mrp">اختار وقت التجمّع:</p><div class="mrt">${[5,10,30,60].map(v=>`<button class="bt ${v===RLW?'gold':'blue'}" data-w="${v}">${v} دقيقة</button>`).join('')}</div>`;
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=(W-w)/2+'px';el.style.top=Math.max(60,(H-hh)/2)+'px';
 el.onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;RLW=+b.dataset.w;closePop();troopWin(o,'ral')}}
function rallySave(){if(!City.rallySet)return;City.rallySet(RL?{k:RL.o.k,x:RL.o.x,y:RL.o.y,nm:RL.o.nm||'',lv:RL.o.lv,parts:RL.parts,t0:RL.t0,until:RL.until,joined:RL.joined,nx:RL.nx}:null)}
function startRally(o,parts){if(!parts.length)return;parts.forEach(([h,T])=>City.sendOut&&City.sendOut(T));const now=Date.now();
 RL={o,parts,t0:now,until:now+RLW*60e3,joined:[],nx:now+2500};rallySave();if(City.chatSys)City.chatSys(`${City.name?City.name():''} بدأ حشد على ${o.k==='city'?'مدينة '+o.nm:o.m?DMN[o.m]+' مستوى '+o.lv:'حصن برابرة مستوى '+o.lv} 🚩 (${RLW} دقيقة)`);rallyTick();G.toast(`🚩 بدأ الحشد — يطلع بعد ${RLW} دقيقة`)}
function rallyRestore(){if(RL||!City.rallyGet||!WD)return;const d=City.rallyGet();if(!d)return;
 const o=(d.k==='city'?WD.cities:WD.bars).find(z=>Math.round(z.x)===Math.round(d.x)&&Math.round(z.y)===Math.round(d.y));
 if(!o||o.dead&&o.dead>Date.now()){d.parts.forEach(([h,T])=>City.cancelOut&&City.cancelOut(T));City.rallySet(null);G.toast('الحشد انلغى: الهدف اختفى، رجعت جيوشك');return}
 RL={o,parts:d.parts,t0:d.t0,until:d.until,joined:d.joined||[],nx:d.nx||Date.now()}}
function rallyTick(){const b=$('mral');if(!RL){if(b)b.classList.remove('on');return}const now=Date.now(),M=allyMem();
 while(now>=RL.nx&&RL.joined.length<M.length&&RL.nx<RL.until){const left=M.filter(m=>!RL.joined.some(j=>j.nm===m.nm));if(!left.length)break;const m=left[Math.floor(Math.random()*left.length)];
  RL.joined.push({nm:m.nm,pw:Math.round(m.pw*(.4+Math.random()*.4))});RL.nx+=(RL.until-RL.t0)/(M.length+2)*(.5+Math.random());rallySave()}
 if(b){const jp=RL.joined.reduce((a,j)=>a+j.pw,0);b.classList.add('on');b.innerHTML=`🚩 حشد · ⏳ ${mmss(RL.until-now)} · 👥 ${RL.joined.length} · ⚔️ ${jp.toLocaleString('en')}`}
 if(now>=RL.until&&WD&&on){const o=RL.o,grp={n:0,list:[],extra:RL.joined.reduce((a,j)=>a+j.pw,0),ral:1};RL.parts.forEach(([h,T])=>send(o,T,h,grp,1,1));
  G.toast(`🚩 انطلق الحشد مع ${RL.joined.length} عضو`);RL=null;rallySave();if(b)b.classList.remove('on')}}
setInterval(()=>{try{rallyTick()}catch(e){}},1000);
function rallyInfo(){if(!RL)return;const el=$('mpop'),now=Date.now(),jp=RL.joined.reduce((a,j)=>a+j.pw,0);el.style.width='min(320px,calc(92*var(--vw)))';el.oninput=null;
 el.innerHTML=`<div class="mpt"><div><b>🚩 حشد على ${RL.o.k==='city'?'مدينة '+RL.o.nm:RL.o.m?DMN[RL.o.m]+' مستوى '+RL.o.lv:'حصن برابرة مستوى '+RL.o.lv}</b><small>يطلع بعد ${mmss(RL.until-now)} · قوة الأعضاء ${jp.toLocaleString('en')}</small></div></div>
 <div class="mlist">${RL.joined.length?RL.joined.map(j=>`<div class="mpr"><span>${j.nm}</span><b>${j.pw.toLocaleString('en')}</b></div>`).join(''):'<p class="mrp">لسا ما انضم أحد…</p>'}</div><button class="bt" data-x="rc">إلغاء الحشد</button>`;
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=(W-w)/2+'px';el.style.top=Math.max(60,(H-hh)/2)+'px';
 el.onclick=e=>{if(!e.target.closest('[data-x="rc"]'))return;RL.parts.forEach(([h,T])=>City.cancelOut&&City.cancelOut(T));RL=null;rallySave();closePop();rallyTick();G.toast('انلغى الحشد ورجعت جيوشك')}}
/* سرعة الجيش بالخريطة (وحدة/ثانية) — هادية عشان الخطوة تطابق المسافة */
const VMAR=1.1,MAXS=120,VM=()=>VMAR*(1+(window.City&&City.tv?City.tv('march'):0));
function marchPos(){const M=MARCH,now=performance.now(),p=Math.min(1,(now-M.t0)/M.dur);
 if(M.ph==='go'&&p>=1){if(M.kind==='gat'){M.ph='gather';M.t0=now;M.dur=gTime(M.tg,M.T)*1000}else{M.ph='fight';M.t0=now;M.dur=FDUR;MARCH=M;resolveFight();btStart(M)}}
 else if(M.ph==='gather'&&p>=1){finishGather();return marchPos()}
 else if(M.ph==='fight'&&p>=1){finishFight();return marchPos()}
 else if(M.ph==='back'&&p>=1){const r=M.res;MARCHES.splice(MARCHES.indexOf(M),1);MARCH=null;const dead=City.returnHome?City.returnHome(r):{};const nw=Object.values(r.wounded).reduce((a,b)=>a+b,0);
  G.toast(r.kind==='gat'?`رجع جيشك بـ ${RIC[r.t]} ${Object.values(r.loot)[0].toLocaleString('en')} ${RNM[r.t]} · التقرير في ✉️`:(r.win?`رجع ${HSK[M.h]?HSK[M.h].nm:'جيشك'} منتصر 🎉`:`رجع ${HSK[M.h]?HSK[M.h].nm:'جيشك'} مهزوم`)+' · التقرير في ✉️');mailBadge();return null}
 const q=Math.min(1,(performance.now()-M.t0)/M.dur);
 const dd=Math.hypot(M.b[0]-M.a[0],M.b[1]-M.a[1])*q;
 if(M.ph==='go'&&M.pg){const r=pAt(M.pg,M.pg.L*q);return {trav:M.pg.L*q,x:r.x,y:r.y,dx:r.dx,dy:r.dy,walk:1,k:r.k}}
 if(M.ph==='back'&&M.pb){const r=pAt(M.pb,M.pb.L*q);return {trav:M.pb.L*q,x:r.x,y:r.y,dx:r.dx,dy:r.dy,walk:1,k:r.k}}
 if(M.ph==='go'){const A=M.a1||M.a,d1=Math.hypot(M.b[0]-A[0],M.b[1]-A[1])*q;return {trav:d1,x:A[0]+(M.b[0]-A[0])*q,y:A[1]+(M.b[1]-A[1])*q,dx:M.b[0]-A[0],dy:M.b[1]-A[1],walk:1}}
 if(M.ph==='back'){const A=M.a2||M.a,d2=Math.hypot(A[0]-M.b[0],A[1]-M.b[1])*q;return {trav:d2,x:M.b[0]+(A[0]-M.b[0])*q,y:M.b[1]+(A[1]-M.b[1])*q,dx:A[0]-M.b[0],dy:A[1]-M.b[1],walk:1}}
 if(M.ph==='stay')return {x:M.b[0],y:M.b[1],dx:M.tg.x-M.b[0],dy:M.tg.y-M.b[1],walk:0};if(M.ph==='gather')return {x:M.b[0],y:M.b[1],dx:1,dy:-.3,walk:0,gather:q};
 return {x:M.b[0],y:M.b[1],dx:M.tg.x-M.b[0],dy:M.tg.y-M.b[1],walk:1,fight:1}}
function resolveFight(){const M=MARCH,o=M.tg,isC=o.k==='city',GR=M.grp,bp=o.bear?1e15:o.thr?thrG(o.thr):o.twr!=null?twrG(o.twr):o.pal?Math.max(1,(PALS&&PALS.wk===palWk(Date.now())?+PALS.g:0)||PAL_G0):GR&&GR.bp?GR.bp:isC?o.pw:barPow(o),myAp=heroPow(M.T,M.h,o,M.h2)*10*skA(M.h);
 if(GR&&!GR.done){GR.done=1;GR.bp=bp;GR.ap=GR.list.reduce((a,X)=>a+heroPow(X.T,X.h,o,X.h2)*10*skA(X.h),0)*((GR.list.length>1||GR.ral)&&City.tv?1+City.tv('rally'):1)+(GR.extra||0)+(City.allyAtk?City.allyAtk():0);GR.win=GR.ap>=bp}
 const ap=GR?GR.ap:myAp+(City.allyAtk?City.allyAtk():0),win=GR?GR.win:ap>=bp,shr=GR?myAp/(ap||1):1,HH=HSK[M.h]||{},q=Math.min(1,bp/(ap||1)),
  /* الخساير بسيطة: الفوز جرحى ١–٣٪ وقتلى ٠.١–١٪ حسب قوة العدو، الخسارة جرحى ٥٪ وقتلى ١٪ */
  fr=(win?.01+.02*q:.05)*(HH.wd||1)*skL(M.h),fd=(win?.001+.009*q:.01)*(HH.wd||1)*skL(M.h),wounded={},died={};
 for(const u in M.T){died[u]=Math.round(M.T[u]*fd);wounded[u]=Math.round(M.T[u]*fr)}
 M.res={win,lv:o.lv,x:Math.round(o.x),y:Math.round(o.y),bp,ap,sent:{...M.T},wounded,died,kills:isC?Math.round((win?1:ap/bp)*o.pw/12):(win?6:Math.round(6*ap/bp)),loot:isC?(win?{food:o.lv*6000,wood:o.lv*5000,stone:o.lv*2500,gold:o.lv*1200}:{}):o.m?{food:win?o.lv*9000*o.m:0,wood:win?o.lv*7000*o.m:0,stone:win?o.lv*3000*o.m:0,gold:win?o.lv*1500*o.m:0}:(o.f?{food:win?o.lv*4500:0,wood:win?o.lv*3600:0,stone:win?o.lv*1500:0,gold:win?o.lv*600:0}:{food:win?o.lv*1500:0,wood:win?o.lv*1200:0})};for(const r in M.res.loot)M.res.loot[r]=Math.round(M.res.loot[r]*shr*(HH.lt||1));if(o.m&&win){M.res.dm=o.m;if(o.lv>dmMax()){P.dmx=o.lv;saveMap();M.res.first=1;for(const r in M.res.loot)M.res.loot[r]*=2}}M.res.h=M.h;if(GR)M.res.ap=myAp;if(GR&&GR.ral){M.res.ral=1;M.res.bp=bp}if(isC){M.res.kind='city';M.res.nm=o.nm}
 if(o.pal){const r=M.res;r.pal=1;r.loot={};r.kills=0;r.pap=Math.round(ap);r.pn=GR?GR.list.length:1}
 if(o.bear){const r=M.res;r.win=true;r.bear=1;r.loot={};r.kills=0;r.dmg=Math.round(GR?myAp:ap);for(const u in r.died)r.died[u]=0;for(const u in r.wounded)r.wounded[u]=Math.round(M.T[u]*.01)}}
const FDUR=9000;
function finishFight(){const M=MARCH,o=M.tg,GR=M.grp,isC=o.k==='city',win=M.res.win;
 if(o.pal){if(!GR||!GR.ps){if(GR)GR.ps=1;if(o.thr)thrSend(o.thr,M.res.pap,M.res.pn);else if(o.twr!=null)twrSend(o.twr,M.res.pap,M.res.pn);else palSend(M.res.pap,M.res.pn)}if(!GR||!GR.bn){if(GR)GR.bn=1;endBanner(M)}o._bt=null;backStart(M);return}
 if(o.bear){if(!M.res.sentB){M.res.sentB=1;City.bearHit(o.i,M.res.dmg)}if(!GR||!GR.bn){if(GR)GR.bn=1;endBanner(M)}o._bt=null;backStart(M);return}
 if(!GR||!GR.applied){if(GR)GR.applied=1;if(isC){if(win){o.pw=Math.round(o.pw*.85);o.burn=Date.now()+30*60*1000}}else if(win){o.dead=Date.now()+(o.m?30:10)*60*1000;if(o.k==='bar'&&!o.f&&!o.m){try{const g=[];if(Math.random()<.4){City.gemAdd&&City.gemAdd(10);g.push('💎 10 جواهر')}if(Math.random()<.4){City.itAdd&&City.itAdd('sp_g5',1);g.push('تسريع ٥ دقايق')}if(Math.random()<.3){City.itAdd&&City.itAdd('book',1);g.push('كتاب خبرة')}if(g.length)setTimeout(()=>G.toast('🎁 '+g.join('، ')),1500)}catch(e){}}if(o.k==='bar'&&!o.f&&!o.m&&o.lv>barMx()){P.bmx=o.lv;saveMap();try{fkLoot(o.lv).forEach(([id,n])=>City.itAdd&&City.itAdd(id,n));G.toast(`🎉 مكافآت القتل الأول (مستوى ${o.lv}): مفتاح ذهبي، كتاب خبرة، تسريع ١٥ دقيقة`)}catch(e){}}if(o.f)try{City.aGift&&City.aGift(0,'هزم حصن برابرة')}catch(e){}}}
 if(!GR||!GR.bn){if(GR)GR.bn=1;endBanner(M)}o._bt=null;
 if(M.stay&&!GR&&o.k==='bar'){M.ph='stay';M.t0=performance.now();M.dur=1;need=true;return}backStart(M)}


/* ===== المعركة مثل رايز: الحامية، أرقام الضرر، الغضب والمهارات، الدخان، الاهتزاز ===== */
const SKT={khawla:'khawla',lagertha:'lagertha',khutulun:'khutulun',isabella:'isabella',fr:'fr',ar:'ar',es:'es',mn:'mn',vk:'vk',roland:'roland',subutai:'subutai',joan:'joan',diego:'diego',batu:'batu',othman:'othman',ramon:'ramon',bjorn:'bjorn'};
/* مهارة خاصة لكل قائد من تصاميمه (ks_*.webp): [الاسم، المكان، العرض، نقطة الارتكاز، عدد الصور، عرض الصورة] — tg على الهدف، me على جيشك، fly رمح يطير، run فرسان يركضون */
const SKD={fr:['سيف الإمبراطور','tg',1.25,.9,8,193],ar:['عاصفة الصحراء','tg',1.3,.93,8,193],es:['درع قشتالة','me',1.15,.88,6,212],mn:['مطر السهام','tg',1.55,.86,7,212],vk:['غضب الشمال','tg',1.45,.86,8,200],
 joan:['نور الأمل','me',1.25,.93,4,212],roland:['البوق الأخير','me',1.5,.62,5,240],othman:['راية الفتح','me',1.05,.92,7,193],diego:['طعنة الرمح','fly',1.1,.5,6,206],ramon:['المطرقة الحديدية','tg',1.55,.8,6,222],
 batu:['هجوم الفرسان','run',1.05,.9,4,150],khawla:['غارة الملثّمة','tg',1.3,.9,6,136],lagertha:['صاعقة الشمال','tg',1.2,.92,6,150],khutulun:['ريح السهوب','tg',1.6,.9,6,243],isabella:['مرسوم الملكة','me',1.0,.9,6,128],subutai:['ضربة الثعلب','tg',1.5,.62,6,245],bjorn:['صرخة الدب','tg',1.35,.8,7,206]};
const HEALS=new Set(['es','joan']);
/* أيقونات المهارات ٢–٥ (ui4_sk{2..5}_*.webp) — التأثيرات تنتظر موافقته */
const SK2=new Set(['fr','ar','es','mn','vk','joan','roland','diego','ramon','batu','subutai','othman','bjorn','khawla','lagertha','khutulun','isabella']);
/* تأثير المهارة الحقيقي على المعركة: [مضاعف الهجوم، مضاعف الخساير] */
const SKB={khawla:[1.07,1],lagertha:[1.06,.9],khutulun:[1.06,1],isabella:[1.05,.9],fr:[1.08,1],ar:[1.05,.95],es:[1,.8],mn:[1.06,1],vk:[1.05,.95],joan:[1,.75],roland:[1.08,1],othman:[1.03,.85],diego:[1.06,1],ramon:[1.06,1],batu:[1.06,1],subutai:[1.07,1],bjorn:[1.05,1]};
const skA=h=>(SKB[h]||[1,1])[0],skL=h=>(SKB[h]||[1,1])[1],rgT=h=>h==='bjorn'?2025:2700;
const SKN=new Proxy({cres:'نصل الهلال',heal:'نفَس الحياة',bolt:'غضب السماء',ring:'ضربة الزلزال'},{get:(o,k)=>SKD[k]?SKD[k][0]:o[k]}),RGT=2700;
const tsum=o=>Object.values(o||{}).reduce((a,b)=>a+(b||0),0),fN=n=>Math.round(n).toLocaleString('en');
const enFace=o=>o.k==='city'?'lf_'+(o.civ||'fr')+'.webp':'lf_barb.webp';
function btStart(M){const o=M.tg,r=M.res,now=performance.now(),GR=M.grp;
 if(!o._bt||o._bt.end<now){const E0=o.k==='city'?Math.max(800,Math.round(o.pw/9)):Math.max(1500,Math.round(r.bp*2.6)),E1=r.win?0:Math.round(E0*(1-Math.min(.8,(r.ap/(r.bp||1))*.7)));
  o._bt={E0,E1,E:E0,nums:[],smk:[],shk:0,shA:0,t0:now,end:now+FDUR+300}}
 const B=o._bt,A0=tsum(M.T),A1=Math.max(0,A0-tsum(r.wounded)-tsum(r.died)),sk=M.h?SKT[M.h]||null:null,RG=rgT(M.h),share=GR&&GR.ap?Math.min(1,r.ap/GR.ap):1;
 r.e0=B.E0;r.e1=B.E1;r.ef=enFace(o);r.en=o.k==='city'?o.nm:'برابرة مستوى '+o.lv;r.dur=FDUR/1000;r.mf=M.h||(civ&&civ.id)||'fr';
 const ev=[];for(let t=380;t<FDUR-350;t+=430+Math.random()*200)ev.push({t,w:.6+Math.random()*.8,m:1});
 if(sk)for(let t=RG;t<FDUR-300;t+=RG){ev.push({t,w:3.4,sk:1});if(sk==='subutai'&&t+320<FDUR-300)ev.push({t:t+320,w:2.2})}
 ev.sort((a,b)=>a.t-b.t);const W=ev.reduce((a,e)=>a+e.w,0),ms=ev.filter(e=>e.m),heal=(sk==='heal'||HEALS.has(sk))&&A0>A1?Math.round((A0-A1)*.4):0,WM=ms.reduce((a,e)=>a+e.w,0);
 ev.forEach(e=>{e.de=Math.max(1,Math.round((B.E0-B.E1)*share*e.w/W));if(e.m)e.dm=Math.round((A0-A1+heal)*e.w/WM);if(e.sk&&(sk==='heal'||HEALS.has(sk)))e.hl=Math.round(heal/Math.max(1,ev.filter(x=>x.sk).length))});
 M.bt={A0,A1,A:A0,sk,rg:RG,ev,nums:[],fx:[]}}
function btTick(M){const B=M.tg._bt,b=M.bt;if(!B||!b)return;const now=performance.now(),el=now-M.t0;
 for(const e of b.ev){if(e.done||e.t>el)continue;e.done=1;
  B.E=Math.max(B.E1,B.E-e.de);B.nums.push({v:'-'+fN(e.de),c:e.sk?'#ffd23a':'#ff3b30',big:!!e.sk,t:now,dx:(Math.random()-.5)*70,dy:Math.random()*16});
  B.shk=now;B.shA=e.sk?8:3.5;for(let i=0;i<(e.sk?5:2);i++)B.smk.push({t:now,x:(Math.random()-.5)*2.6,y:(Math.random()-.5)*1.6,r:.7+Math.random()*.8,d:1400+Math.random()*700});
  if(e.dm){b.A=Math.max(b.A1,b.A-e.dm);if(Math.random()<.55)b.nums.push({v:'-'+fN(e.dm),c:'#ff5a4a',t:now,dx:(Math.random()-.5)*50,dy:0,sm:1})}
  if(e.sk){b.fx.push({k:b.sk,t:now});if(e.hl){b.A=Math.min(b.A0,b.A+e.hl);b.nums.push({v:'+'+fN(e.hl),c:'#5dff6a',big:1,t:now+350,dx:0,dy:0})}}}
 if(el>=FDUR-80){B.E=B.E1;b.A=b.A1}
 B.nums=B.nums.filter(n=>now-n.t<1300);b.nums=b.nums.filter(n=>now-n.t<1300);B.smk=B.smk.filter(p=>now-p.t<p.d);b.fx=b.fx.filter(f=>now-f.t<1600)}
function shk(o){const B=o._bt;if(!B)return 0;const d=performance.now()-B.shk;return d<380?Math.sin(d/18)*B.shA*(1-d/380):0}
/* إطار سداسي فيه وجه القائد */

/* قائد الحامية مثل رايز: سداسي فضي على القلعة نفسها، شريط غضب أبيض يمينه، ٣ نقاط ذهبية يساره، وعدد الحامية تحته ينقص */
function defHex(X,Y,r,o,B){const now=performance.now(),RQ=RGT*1.25,q=((now-B.t0)%RQ)/RQ,full=now-B.t0>RQ*.95&&q<.12;
 hexF(X,Y,r,enFace(o),'#e9edf2',full);rageBar(X+r+9,Y,r*1.7,full?1:q,full);
 ctx.save();for(let i=0;i<3;i++){ctx.fillStyle='#3a2408';ctx.beginPath();ctx.arc(X-r-8,Y-r*.55+i*r*.55,3.6,0,7);ctx.fill();ctx.fillStyle='#ffcf3a';ctx.beginPath();ctx.arc(X-r-8,Y-r*.55+i*r*.55,2.6,0,7);ctx.fill()}ctx.restore();
 ctx.save();ctx.direction='ltr';ctx.font='800 13px Cairo,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(20,20,28,.85)';const t=fN(B.E);ctx.strokeText(t,X,Y+r+11);ctx.fillStyle='#e4e8ee';ctx.fillText(t,X,Y+r+11);ctx.restore()}
/* مؤثرات من تصاميمه: كل ملف صف صور حركة متساوية (fx_*.webp) */
const FXK=1.5;/* حجم مؤثرات المعركة */
const FXS={fire:[3,217,170],smoke:[7,216,190],dust:[6,196,160],cres:[8,128,122],bolt:[6,246,230],heal:[5,203,190],quake:[3,228,150]};
function fxD(n,fi,x,y,w,ay,alpha,rot){const S=FXS[n],im=img('fx_'+n+'.webp');if(!ready(im))return;const f=Math.max(0,Math.min(S[0]-1,fi|0)),h=w*S[2]/S[1];ctx.save();if(alpha!=null)ctx.globalAlpha*=Math.max(0,Math.min(1,alpha));
 if(rot){ctx.translate(x,y-h*(ay-.5));ctx.rotate(rot);ctx.drawImage(im,f*S[1],0,S[1],S[2],-w/2,-h/2,w,h)}else ctx.drawImage(im,f*S[1],0,S[1],S[2],x-w/2,y-h*ay,w,h);ctx.restore()}
/* حريق القلعة: نار ترتجف ودخان أسود طالع — يكبر مع نقص الحامية، ويبقى بعد ما تنهزم المدينة */
const BURN_P=[[-.28,.38],[.22,.30],[.02,.12],[-.12,.55],[.32,.55],[-.36,.66],[.12,.68]];
/* نقاط الحريق: بس على أجزاء القلعة نفسها (مو الفراغ اللي وراها) — تنحسب من شفافية الصورة */
const BURN_C=[[-.05,.42],[.25,.5],[-.3,.55],[.1,.65],[-.15,.72],[.33,.68],[-.38,.75],[.02,.3],[.2,.35],[-.22,.4],[.05,.55],[-.05,.82],[.28,.8],[-.28,.85]],BPC=new Map();
function burnPts(im){if(BPC.has(im))return BPC.get(im);let out=BURN_P;try{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(im,0,0,64,64);const d=g.getImageData(0,0,64,64).data,A=(u,v)=>{const x=Math.max(0,Math.min(63,u*64|0)),y=Math.max(0,Math.min(63,v*64|0));return d[(y*64+x)*4+3]};
 const ok=BURN_C.filter(([px,py])=>A(px+.5,py)>200&&A(px+.5,py-.05)>120&&A(px+.5,py+.06)>200);if(ok.length)out=ok.slice(0,7)}catch(e){}BPC.set(im,out);return out}
function burnFx(X,Y,w,h,amt,im){if(amt<=0)return;const PT=im?burnPts(im):BURN_P,t=performance.now()/1000,n=Math.max(1,Math.round(PT.length*Math.min(1,amt)));FXON=1;ctx.save();
 for(let i=0;i<n;i++){const [px,py]=PT[i],x=X+px*w,y=Y-h*.72+py*h,fw=w*(.2+.03*Math.sin(i*3.1))*1.3;
  /* دخان أسود من تصميمه: عمودين بمراحل مختلفة عشان ما ينقطع */
  for(let j=0;j<2;j++){const q=(t/2.6+j*.5+i*.13)%1,al=(q<.12?q/.12:q>.82?(1-q)/.18:1)*Math.min(1,amt*1.3)*.9;fxD('smoke',q*7,x+Math.sin(i+j)*fw*.15,y-fw*.35,fw*1.5,1,al)}
  /* توهج خفيف */
  const gl=ctx.createRadialGradient(x,y,0,x,y,fw*1.1);gl.addColorStop(0,'rgba(255,150,40,.35)');gl.addColorStop(1,'rgba(255,120,20,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(x,y,fw*1.1,0,7);ctx.fill();
  /* النار من تصميمه */
  const k=1+.06*Math.sin(t*9+i*2),fr=Math.floor(t*9+i*1.7)%3;ctx.save();ctx.translate(x,y);ctx.scale(1,k);fxD('fire',fr,0,0,fw,.98);ctx.restore()}
 ctx.restore()}
function hexF(x,y,r,src,col,glow){ctx.save();const hp=rr=>{ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i-Math.PI/2;ctx.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a))}ctx.closePath()};
 if(glow){ctx.shadowColor='#ffe27a';ctx.shadowBlur=18}hp(r+4);ctx.fillStyle='#3a2408';ctx.fill();ctx.shadowBlur=0;hp(r+2.5);ctx.fillStyle=col;ctx.fill();hp(r);ctx.fillStyle='#14243a';ctx.fill();ctx.clip();
 const im=img(src);if(ready(im))ctx.drawImage(im,x-r,y-r,r*2,r*2);ctx.restore()}
function numTxt(x,y,t,col,sz,a){ctx.save();ctx.direction='ltr';ctx.globalAlpha=a;ctx.font=`900 ${sz}px Cairo,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=sz*.22;ctx.strokeStyle='rgba(30,8,4,.9)';ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y);ctx.restore()}
function flyNums(arr,X,Y){const now=performance.now();for(const n of arr){const q=(now-n.t)/1300;if(q<0)continue;const pop=q<.12?.6+q/.12*.55:q<.22?1.15-(q-.12)*1.5:1,a=q>.6?1-(q-.6)/.4:1;
 numTxt(X+n.dx,Y-n.dy-q*58,n.v,n.c,(n.big?27:n.sm?15:19)*pop,a)}}
function countTag(x,y,n,col){ctx.save();ctx.direction='ltr';ctx.font='900 14px Cairo,sans-serif';const t=fN(n),w=ctx.measureText(t).width+14;ctx.fillStyle='rgba(10,14,22,.78)';ctx.beginPath();ctx.roundRect(x-w/2,y-10,w,20,6);ctx.fill();ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y+1);ctx.restore()}
function rageBar(x,y,h,q,full){ctx.save();ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.roundRect(x-4,y-h/2-2,8,h+4,4);ctx.fill();const g=ctx.createLinearGradient(0,y+h/2,0,y-h/2);g.addColorStop(0,'#cfd8e6');g.addColorStop(1,'#fff');ctx.fillStyle=g;if(full){ctx.shadowColor='#fff3a0';ctx.shadowBlur=12}
 ctx.beginPath();ctx.roundRect(x-2.5,y+h/2-h*q,5,h*q,2.5);ctx.fill();ctx.restore()}
function smoke(B,o,s){const now=performance.now();for(const p of B.smk){const q=(now-p.t)/p.d,[X,Y,k]=PJ(o.x+p.x,o.y+p.y);fxD('dust',q*6,X,Y-s*k*.2,s*k*p.r*2.6*FXK,.95,q>.75?(1-q)/.25:1)}}
/* المهارات */
/* رسم مهارة القائد من تصميمه */
/* عرض الهدف بالخريطة: الضربة تتناسب مع حجم القلعة وتطلع أكبر منها */
function tgW(o){if(!o)return 3.6;if(o.thr)return 24;if(o.twr!=null)return 24;if(o.pal)return 36*PHW/18;if(o.k==='city'||o.k==='me'){const l=o.lv||1;return CSZ()*(3.4+Math.min(30,l)*.14)*(l>=26?1.4:1)}if(o.k==='bar'&&o.f)return 3.6+fortSt(o)*.9;return 3.2}
function ldSkill(k,D,q,TX,TY,R,me,s,TW){const im=img('ks_'+k+'.webp');if(!ready(im))return;const [nm,pl,wf,ay,N,cw]=D,ch=200,fi=Math.min(N-1,Math.floor(q*N)),al=q>.9?(1-q)/.1:1;
 let x=TX,y=TY,flip=false,W=pl==='tg'&&TW?TW*wf*.95:R*wf*FXK;
 if(me){const [MX,MY,mk]=PJ(me.x,me.y);flip=TX<MX;
  if(pl==='me'){x=MX;y=MY+s*mk*.3;W=s*mk*3.6*wf*FXK}
  else if(pl==='fly'){const e=Math.min(1,q/.55);x=MX+(TX-MX)*e;y=MY-s*mk*1.2+(TY-s*mk*1.2-MY+s*mk*1.2)*e}
  else if(pl==='run'){const e=Math.min(1,q/.8);x=MX+(TX-MX)*e;y=MY+(TY-MY)*e+s*mk*.4}}
 const H=W*ch/cw;ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);if(flip)ctx.scale(-1,1);
 const f2=pl==='run'?Math.floor(performance.now()/110)%N:fi;
 ctx.drawImage(im,f2*cw,0,cw,ch,-W/2,-H*ay,W,H);ctx.restore()}
function skillFx(f,tg,me,s,top){const now=performance.now(),q=(now-f.t)/1600;if(q<0||q>1)return;const [TX,TY,tk]=PJ(tg.x,tg.y),R=s*tk*3.6;
 const TW=s*tk*tgW(tg),D=SKD[f.k];if(D){if(top)ldSkill(f.k,D,q,TX,TY,R,me,s,TW);return}
 ctx.save();
 if(f.k==='ring'&&!top){/* ضربة الزلزال من تصميمه: دائرة على الأرض تكبر وتبهت */const fi=q<.45?q/.45*3:2,al=q<.08?q/.08:q>.55?1-(q-.55)/.45:1;fxD('quake',fi,TX,TY,TW*1.5*(q<.45?.85+q/.45*.15:1),.55,al)}
 if(f.k==='cres'&&top){/* نصل الهلال من تصميمه */fxD('cres',q*8,TX,TY-s*tk*1.1,TW*1.4,.5,1,-.4+q*1.2)}
 if(f.k==='bolt'&&top){/* صواعق من تصميمه تنزل على الهدف */for(let i=0;i<5;i++){const st=i*.09,lq=(q-st)/.45;if(lq<0||lq>=1)continue;const x0=TX+(i-2)*R*.28+Math.sin(i*7)*R*.1,yb=TY-s*tk*.6+Math.cos(i*3)*R*.12;fxD('bolt',lq*6,x0,yb,TW*.6,.86)}}
 if(f.k==='heal'&&top&&me){/* نفَس الحياة من تصميمه حول جيشك */const [MX,MY,mk]=PJ(me.x,me.y);fxD('heal',q*5,MX,MY+s*mk*.3,s*mk*5.2*FXK,.91)}
 ctx.restore()}
/* شاشة النصر/الهزيمة + إشعار جنب البريد */
function endBanner(M){const r=M.res,o=M.tg;if(!r||r.kind==='gat'||!on)return;const root=$('map');if(!root)return;
 const sub=r.win?(o.k==='city'?`تم غزو ${o.nm}!`:o.m?`تم القضاء على ${DMN[o.m]} مستوى ${o.lv}!${r.first?' 🎉 أول مرة: الغنائم ×٢ وانفتح المستوى '+(o.lv+1):''}`:o.f?'تم تدمير حصن البرابرة!':'تم القضاء على البرابرة!'):(o.k==='city'?`فشل الهجوم على ${o.nm}`:'انهزم جيشك أمام البرابرة');
 let el=$('vban');if(el)el.remove();el=document.createElement('div');el.id='vban';el.className='vban '+(r.win?'w':'l');
 el.innerHTML=`<div class="vbg"></div><div class="vim"><img src="${r.win?'fx_win':'fx_lose'}.webp" alt="${r.win?'VICTORY':'DEFEAT'}"><i>${sub}</i></div>`;root.appendChild(el);el.onclick=()=>el.remove();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),500)},3000);
 const mm=$('mmail');if(mm){let n=$('mnote');if(n)n.remove();n=document.createElement('span');n.id='mnote';n.className='mnote '+(r.win?'w':'l');n.textContent=r.win?'⚔ انتصار':'💀 هزيمة';mm.appendChild(n);setTimeout(()=>n.remove(),4500)}}

/* ===== الكشّاف: تضغط على السحاب، يطلع فارس يكشف المنطقة ويرجع ===== */
let SCL=[];
/* عدد الكشافين حسب مستوى قاعة المدينة: ١ — ٢ من مستوى ١٥ — ٣ من مستوى ٢٥ */
function scMax(){const l=window.City&&City.thLv?City.thLv():1;return l>=25?3:l>=15?2:1}
function scoutWin(x,y,sx,sy){
 const el=$('mpop'),d=Math.hypot(x-WD.me.x,y-WD.me.y),t=Math.max(4,d/(5*(1+(window.City&&City.tv?City.tv('scout'):0)))),mx=scMax();el.style.width='250px';el.oninput=null;
 el.innerHTML=`<div class="mpt"><div><b>🌫️ منطقة مجهولة</b><small>X:${DX(Math.round(x))} Y:${Math.round(y)} · ${Math.round(d/10)} كم</small></div></div><div class="mpr"><span>وقت الوصول</span><b>${Math.round(t)} ثانية</b></div><div class="mpr"><span>الكشّافين المتاحين</span><b>${mx-SCL.length}/${mx}</b></div><button class="bt blue" data-x="sc">إرسال الكشّاف</button>`;
 el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,sx-w/2))+'px';el.style.top=Math.max(60,sy-hh-14)+'px';
 el.onclick=e=>{if(!e.target.closest('[data-x="sc"]'))return;closePop();if(SCL.length>=scMax()){G.toast(scMax()>1?'كل الكشّافين طالعين، انتظر واحد يرجع':'الكشّاف طالع، انتظره يرجع');return}
  sidePick('scout','اختر كشّاف يروح يستكشف',i=>scSend(i,x,y,null))}}
/* إرسال كشّاف معيّن: يستكشف السحاب أو يتجسس على هدف */
function scSend(i,x,y,spy){if(SCL.some(c=>c.i===i)){G.toast('هالكشّاف طالع');return}const d=Math.hypot(x-WD.me.x,y-WD.me.y),t=Math.max(4,d/(5*(1+(window.City&&City.tv?City.tv('scout'):0))));
 SCL.push({i,a:[WD.me.x,WD.me.y],b:[x,y],ph:'go',t0:performance.now(),dur:t*1000,spy});need=true;if(window.City&&City.stat)City.stat('scout');G.toast(SCN(i)+(spy?' طلع يتجسس':' طلع يستكشف'));sideRender(1)}
function spyDone(SC){const o=SC.spy,isC=o.k==='city',pw=isC?(o.pw|0):(barPow(o)),r=rng(Math.round(o.x*131+o.y*7));
 const tr=isC?{inf:Math.round(pw*.35/1),arc:Math.round(pw*.3),cav:Math.round(pw*.25/2),sie:Math.round(pw*.1/3)}:{inf:Math.round(pw*.6),cav:Math.round(pw*.4/2)};
 const res=isC?{food:Math.round((o.lv|1)*(20000+r()*60000)),wood:Math.round((o.lv|1)*(20000+r()*60000)),stone:Math.round((o.lv|1)*(8000+r()*30000)),gold:Math.round((o.lv|1)*(3000+r()*12000))}:null;
 if(window.City&&City.spyRep)City.spyRep({kind:'spy',tk:o.k,nm:o.nm||'',f:!!o.f,lv:o.lv,x:Math.round(o.x),y:Math.round(o.y),pw,tr,res,sh:!!o.sh,real:!!o.real});G.toast('🔍 وصل تقرير التجسس للبريد');if(typeof mailBadge==='function')mailBadge()}
const SCN=i=>'الكشّاف '+['١','٢','٣'][i];
function spyWin(o){if(SCL.length>=scMax()){G.toast('كل الكشّافين طالعين، انتظر واحد يرجع');return}sidePick('scout','اختر كشّاف يتجسس',i=>scSend(i,o.x,o.y,o))}
function scoutPos(SC){const now=performance.now(),q=Math.min(1,(now-SC.t0)/SC.dur);
 if(q>=1&&SC.ph==='go'&&SC.spy){spyDone(SC);SC.ph='back';SC.t0=now;need=true;return scoutPos(SC)}
 if(q>=1&&SC.ph==='go'){const [x,y]=SC.b;P.exp.push([Math.round(x-22),Math.round(y-16),Math.round(x+22),Math.round(y+16)]);saveMap();buildMask();buildMini();SC.ph='back';SC.t0=now;need=true;G.toast('انكشفت منطقة جديدة 🗺️');return scoutPos(SC)}
 if(q>=1&&SC.ph==='back'){SC.done=1;G.toast('رجع '+SCN(SC.i||0));sideRender(1);return null}
 const [A,B]=SC.ph==='go'?[SC.a,SC.b]:[SC.b,SC.a];return {trav:Math.hypot(B[0]-A[0],B[1]-A[1])*q,x:A[0]+(B[0]-A[0])*q,y:A[1]+(B[1]-A[1])*q,dx:B[0]-A[0],dy:B[1]-A[1]}}
/* تجار مركز التجارة: عربة تمشي من مدينتي لمدينة عضو التحالف */
function cartsDraw(L){const C=window.City&&City.carts?City.carts():[];if(!C.length)return;need=true;const s=cam.s,now=Date.now(),im=img('cart_walk.webp?v=2');
 for(const c0 of C){const c={...c0,a:exitPt(c0.a,c0.b),b:exitPt(c0.b,c0.a)},q=Math.max(0,Math.min(1,(now-c.t0)/Math.max(1,c.t1-c.t0))),x=c.a[0]+(c.b[0]-c.a[0])*q,y=c.a[1]+(c.b[1]-c.a[1])*q;
  L.push({y:-1e9,f(){const [X0,Y0]=PJ(...c.a),[X1,Y1]=PJ(...c.b);ctx.save();ctx.setLineDash([5,6]);ctx.lineDashOffset=-performance.now()/30;ctx.strokeStyle='rgba(120,230,120,.9)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke();ctx.restore()}});
  L.push({y,f(){const [X,Y,k]=PJ(x,y),[Xa,Ya]=PJ(...c.a),[Xb,Yb]=PJ(...c.b);
   if(s<DETV()||!ready(im)){ctx.save();ctx.fillStyle='#2e9e4a';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y-8,9,0,7);ctx.fill();ctx.stroke();ctx.font='11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🐪',X,Y-8);ctx.restore();return}
   /* شيت مشي الجمل: صف ١ نازل (وجهه يسار)، صف ٢ طالع (وجهه يمين)، ٨ صور كل صف من فيديو */const dn=Yb>=Ya,row=dn?0:1,fr=Math.floor(performance.now()/110)%8,h=s*k*2.348*1.05,w=h*398/210;ctx.save();ctx.translate(X,Y);if(dn?Xb>Xa:Xb<Xa)ctx.scale(-1,1);ctx.drawImage(im,fr*398,row*210,398,210,-w/2,-h,w,h);ctx.restore()}});
  labels.push(()=>{const [X,Y,k]=PJ(x,y);plate(X,Y-Math.max(22,s*k*2.6),'🐪 '+(c.nm||'تاجر'),'#7ee08a',null,.8)})}}
function scoutDraw(L){const s=cam.s;
 for(const SC of SCL){const p=scoutPos(SC);if(!p)continue;
 L.push({y:-1e9,f(){const [X0,Y0]=PJ(...SC.a),[X1,Y1]=PJ(...SC.b);ctx.save();ctx.setLineDash([5,6]);ctx.lineDashOffset=-performance.now()/30;ctx.strokeStyle='rgba(255,215,80,.9)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X0,Y0);ctx.lineTo(X1,Y1);ctx.stroke();ctx.restore()}});
 L.push({y:p.y,f(){const [X,Y,k]=PJ(p.x,p.y);
  if(s<DETV()){ctx.save();ctx.fillStyle='#c98a12';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y-8,9,0,7);ctx.fill();ctx.stroke();ctx.font='11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🔍',X,Y-8);ctx.restore();return}
  const fr=Math.floor(p.trav/2.7*8);frameN('sc',p.dy*CT<0?1:0,fr,X,Y,s*k*1.75,p.dx<0)}});
 labels.push(()=>{const [X,Y,k]=PJ(p.x,p.y);plate(X,Y-Math.max(22,s*k*2.4),'🔍 '+SCN(SC.i||0),'#ffd54a',null,.8)})}
 SCL=SCL.filter(c=>!c.done)}

/* ===== القائمة اليمين (مثل رايز): الجيوش والكشّافين — تختار مين ترسل وتشوف وش يسوون ===== */
let SIDE={pick:null,open:false},SDT=0;
function armyPick(o,kind){if(TL()&&kind==='att'){rkQueue(o,kind);return}const MH=myHeroes().filter(k=>k);if(!MH.length){troopWin(o,kind);return}
 if(MARCHES.length>=HMAX){G.toast('عندك ٤ جيوش طالعة، انتظر واحد يرجع');return}if(!freeH().length){G.toast('كل قادتك طالعين بمهمات، انتظر واحد يرجع');return}
 sidePick('army',kind==='gat'?'اختر جيش يروح يجمع':'اختر جيش للهجوم',h=>troopWin(o,kind,[h]))}
function sidePick(kind,title,cb){SIDE.pick={kind,title,cb};SIDE.open=true;sideRender(1)}
function mSt(M){const now=performance.now(),left=Math.max(0,M.t0+M.dur-now)/1000;
 const t={go:M.kind==='gat'?'يمشي للجمع':'يمشي للهجوم',gather:'يجمع',fight:'يقاتل',back:'راجع'}[M.ph]||'طالع';return t+(M.ph==='fight'?'':' · '+mmss(left*1000))}
function mIc(M){return M.ph==='stay'?'⛺':M.ph==='back'?'↩️':M.ph==='gather'?'⛏️':M.ph==='fight'?'⚔️':M.kind==='gat'?'👣':'🗡️'}
function sideRender(force){const el=$('mside');if(!el||!on)return;const now=performance.now();if(!force&&now-SDT<350)return;SDT=now;
 const pk=SIDE.pick,MH=myHeroes().filter(k=>k),mx=scMax();let h='';
 const out=MARCHES.length+SCL.length;
 if(!SIDE.open&&!pk){/* الشكل المصغّر مثل رايز: العدّاد + زر التوسيع + خانة سداسية لكل جيش أو كشّاف طالع */
  let c='';for(const M of MARCHES){const n=Object.values(M.T||{}).reduce((a,b)=>a+(b||0),0);if(!M.n0)M.n0=n||1;const q=Math.max(0,Math.min(1,n/M.n0));
   c+=`<button class="msd-hx" data-sh="${M.h}"><span class="hx"><img src="lead_${M.h}.webp" alt="" onerror="this.remove()"></span><span class="hb"><i style="height:${Math.round(q*100)}%"></i></span><span class="hs">${mIc(M)}</span></button>`}
  for(const C of SCL)c+=`<button class="msd-hx" data-ss="${C.i||0}"><span class="hx sc">🔍</span><span class="hs">${C.ph==='go'?(C.spy?'👁️':'👣'):'↩️'}</span></button>`;
  el.innerHTML=`<div class="msd-top"><button class="msd-ex" data-sd="tg" aria-label="فتح القائمة">⤢</button><b>${out}/${HMAX+mx}</b></div>${c}`;el.className='on mini';return}
 h+=`<div class="msd-hd"><b>${pk?pk.title:'جيوشك'}</b><button data-sd="x" aria-label="إغلاق">✕</button></div>`;
 if(!pk||pk.kind==='army'){h+='<div class="msd-sec">⚔️ الجيوش</div>';
  for(let i=0;i<HMAX;i++){const k=MH[i];if(!k){h+=`<div class="msd-sl emp"><div class="msd-pi">+</div><div class="msd-tx"><b>خانة فاضية</b><small>أضف قائد</small></div></div>`;continue}
   const M=MARCHES.find(m=>m.h===k),H=HSK[k]||{};h+=`<button class="msd-sl ${M?'busy':''} ${pk&&!M?'can':''}" data-sh="${k}"><div class="msd-pi"><img src="lead_${k}.webp" alt=""></div><div class="msd-tx"><b>${H.nm||''}</b><small>${M?mSt(M):'جاهز'}</small></div></button>`}}
 if(!pk||pk.kind==='scout'){h+='<div class="msd-sec">🔍 الكشّافين</div>';
  for(let i=0;i<3;i++){if(i>=mx){h+=`<div class="msd-sl emp"><div class="msd-pi">🔒</div><div class="msd-tx"><b>${SCN(i)}</b><small>قاعة ${i===1?15:25}</small></div></div>`;continue}
   const C=SCL.find(c=>(c.i||0)===i),left=C?Math.max(0,C.t0+C.dur-now):0;
   h+=`<button class="msd-sl ${C?'busy':''} ${pk&&!C?'can':''}" data-ss="${i}"><div class="msd-pi">🔍</div><div class="msd-tx"><b>${SCN(i)}</b><small>${C?(C.ph==='go'?(C.spy?'يتجسس':'يستكشف'):'راجع')+' · '+mmss(left):'جاهز'}</small></div></button>`}}
 el.innerHTML=h;el.className='on open'}
function sideClick(e){const b=e.target.closest('[data-sd],[data-sh],[data-ss]');if(!b)return;e.stopPropagation();const pk=SIDE.pick;
 if(b.dataset.sd==='tg'){SIDE.open=true;sideRender(1);return}
 if(b.dataset.sd==='x'){SIDE.pick=null;SIDE.open=false;sideRender(1);return}
 if(b.dataset.sh!=null){const k=b.dataset.sh,M=MARCHES.find(m=>m.h===k);
  if(pk&&pk.kind==='army'){if(M){G.toast('هالجيش طالع، اختر غيره');return}SIDE.pick=null;SIDE.open=false;sideRender(1);pk.cb(k);return}
  if(M&&M.ph==='stay'){backStart(M);G.toast((HSK[M.h]?HSK[M.h].nm:'جيشك')+' راجع للمدينة');sideRender(1);return}if(M){const [x,y]=M.ph==='back'?[WD.me.x,WD.me.y]:M.b;flyTo(x,y,Math.max(cam.s,9))}else flyTo(WD.me.x,WD.me.y,Math.max(cam.s,9));return}
 if(b.dataset.ss!=null){const i=+b.dataset.ss,C=SCL.find(c=>(c.i||0)===i);
  if(pk&&pk.kind==='scout'){if(C){G.toast('هالكشّاف طالع، اختر غيره');return}SIDE.pick=null;SIDE.open=false;sideRender(1);pk.cb(i);return}
  if(C){const p=scoutPos(C);if(p)flyTo(p.x,p.y,Math.max(cam.s,9))}return}}
/* ===== جمع الموارد: ترسل جيشك لحقل، يجمع ويرجع بالموارد ===== */
const LOAD={inf:20,arc:20,cav:30,sie:40},RNM={food:'طعام',wood:'خشب',stone:'حجر',gold:'ذهب'},RIC={food:'🌾',wood:'🪵',stone:'🪨',gold:'🪙'};
const capOf=T=>Object.keys(T).reduce((a,u)=>a+(T[u]||0)*(LOAD[u]||20),0)*(1+(window.City&&City.tv?City.tv('load'):0)),gRate=T=>100+Object.values(T).reduce((a,b)=>a+b,0)*.5;
function gatherWin(o){armyPick(o,'gat')}
function gTime(o,T){return Math.max(8,Math.min(capOf(T),o.amt)/(gRate(T)*(1+(window.City&&City.tv?City.tv('g_'+o.t):0)+(inTerr(o.x,o.y)?.25+(City.tv?City.tv('tgather'):0):0))))}
function sendG(o,T,h){const a=[WD.me.x,WD.me.y],b=[o.x-1.2,o.y+.6],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(City.sendOut)City.sendOut(T);
 {const p0=wPath(a,b),a1=exitPt(a,p0.pts[1]),pg=wPath(a1,b);MARCHES.push({h:h||'',kind:'gat',tg:o,T,a,a1,b,pg,ph:'go',t0:performance.now(),dur:Math.max(3,pg.L/VMh(h))*1000})}need=true;G.toast((HSK[h]?HSK[h].nm:'جيشك')+' طلع يجمع '+RNM[o.t])}
function gBar(X,Y,q,lab){const w=130,h=18;ctx.save();ctx.fillStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.roundRect(X-w/2-2,Y-h/2-2,w+4,h+4,8);ctx.fill();ctx.fillStyle='#5fd05f';ctx.beginPath();ctx.roundRect(X-w/2,Y-h/2,w*q,h,6);ctx.fill();ctx.fillStyle='#fff';ctx.font='800 12px Cairo';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText((lab||'يجمع')+' '+Math.round(q*100)+'%',X,Y+1);ctx.restore()}
function finishGather(){const M=MARCH,o=M.tg,g=Math.min(capOf(M.T),o.amt);o.amt-=g;if(o.amt<=0)o.dead=Date.now()+10*60*1000;
 M.res={kind:'gat',t:o.t,lv:o.lv,x:Math.round(o.x),y:Math.round(o.y),sent:{...M.T},wounded:{},loot:{[o.t]:g},win:true};
 backStart(M)}
/* تشكيلة الجيش: صفوف ورا بعض حسب أنواع الجنود */
/* عدد الجنود المرسومين: جندي لكل ١٠٠٠ جندي، وأقصى ١٢٠ للقائد الواحد (أكثر من كذا يثقّل الجوال) */
/* الرجوع: الجيش يوقف عند طرف مدينتك (القائد قدّام عند السور) ويدخل — ما يمشي داخل القلعة */
/* نصف قطر قلعتك بالخريطة: الجيش يطلع من طرفها ويرجع لطرفها، وأي جندي داخلها ما ينرسم (كأنه داخل المدينة) */
const myR=()=>CSZ()*.5*(3.4+Math.min(30,lv||1)*.14)*1.2*1.4;
function exitPt(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,R=Math.min(L*.5,myR()+1.7);return [a[0]+dx/L*R,a[1]+dy/L*R]}
const inHome=(x,y)=>WD&&WD.me&&Math.hypot(x-WD.me.x,y-WD.me.y)<myR()*.92;
function backStart(M){const n=lineup(M.T).length,COLS=Math.max(3,Math.min(12,Math.round(Math.sqrt(n*.9)))),DEP=Math.ceil(n/COLS)*.95,
  mR=myR(),p0=wPath(M.b,M.a),pv=p0.pts[p0.pts.length-2],dx=M.a[0]-pv[0],dy=M.a[1]-pv[1],L=Math.hypot(dx,dy)||1,R=Math.min(L*.85,mR+DEP+(M.h?1.7:0));
 M.a2=[M.a[0]-dx/L*R,M.a[1]-dy/L*R];M.pb=wPath(M.b,M.a2);M.ph='back';M.t0=performance.now();M.dur=Math.max(3,M.pb.L/VMh(M.h))*1000}
function lineup(T){const L=[],tot=armyPow(T)||1,cnt=(T.inf||0)+(T.arc||0)+(T.cav||0)+(T.sie||0),n=Math.min(MAXS,Math.max(5,Math.round(cnt/1000)));
 const share=u=>Math.round(n*((T[u]||0)*(u==='cav'?2:u==='sie'?3:1))/tot);const c={cav:share('cav'),inf:share('inf'),arc:share('arc'),sie:share('sie')};
 let k=n-(c.cav+c.inf+c.arc+c.sie);c.inf+=k;if(c.inf<0)c.inf=0;
 for(const u of ['cav','inf','arc','sie'])for(let i=0;i<c[u];i++)L.push(u);return L}
const BARS=new Set();
function marches(L){BARS.clear();for(const M of [...MARCHES]){MARCH=M;marches1(L)}MARCH=null}
function marches1(L){if(!MARCH)return;const P=marchPos();if(!P||!MARCH)return;const M=MARCH,s=cam.s;
 /* خط المسار: من مكان الجيش للهدف (رايح) أو للمدينة (راجع)، متقطع ويمشي */
 if(P.walk&&!P.fight)L.push({y:-1e9,f(){const bk=M.ph==='back',pp=bk?M.pb:M.pg,WP=[[P.x,P.y]];if(pp&&P.k)for(let q=P.k;q<pp.pts.length-1;q++)WP.push(pp.pts[q]);WP.push(bk?M.a:M.b);const SP=WP.map(p=>PJ(p[0],p[1])),[X1,Y1]=SP[SP.length-1],off=-performance.now()/35,ln=()=>{ctx.beginPath();ctx.moveTo(SP[0][0],SP[0][1]);for(let q=1;q<SP.length;q++)ctx.lineTo(SP[q][0],SP[q][1]);ctx.stroke()};ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  ctx.setLineDash([10,8]);ctx.lineDashOffset=off;ctx.strokeStyle='rgba(10,25,40,.45)';ctx.lineWidth=6;ln();
  ctx.strokeStyle=bk?'#5cc8ff':'#6dff7a';ctx.lineWidth=3.2;ln();ctx.setLineDash([]);
  if(!bk){const t=performance.now()/600%1;ctx.strokeStyle=`rgba(109,255,122,${1-t})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(X1,Y1,14+t*14,(14+t*14)*CT,0,0,7);ctx.stroke()}ctx.restore()}});
 if(P.fight){btTick(M);const B=M.tg._bt,b=M.bt;
  if(B&&!BARS.has(M.tg)){BARS.add(M.tg);const o=M.tg;
   L.push({y:-1e9+1,f(){if(b)for(const f of b.fx)skillFx(f,o,P,s,false)}});
   L.push({y:1e9-2,f(){if(s>=DETV())smoke(B,o,s);if(b)for(const f of b.fx)skillFx(f,o,P,s,true)}});
   labels.push(()=>{const [X,Y,k]=PJ(o.x,o.y),sz=o.k==='city'?CSZ()*(3.4+Math.min(30,o.lv||1)*.14):o.f?3.6+fortSt(o)*.9:2.4,r=Math.max(17,Math.min(26,s*k*.9)),yy=Y-s*k*sz*(o.k==='city'?.8:.75)-r-14;defHex(X,yy,r,o,B);flyNums(B.nums,X,yy-r-14)})}
  else if(B&&b)L.push({y:1e9-2,f(){for(const f of b.fx)skillFx(f,M.tg,P,s,true)}})}
 const len=Math.hypot(P.dx,P.dy)||1,ux=P.dx/len,uy=P.dy/len,sdx=P.dx,sdy=P.dy*CT,flipDir=sdx<0,row=sdy<0?1:0,t=performance.now()/1000;
 const units=lineup(M.T);
 if(s<DETV()){L.push({y:P.y,f(){const [X,Y]=PJ(P.x,P.y);ctx.save();ctx.fillStyle='#1f5fbf';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y-8,9,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd54a';ctx.font='900 11px Cairo';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(M.kind==='gat'?RIC[M.tg.t]:'⚔',X,Y-8);ctx.restore();if(P.gather!=null)gBar(X,Y-26,P.gather)}});return}
 const sieP=[],arcP=[];
 const COLS=Math.max(3,Math.min(12,Math.round(Math.sqrt(units.length*.9))));
 /* راجع: الجيش يلف بمكانه، فالصفوف تطلع قدّام نقطة الوقوف باتجاه المدينة بدل ما تنسحب داخل الهدف */
 const BK=M.ph==='back',DEP=Math.ceil(units.length/COLS)*.95;
 units.forEach((u,i)=>{const r=Math.floor(i/COLS),c=i%COLS-(COLS-1)/2,bx=BK?r*.95:-r*.95,by=c*.85,wx=P.x+ux*bx-uy*by,wy=P.y+uy*bx+ux*by;if(!P.fight&&inHome(wx,wy))return;if(u==='sie')sieP.push([wx,wy]);if(u==='arc')arcP.push([wx,wy]);
  L.push({y:wy,f(){const [X,Y,k]=PJ(wx,wy),sk=s*k,h=sk*(u==='cav'?1.9:u==='sie'?1.7:1.35),fr=Math.floor(t*(u==='cav'?11:9)+i*2)%8;
   let dx=0,dy=0;if(P.fight){dx=Math.sin(t*9+i)*sk*.12}else{dx=Math.sin(i*2.1)*sk*.12;dy=Math.cos(i*1.7)*sk*.06}
   if(P.fight){const AR={inf:12,arc:9,cav:10,sie:6}[u];frameN(u,2,Math.floor(t*AR+i*3),X,Y,h,flipDir);return}
   /* المشي: كل جندي بخطوة مختلفة شوي عشان ما يمشون كأنهم نسخة وحدة */
   /* الخطوة مربوطة بالمسافة: دورة مشي كاملة = طول خطوتين، فالرجل اللي على الأرض ما تتزحلق */
   const ST={inf:1.9,arc:1.9,cav:2.7,sie:2.4}[u],N=NA[u].r[row];frameN(u,row,P.gather!=null||P.trav==null?0:Math.floor((P.trav/ST+i*.37)*N),X+dx,Y+dy,h,flipDir)}})});
 /* القائد يمشي قدّام جيشه (لو عنده تصميم مشي) */
 const LK='L_'+M.h;if(M.h&&NA[LK]){const LD=BK?DEP+1.7:1.7,wx=P.x+ux*LD,wy=P.y+uy*LD;if(!(!P.fight&&inHome(wx,wy)))
  L.push({y:wy,f(){const [X,Y,k]=PJ(wx,wy),sk=s*k,h=sk*1.8;
   if(P.fight){frameN(LK,2,Math.floor(t*.75),X,Y,h,flipDir);return}
   const N=NA[LK].r[row];frameN(LK,row,P.gather!=null||P.trav==null?0:Math.floor((P.trav/2.5)*N),X,Y,h,flipDir)}})}
 if(P.gather!=null)L.push({y:1e9,f(){const [X,Y,k]=PJ(M.tg.x,M.tg.y);gBar(X,Y-s*k*1.9,P.gather)}});
 /* المنجنيق يرمي صخور تطير بقوس وتنفجر على البرابرة */
 if(P.fight&&sieP.length){const now=performance.now();M.fx=M.fx||[];M.nx=M.nx||now+400;
  if(now>=M.nx){const sp=sieP[M.fx.length%sieP.length],tg=[M.tg.x+(Math.random()-.5)*2.4,M.tg.y+(Math.random()-.5)*1.4];M.fx.push({a:sp,b:tg,t0:now,fl:1100});M.nx=now+1500+Math.random()*500}
  M.fx=M.fx.filter(f=>now-f.t0<f.fl+950);
  for(const f of M.fx)L.push({y:1e9,f(){const q=(performance.now()-f.t0)/f.fl,[X0,Y0,k0]=PJ(f.a[0],f.a[1]),[X1,Y1,k1]=PJ(f.b[0],f.b[1]),sk=s*((k0+k1)/2);
   if(q<1){const x=X0+(X1-X0)*q,y=Y0+(Y1-Y0)*q-Math.sin(q*Math.PI)*sk*4.5-sk*1.1*(1-q),im=img('fx_rock.webp');if(ready(im)){const r=sk*.85*1.3,fi=Math.floor(q*18)%9;ctx.drawImage(im,fi*96,0,96,96,x-r/2,y-r/2,r,r)}}
   else{const im=img('fx_hit.webp');if(ready(im)){const fi=Math.min(11,1+Math.floor((q-1)*f.fl/85)),r=sk*3.2*FXK;ctx.drawImage(im,fi*200,0,200,200,X1-r/2,Y1-r*.78,r,r)}}}})}
 /* الرماة يرمون أسهم تطير بقوس واطي وتنغرز */
 if(P.fight&&arcP.length){const now=performance.now();M.ax=M.ax||[];M.an=M.an||now+200;
  if(now>=M.an){const sp=arcP[Math.floor(Math.random()*arcP.length)],tg=[M.tg.x+(Math.random()-.5)*3,M.tg.y+(Math.random()-.5)*1.8];M.ax.push({a:sp,b:tg,t0:now,fl:650});M.an=now+260+Math.random()*220}
  M.ax=M.ax.filter(f=>now-f.t0<f.fl+900);
  for(const f of M.ax)L.push({y:1e9-1,f(){const q=(performance.now()-f.t0)/f.fl,[X0,Y0,k0]=PJ(f.a[0],f.a[1]),[X1,Y1,k1]=PJ(f.b[0],f.b[1]),sk=s*((k0+k1)/2);
   if(q<1){const hgt=sk*1.6,pos=t=>[X0+(X1-X0)*t,Y0+(Y1-Y0)*t-Math.sin(t*Math.PI)*hgt-sk*.9*(1-t)],[x,y]=pos(q),[x2,y2]=pos(Math.min(1,q+.02)),im=img('fx_arrow.webp');
    if(ready(im)){const w=sk*.9,h=w*53/200;ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y2-y,x2-x));ctx.drawImage(im,(Math.floor(q*16)%4)*200,0,200,53,-w/2,-h/2,w,h);ctx.restore()}}
   else{const im=img('fx_ahit.webp');if(ready(im)){const fi=Math.min(4,Math.floor((q-1)*f.fl/110)),w=sk*.55,h=w*1.7;ctx.save();ctx.globalAlpha=Math.max(0,1-Math.max(0,(q-1)*f.fl-650)/250);ctx.drawImage(im,fi*200,0,200,340,X1-w*.55,Y1-h*.68,w,h);ctx.restore()}}}})}
 const n=Object.values(M.T).reduce((a,b)=>a+(b||0),0);
 labels.push(()=>{const [X,Y,k]=PJ(P.x+(BK?ux*DEP*.5:0),P.y+(BK?uy*DEP*.5:0)),LD=M.h&&NA['L_'+M.h],ty=Y-s*k*(LD?3.4:2.6),b=P.fight?M.bt:null,cnt=b?b.A:n,face='lf_'+(M.h||(civ&&civ.id)||'fr')+'.webp';
  if(M.kind==='gat'){plate(X,ty,n.toLocaleString('en'),'#fff',null,.8);if(M.h)hexF(X,ty-32,18,face,'#e8b93a');return}
  /* فوق الجيش: عدد جنودك، وجنبه وجه القائد بإطار سداسي وشريط الغضب */
  const rq=b&&b.sk?((performance.now()-M.t0)%(b.rg||RGT))/(b.rg||RGT):0,fx=b&&b.fx.length&&performance.now()-b.fx[b.fx.length-1].t<900;
  countTag(X,ty,cnt,'#fff');ctx.save();ctx.font='900 14px Cairo,sans-serif';const tw=ctx.measureText(fN(cnt)).width+14;ctx.restore();
  /* جنب العدد بدون تداخل: الشريط ملاصق يسار العدد، ووجه القائد يسار الشريط */
  const bx=X-tw/2-9,hx=(b&&b.sk?bx-9:X-tw/2-4)-21;if(M.h||P.fight){hexF(hx,ty-6,19,face,'#e8b93a',fx);if(b&&b.sk)rageBar(bx,ty-6,38,fx?1:rq,fx)}
  if(fx){const f=b.fx[b.fx.length-1],q=(performance.now()-f.t)/900;numTxt(hx,ty+30+q*4,SKN[f.k],'#ffe27a',16,1-Math.max(0,q-.6)/.4)}
  if(b)flyNums(b.nums,X+30,ty-20);
  /* تحت الجيش: اسمك بالأخضر */
  plate(X,Y+s*k*.9+12,P_name(),'#6dff7a',null,.72)});
}
const P_name=()=>(window.City&&City.name?City.name():P&&P.name)||'';
const labels=[];
const TREES=[['t3_big.webp',566/600,2.4],['t3_tall.webp',193/600,2.7],['t3_mul.webp',471/600,2.4],['rk_col.webp',244/380,2],['rk_flat.webp',300/208,1.1],['rk_small.webp',300/252,1]];
function scenery(L){
 const s=cam.s,C=7,[xa,xb,ya,yb]=view(2);
 for(let a=Math.floor(xa/C);a<=Math.ceil(xb/C);a++)for(let b=Math.floor(ya/C);b<=Math.ceil(yb/C);b++){const h=hsh(a,b,1);
  let n=h<.035?3+Math.floor(hsh(a,b,2)*4):h<.08?1:h<.1?2:0;if(!n)continue;const rock=h>=.08&&h<.1;
  for(let k=0;k<n;k++){const x=a*C+hsh(a,b,10+k)*C,y=b*C+hsh(a,b,30+k)*C;if(x<1||y<1||x>MS-1||y>MS-1)continue;const ex=explored(x,y),fa=1,fz=ex<.5;if(fz&&(rock||hsh(a,b,90+k)>.6))continue;
   if(near(x,y,3).length||mtHit(x,y,3)||palUnder(x,y,2))continue;const q=hsh(a,b,50+k),t=rock?3+Math.floor(q*3):(q<.68?0:q<.88?1:2),z=.8+hsh(a,b,70+k)*.45;
   L.push({y,f(){const [src,ar,hh]=TREES[t],im=img(src);if(!ready(im))return;const [X,Y,kk]=PJ(x,y),hgt=hh*z*s*kk,w=hgt*ar;
    if(fz){/* رأس الشجرة طالع من السحاب وأسفلها يذوب فيه */ctx.drawImage(fimg(im),X-w/2,Y-hgt,w,hgt)}else{ctx.fillStyle='rgba(30,50,10,.2)';ctx.beginPath();ctx.ellipse(X+w*.15,Y,w*.45,w*.16,0,0,7);ctx.fill();ctx.drawImage(im,X-w/2,Y-hgt,w,hgt)}}})}}
function fimg(im){if(!im._f){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,c.height);g.addColorStop(0,'#000');g.addColorStop(.42,'#000');g.addColorStop(.78,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,c.width,c.height);im._f=c}return im._f}
}
const RDG=[['rdg1.webp',444/420,9],['rdg2.webp',285/420,9.5],['rdg3.webp',225/420,9.5]],MSA=[['msa1.webp',359/420,7],['msa2.webp',170/420,10],['msa3.webp',269/420,9],['msa4.webp',822/420,5.5]],BSH=[['bush1.webp',256/220,3],['bush2.webp',281/220,3],['bush3.webp',1,3]];
function spr(L,o,S,flip){const s=cam.s;L.push({y:o.y,f(){const im=img(S[0]);if(!ready(im))return;const [X,Y,k]=PJ(o.x,o.y),hh=Math.max(5,S[2]*o.z*s*k),w=hh*S[1];
 ctx.fillStyle='rgba(40,60,90,.15)';ctx.beginPath();ctx.ellipse(X+w*.12,Y-hh*.04,w*.5,w*.2,0,0,7);ctx.fill();
 if(flip){ctx.save();ctx.translate(X,0);ctx.scale(-1,1);ctx.drawImage(im,-w/2,Y-hh*.94,w,hh);ctx.restore()}else ctx.drawImage(im,X-w/2,Y-hh*.94,w,hh)}})}
let CPAT=null;
function ridge(L,pc,my,wf,sd0){const s=cam.s;L.push({y:my,f(){const P=pc.map(([x,y])=>PJ(x,y)),k=P[0][2],W=Math.max(2+s*1.2,3.6*wf*s*k),h=Math.max(1.8+s*.9,3.1*wf*s*k),ex=h*.15;
 const sd=sd0||(pc[0][0]*13+pc[0][1]*7|0);ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 const path=(dy,dx=0)=>{ctx.beginPath();P.forEach(([X,Y],i)=>i?ctx.lineTo(X+dx,Y+dy):ctx.moveTo(X+dx,Y+dy))};
 /* ظل على السحاب */
 ctx.strokeStyle='rgba(70,95,140,.16)';ctx.lineWidth=W*1.25;path(W*.35,-W*.25);ctx.stroke();
 /* الواجهة: صخر بيج بطبقات رفيعة */
 const n=Math.max(3,Math.min(10,Math.round(h/1.5)));
 for(let j=0;j<=n;j++){const f=j/n,c=f<.2?'#a8916b':f<.45?'#c8b088':f<.7?'#dcc8a0':'#e9dab8';ctx.strokeStyle=c;ctx.lineWidth=W;path(-h*f,ex*f);ctx.stroke();
  if(W>10&&j%2===1){ctx.strokeStyle='rgba(150,120,85,.35)';ctx.lineWidth=Math.max(.8,W*.03);path(-h*f+W*.46,ex*f);ctx.stroke()}}
 const pts=[];for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],d=Math.hypot(x1-x0,y1-y0),nn=Math.max(1,Math.ceil(d/Math.max(3,W*.3)));for(let t=0;t<nn;t++)pts.push([x0+(x1-x0)*t/nn,y0+(y1-y0)*t/nn])}
 pts.push(P[P.length-1]);
 /* القمة: كتل عشب منفوخة غير منتظمة */
 const top=-h,gx=ex;
 ctx.strokeStyle='#7c9e33';ctx.lineWidth=W*.98;path(top+W*.12,gx);ctx.stroke();
 const blobs=pts.map(([X,Y],i)=>{const q=hsh(i,sd,1);return [X+gx+(hsh(i,sd,7)-.5)*W*.3,Y+top+(hsh(i,sd,9)-.5)*W*.22,W*(.42+q*.28)]});
 for(const [X,Y,r] of blobs){ctx.fillStyle='#7c9e33';ctx.beginPath();ctx.arc(X,Y+r*.22,r,0,7);ctx.fill()}
 for(const [X,Y,r] of blobs){ctx.fillStyle='#98bd44';ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill()}
 for(const [X,Y,r] of blobs){ctx.fillStyle='#b2d258';ctx.beginPath();ctx.arc(X-r*.18,Y-r*.22,r*.62,0,7);ctx.fill()}
 for(const [X,Y,r] of blobs){ctx.fillStyle='rgba(214,236,140,.55)';ctx.beginPath();ctx.arc(X-r*.3,Y-r*.38,r*.28,0,7);ctx.fill()}
 /* السحاب يغطي نص الجرف (برا الأرض المكتشفة) */
 if(cloud){if(!CPAT)CPAT=ctx.createPattern(cloud,'repeat');const kc=Math.max(.25,s*30/512);CPAT.setTransform(new DOMMatrix([kc,0,0,kc,0,0]));
  const sub=[];for(let i=1;i<pc.length;i++){const [a0,b0]=pc[i-1],[a1,b1]=pc[i];for(let t=0;t<3;t++){const f=t/3;sub.push([a0+(a1-a0)*f,b0+(b1-b0)*f])}}sub.push(pc[pc.length-1]);
  ctx.fillStyle=CPAT;ctx.shadowColor='rgba(240,246,252,.95)';
  sub.forEach(([x,y],i)=>{if(explored(x,y)>.45)return;const q=hsh(i,sd,41);if(q<.5)return;const [X,Y]=PJ(x,y),r=W*(.4+hsh(i,sd,42)*.4),hi=q>.93;
   ctx.shadowBlur=r*.6;ctx.globalAlpha=.97;ctx.beginPath();ctx.arc(X+(hsh(i,sd,43)-.5)*W*.5,hi?Y-h-W*.05:Y+W*.3-h*.15*hsh(i,sd,44),hi?r*.75:r,0,7);ctx.fill()});
  ctx.globalAlpha=1;ctx.shadowBlur=0}
 ctx.restore()}})}
/* قطع الجروف من تصميمك: الصورة، [العرض، الطول، طرف يسار x,y، طرف يمين x,y، السماكة] — كل قطعة تبدأ من نهاية اللي قبلها */
const CLS=[['cl_wave.webp?v=2',[900,392,18,329,882,44,115]],['cl_s.webp?v=2',[900,577,18,44,882,517,125]],['cl_bump.webp?v=2',[900,285,18,192,882,193,199]],['cl_front.webp?v=2',[900,165,18,76,882,78,191]]];
const CLE={start:['end_b.webp?v=2',[900,288,18,163,882,133,269]],end:['end_b.webp?v=2',[900,288,18,163,882,133,269]]};
const CKS=[['ck_flat.webp',520/399,25],['ck_round.webp',140/135,0],['ck_two.webp',520/464,0],['ck_tall.webp',95/155,0]];
function puffs(){}
function sprAt(L,src,ar,x,y,Wd,ang,flip,sd,ay){const fade=explored(x,y)<.45,sr=fade?src.replace('.webp','_f.webp'):src;L.push({y,f(){const im=img(sr);if(!ready(im))return;const [X,Y,kq]=PJ(x,y),w=Wd(),h=w/ar;if(!(kq>0)||!(w>1)||w>W*3||!isFinite(X+Y))return;
 ctx.save();ctx.translate(X,Y);ctx.rotate(ang*Math.PI/180);if(flip)ctx.scale(-1,1);
 if(!fade){ctx.fillStyle='rgba(40,60,30,.12)';ctx.beginPath();ctx.ellipse(w*.04,h*(1-ay)*.4,w*.42,h*.14,0,0,7);ctx.fill()}
 ctx.drawImage(im,-w/2,-h*ay,w,h);ctx.restore()}})}
/* قطعة تنرسم بين نقطتين بالضبط (طرفها اليسار على الأولى واليمين على الثانية) */
function piece(L,S,flip,p,q,yy){const fade=explored((p[0]+q[0])/2,(p[1]+q[1])/2)<.45,sr=fade?S[0].replace('.webp','_f.webp'):S[0],[w,h,lx,ly,rx,ry]=S[1];
 L.push({y:yy,f(){const im=img(sr);if(!ready(im))return;const [X0,Y0,k0]=PJ(p[0],p[1]),[X1,Y1,k1]=PJ(q[0],q[1]);if(!(k0>0&&k1>0))return;
  const v=flip?[rx-lx,ly-ry]:[rx-lx,ry-ly],dl=Math.hypot(X1-X0,Y1-Y0),sc=dl/Math.hypot(v[0],v[1]);if(!(sc>0)||sc*w>W*3)return;
  const r=Math.atan2(Y1-Y0,X1-X0)-Math.atan2(v[1],v[0]);
  ctx.save();ctx.translate(X0,Y0);ctx.rotate(r);ctx.scale(flip?-sc:sc,sc);ctx.drawImage(im,flip?-rx:-lx,flip?-ry:-ly);ctx.restore()}})}
let XCUT=null;
function crossZones(){/* أماكن تقاطع الجروف: نقطع الجرف الأفقي عندها عشان ما يصير شكل X */
 XCUT=new Map();const G=new Map(),key=(x,y)=>((x/6)|0)+','+((y/6)|0);
 WD.lines.forEach((Ln,id)=>{for(const [x,y] of Ln){const k=key(x,y);if(!G.has(k))G.set(k,[]);G.get(k).push([x,y,id])}});
 WD.lines.forEach((Ln,id)=>{const dx=Math.abs(Ln[Ln.length-1][0]-Ln[0][0]),dy=Math.abs(Ln[Ln.length-1][1]-Ln[0][1]);if(dx<dy)return;
  const cut=new Set();Ln.forEach(([x,y],i)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const A=G.get((((x/6)|0)+a)+','+(((y/6)|0)+b));if(A&&A.some(o=>o[2]!==id&&Math.hypot(o[0]-x,o[1]-y)<7))cut.add(i)}});XCUT.set(id,cut)})}
function cliffSprites(L){
 if(!XCUT)crossZones();
 const [xa,xb,ya,yb]=view(16),inV=(x,y)=>x>xa&&x<xb&&y>ya&&y<yb;
 WD.lines.forEach((Ln0,id)=>{const cut=XCUT.get(id);
  /* نقسم الخط عند التقاطعات */
  const runs=[];let cur=[];Ln0.forEach((pt,i)=>{if(cut&&cut.has(i)){if(cur.length>2)runs.push(cur);cur=[]}else cur.push(pt)});if(cur.length>2)runs.push(cur);
  for(const Ln of runs){if(!Ln.some(([x,y])=>inV(x,y)))continue;const s0=Ln[0][0]*7+Ln[0][1]*3|0;
  const cum=[0];for(let i=1;i<Ln.length;i++)cum.push(cum[i-1]+Math.hypot(Ln[i][0]-Ln[i-1][0],Ln[i][1]-Ln[i-1][1]));const tot=cum[cum.length-1];if(tot<8)continue;
  const at=d=>{d=Math.max(0,Math.min(tot,d));let i=1;while(i<cum.length-1&&cum[i]<d)i++;const f=(d-cum[i-1])/Math.max(1e-6,cum[i]-cum[i-1]);return [Ln[i-1][0]+(Ln[i][0]-Ln[i-1][0])*f,Ln[i-1][1]+(Ln[i][1]-Ln[i-1][1])*f]};
  const ang=(p,q)=>{let a=Math.atan2((q[1]-p[1])*CT,q[0]-p[0])*180/Math.PI;return a};
  let d=0,c=0;
  while(d<tot-1.5){const p=at(d),la=at(d+8);c++;let a=ang(p,la);const back=Math.abs(a)>90;let an=back?(a>0?a-180:a+180):an0(a);function an0(x){return x}
   if(Math.abs(an)<=45){/* جرف بالعرض: قطعة تتصل بالقطعة اللي قبلها */
    const first=d<.5,wl=(a,b)=>Math.hypot(b[0]-a[0],(b[1]-a[1])*CT);let best=null,bd=1e9,bf=false;
    const cands=first?[CLE.start]:CLS;
    for(const S of cands)for(const f of [false,true]){const [w,h,lx,ly,rx,ry]=S[1],e=Math.atan2(f?ly-ry:ry-ly,rx-lx)*180/Math.PI,dd=Math.abs(an-e)+hsh(c,s0,60+CLS.indexOf(S))*10;if(dd<bd){bd=dd;best=S;bf=f}}
    const [w,h,lx,ly,rx,ry,th]=best[1],need=Math.hypot(rx-lx,ry-ly)*6.2/th;
    /* طول القطعة ثابت على الأرض (ما يتغيّر مع الزوم) عشان الجروف ما تتحرك */
    let e2=d+1;while(e2<tot){if(wl(p,at(e2))>=need)break;e2+=.4}
    let q=at(Math.min(e2,tot));let S=best,f=bf;
    if(e2>=tot-.5){/* آخر قطعة: طرف مكسور */S=CLE.end;f=false}
    /* إذا ماشي من اليمين لليسار نبدّل الطرفين */
    const pp=back?q:p,qq=back?p:q;if(back&&(S===CLE.end||S===CLE.start))S=S===CLE.end?CLE.start:CLE.end;
    if(inV(p[0],p[1])||inV(q[0],q[1]))piece(L,S,S===CLE.end?true:f,pp,qq,Math.max(p[1],q[1])+.5);
    d=Math.min(e2,tot)-.35}
   else{/* جرف ينزل لتحت: كتل متداخلة */
    const len=Math.min(tot-d,6);
    for(let t=0;t<len;t+=1.7){const u=at(d+t),k2=hsh(c*7+t*3|0,s0,53),S=k2<.6?CKS[1]:CKS[2],fl=hsh(c*7+t*3|0,s0,54)<.5;
     if(inV(u[0],u[1]))sprAt(L,S[0],S[1],u[0]+(hsh(c*7+t*3|0,s0,57)-.5)*.6,u[1],()=>{const [,,kk]=PJ(u[0],u[1]);return (S===CKS[1]?6:7)*cam.s*kk*(.9+k2*.25)},0,fl,0,.7)}
    d+=len}}}});
 for(const o of WD.rp)if(inV(o.x,o.y)&&o.bush!=null&&explored(o.x,o.y)>=.5)spr(L,o,BSH[o.bush],o.f);
 /* قطع صغيرة متناثرة على السحاب */
 for(const o of WD.chunks)if(inV(o.x,o.y)){const q=hsh(o.x*5|0,o.y*5|0,4),S=CKS[Math.floor(q*4)],fl=o.f;
  sprAt(L,S[0],S[1],o.x,o.y,()=>{const [,,kk]=PJ(o.x,o.y);return (S===CKS[3]?2.2:4.2)*o.z*cam.s*kk},0,fl,0,.7);
  if(o.b&&explored(o.x,o.y)>=.5)spr(L,{x:o.x+3,y:o.y+2,z:.8},BSH[o.t%3],!o.f)}
}
/* ١٨ ديسمبر: أيقونات الخريطة الوسطى (تصميمه mi_*) — حجم ثابت تقريباً على الشاشة مثل لعبة الثلج */
let GBW_C=1.3,DSC=1.45,DYO=.116;/* حجم قاعدة الرمل تحت قلاع اللاعبين */const MIH=()=>30*Math.min(1.25,.78+cam.s/9),fh2=()=>MIH()*.7;
function mIcon(X,Y,k,a=1){const im=img('mi_'+k+'.webp?v=1'),h=MIH();if(!ready(im)||a<=0)return h;const w=h*im.naturalWidth/im.naturalHeight;ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(X,Y-1,w*.38,w*.12,0,0,7);ctx.fill();ctx.drawImage(im,X-w/2,Y-h,w,h);ctx.restore();return h}
/* خطوط المعيّنات على الأرض المسطحة (المرحلة الوسطى والبعيدة) */
function dmLines(c,a){if(a<=.02)return;const D=REG,L=[];for(let k=XMIN-MS;k<=2*MS;k+=D){L.push([[XMIN,k-XMIN],[MS,k-MS]]);L.push([[XMIN,XMIN-k],[MS,MS-k]])}
 c.save();c.lineCap='round';for(const [w,col] of [[3.6,`rgba(30,60,50,${.25*a})`],[1.6,`rgba(255,255,255,${.85*a})`]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(const [p,q] of L){c.moveTo(SX(p[0]),SY(p[1]));c.lineTo(SX(q[0]),SY(q[1]))}c.stroke()}c.restore()}
/* ١٨ ديسمبر ١١:٥٠: برا حدود المملكة — ممر غامق، والممالك اللي جنبنا سحاب، وكل حد خط أصفر وأسود ورقم مملكته */
let NFP=null;
function stBorder(c,s,a){const x0=SX(XMIN),y0=SY(0),x1=SX(MS),y1=SY(MS);
 c.save();c.globalAlpha=a;c.beginPath();c.rect(-GW,-GH,GW*3,GH*3);c.rect(x0,y1,x1-x0,y0-y1);c.fillStyle='#141a27';c.fill('evenodd');
 /* الممالك اللي جنبنا: سحاب */
 if(cloud){if(!NFP)NFP=c.createPattern(cloud,'repeat');const kc=Math.max(.4,s*60/512);NFP.setTransform(new DOMMatrix([kc,0,0,kc,SX(0)%(512*kc),SY(0)%(512*kc)]))}
 for(const [i,j] of NBR){const [a0,b0,a1,b1]=kRect(i,j),X0=SX(a0),Y0=SY(b0),X1=SX(a1),Y1=SY(b1);if(X1<-50||X0>GW+50||Y1<-50||Y0>GH+50)continue;
  c.fillStyle='#8ea6c6';c.fillRect(X0,Y0,X1-X0,Y1-Y0);if(NFP){c.fillStyle=NFP;c.globalAlpha=a*.75;c.fillRect(X0,Y0,X1-X0,Y1-Y0);c.globalAlpha=a}}
 const bw=Math.max(7,Math.min(14,s*5)),fs=Math.max(15,Math.min(26,s*9));
 const band=(X0,Y0,X1,Y1)=>{c.lineJoin='miter';c.strokeStyle='#15161a';c.lineWidth=bw;c.strokeRect(X0,Y0,X1-X0,Y1-Y0);c.strokeStyle='#ffcf2e';c.lineWidth=bw*.72;c.setLineDash([bw*1.3,bw*1.3]);c.strokeRect(X0,Y0,X1-X0,Y1-Y0);c.setLineDash([])};
 const tag=(X0,Y0,X1,Y1,n)=>{const tx='المملكة #'+n;c.font=`900 ${fs}px Cairo,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.direction='rtl';const o=-(bw*.5+fs*.9),st=Math.max(220,700/Math.max(.4,s))*s,
  put=(x,y,r)=>{if(x<-200||x>GW+200||y<-200||y>GH+200)return;c.save();c.translate(x,y);c.rotate(r);c.lineWidth=fs*.2;c.strokeStyle='#0c0f16';c.strokeText(tx,0,0);c.fillStyle='#fff';c.fillText(tx,0,0);
   /* سهم أبيض صغير يأشر على المملكة */c.restore()};
  for(let x=X0+st/2;x<X1;x+=st){put(x,Y0-o,0);put(x,Y1+o,0)}for(let y=Y0+st/2;y<Y1;y+=st){put(X0-o,y,-Math.PI/2);put(X1+o,y,-Math.PI/2)}};
 band(x0,y0,x1,y1);tag(x0,y0,x1,y1,KID);
 for(const [i,j,n] of NBR){const [a0,b0,a1,b1]=kRect(i,j),X0=SX(a0),Y0=SY(b0),X1=SX(a1),Y1=SY(b1);if(X1<-300||X0>GW+300||Y1<-300||Y0>GH+300)continue;band(X0,Y0,X1,Y1);tag(X0,Y0,X1,Y1,n)}
 c.restore()}
function objects(L){
 const s=cam.s,[xa,xb,ya,yb]=view(6),det=s>=DETV();
 for(let a=Math.floor(xa/20);a<=Math.floor(xb/20);a++)for(let b=Math.floor(ya/20);b<=Math.floor(yb/20);b++){const B=WD.B.get(a+','+b);if(B)for(const o of B){
  if(TL()&&FAR>=.99&&(o.k==='res'||o.k==='bar'))continue;if(TL()&&FAR>=.99&&o.k==='city'&&!o.real)continue;if(o.k==='res'&&!filt.res)continue;if(o.k==='bar'&&!filt.bar)continue;if(o.k==='bar'&&o.f&&!filt.elite)continue;if(o.k!=='me'&&explored(o.x,o.y)<.5)continue;
  L.push({y:o.y,f(){let [X,Y,k]=PJ(o.x,o.y);X+=shk(o);Y+=shk(o)*.4;const sk=s*k;
   if(o.k==='me'||o.k==='city'){
    const mine=o.k==='me',atg=mine?(window.City&&City.aTag?City.aTag():''):(o.al||''),nm=(palKing(mine?(window.CloudSave&&CloudSave.uid&&CloudSave.uid()):o.uid)?'👑 ملك · ':'')+(atg?'['+String(atg).slice(0,4)+'] ':'')+(mine?P.name:o.nm),myTg=window.City&&City.aTag?City.aTag():'',col=mine||(atg&&atg===myTg)?'#5cc8ff':atg?'#ff6b6b':'#fff',l=mine?lv:o.lv;
    /* مدينتك: من بعيد قلعة، وإذا قرّبت تتحول لسورك وقاعتك ومبانيك */
    const ta=0;/* ١٥ ديسمبر: ميزة تحول القلعة لمدينة مصغّرة انحذفت */
    if(ta>0){const f=sk*9/SNAP.W,R=SNAP.ring,dr=(src,x,y,w,h)=>{const im=img(src);if(ready(im))ctx.drawImage(im,X+x*f,Y+y*f,w*f,h*f)};
     ctx.save();ctx.globalAlpha=ta;dr(R.b,R.x,R.y,R.w,R.h);for(const o of SNAP.blds)dr(o.src,o.x-o.w/2,o.y-o.h,o.w,o.h);dr(R.f,R.fx!=null?R.fx:R.x,R.fy!=null?R.fy:R.y,R.fw||R.w,R.fh||R.h);ctx.restore();
     if(ta>=1){labels.push(()=>plate(X,Y+(R.y+R.h)*f+14,nm,col,l,Math.min(1.05,sk/30)));hits.push({o,x:X,y:Y,r:sk*4});return}}
    const shOn=mine?(window.City&&City.shield&&City.shield()>0):o.sh;
    const f0=mine?mfA(s):cfA(s),fa=Math.min(1,Math.max(0,f0*2-1)),fr=TL()&&!mine?1-fa/* ١٨ ديسمبر: قلاع الناس ما تختفي بين الصورة والأيقونة */:Math.min(1,Math.max(0,1-f0*2));/* قلعتي: تختفي أول، بعدين تطلع الخضراء والدبوس — ما يطلعون فوق بعض */CFA=fa;if(fa>0){const prv=mine&&TL()&&window.CloudSave&&CloudSave.isAdm&&CloudSave.isAdm()/* تجربة القلعة الكرتونية على قلعة المطوّر */,cv2=prv?'fr':mine?(civ&&civ.id)||'fr':o.civ,st=l>=26?4:l>=20?3:l>=10?2:1,skS0=!window.City||prv?null:mine?(City.skinSrc?City.skinSrc():null):(o.sk&&City.skinSrcOf?City.skinSrcOf(o.sk):null),skS=skS0,SRC=skS||(NMAP?`mc_${cv2}${Math.min(3,st)}.webp?v=1`:`mk_${cv2}${st}${st===4?"b":""}.webp`)/* ١٨ ديسمبر: القلاع رجعت للرسم الأول (طلبه) */,im=img(SRC),w=CSZ()*sk*(3.4+Math.min(30,l||1)*.14)*(mine||skS?1.2:1)*(skS?1.4:NMAP?1.5:st===4?(cv2==='vk'?1.26:1.4):1),h=ready(im)?w*im.naturalHeight/im.naturalWidth:w*.85;
     /* ١٨ ديسمبر: القلعة الفرنسية ٤ رجعت للرسم الأول مع الأرض (تصميمه بجيمني) */const GOV=false&&TL()&&!skS&&cv2==='fr'&&st===4,gIm=GOV?img(GNK()>=.5?'mkgn_fr4b.webp?v=1':'mkg_fr4b.webp?v=1'):null,gOK=GOV&&ready(gIm),DW=gOK?w*1.12:w,DH=gOK?DW*gIm.naturalHeight/gIm.naturalWidth:h,DX0=gOK?X-DW*.504:X-w/2,DY0=gOK?Y-w*.65:Y-h*.72,DIM=gOK?gIm:im;
     if(ready(im)){ctx.save();ctx.globalAlpha=fa*(1-ta)*(mine?ME_A:1);if(TL()){/* ١٨ ديسمبر: شلنا قاعدة التراب تحت القلاع عشان ما تبين مرتفعة */if(!gOK&&!(NMAP&&!skS))castleShadow(X,Y+h*.2,w)}if(gOK)ctx.drawImage(DIM,DX0,DY0,DW,DH);else if(!(window.flagCanvas&&flagCanvas(ctx,SRC,X-w/2,Y-h*.72,w,h,performance.now()/1000)))ctx.drawImage(im,X-w/2,Y-h*(NMAP&&!skS?.6:.72),w,h);else FXON=1;if(skS&&mine&&City.skinFx){City.skinFx(ctx,X-w/2,Y-h*.72,w,h,performance.now()/1000);FXON=1}else if(skS&&City.skinFxOf){City.skinFxOf(ctx,o.sk,X-w/2,Y-h*.72,w,h,performance.now()/1000);FXON=1}ctx.restore()}
     {const B=o._bt,bn=o.burn&&o.burn>Date.now()?1:0,ba=B?Math.max(bn,.25+.75*(B.E0-B.E)/Math.max(1,B.E0)):bn;if(ba&&ready(im))burnFx(X,Y,w,h,ba,im)}
     if(shOn){const r=Math.max(w*.68,h*.84);shieldDome(X,Y+h*.2,r)}
     
     if(mine?fa>0:fa>=.5){labels.push(()=>{plate(X,Y+h*.24,nm,col,l,Math.min(1.05,sk/30));if(mine&&shOn)shTag(X,Y+h*.24+Math.min(1.05,sk/30)*30)});hits.push({o,x:X,y:Y-h*.3,r:w*.5})}}
    CFA=1;if(fr>0){const z=Math.min(1.25,.55+s/22)*Math.min(1.3,k),ia=fr*(TL()&&!mine&&!o.real?1-FAR:1);ctx.save();ctx.globalAlpha=ia;rook(X,Y,mine?'#28c25a':'#c9ccd6',z);ctx.restore();CFA=ia;if(shOn)shieldDome(X,Y+4*z,30*z);CFA=1;
     if(mine?fr>0:fa<.5){if(mine)labels.push(()=>{ctx.save();ctx.globalAlpha=ia;pin(X,Y-38*z,Math.min(1.1,.6+s/24));ctx.restore()});
     if(s>=8.5||mine)labels.push(()=>{plate(X,Y+12,nm,col,l,.8);if(mine&&shOn)shTag(X,Y+36)});hits.push({o,x:X,y:Y-12,r:22})}}
   }else if(o.k==='bar'){
    if(det){if(o.dead&&Date.now()<o.dead)return;if(o.m){const fight=MARCHES.some(M=>M.tg===o&&M.ph==='fight'),hh=sk*OSZ()*(2.3+o.m*.45),tt=performance.now()/1000;frameN(DMS[o.m],fight?1:0,Math.floor(tt*(fight?11:7)+((o.x*7+o.y)%8)),X,Y,hh,false,dmLock(o)?.55:1);labels.push(()=>badge(X,Y+sk*OSZ()*.6,o.lv));hits.push({o,x:X,y:Y-hh*.45,r:hh*.5})}else if(o.f){const st=fortSt(o),im=img(TL()?`bfn${st}.webp`:`bf${st}.webp`),FS=[[597,477],[700,662],[700,625]][st-1],w=sk*OSZ()*(3.6+st*.9),h=w*FS[1]/FS[0];if(ready(im))ctx.drawImage(im,X-w/2,Y-h*.72,w,h);barbGroup(o,X,Y+h*.3,sk*OSZ(),k);labels.push(()=>badge(X,Y+h*.42,o.lv));hits.push({o,x:X,y:Y-h*.2,r:w*.45})}else{const sz=sk*OSZ();barbGroup(o,X,Y,sz,k);labels.push(()=>badge(X,Y+sz*.6,o.lv));hits.push({o,x:X,y:Y-sz*.8,r:sz*1.6})}}
    else{if(o.dead&&Date.now()<o.dead)return;const zz=TL()?Math.min(1.1,.42+s/20):Math.min(1.1,.55+s/24);if(TL()){const ia=1-FAR,ih=mIcon(X,Y,o.m?'dark':o.f?'elite':'bar',ia);labels.push(()=>{ctx.save();ctx.globalAlpha=ia;badge(X,Y+6,o.lv,.72,o.f);ctx.restore()});if(ia>.5)hits.push({o,x:X,y:Y-ih*.5,r:Math.max(16,ih*.55)})}else{axe(X,Y,zz);labels.push(()=>badge(X,Y+12*zz,o.lv,.85));hits.push({o,x:X,y:Y-6,r:18})}}
   }else{if(o.dead&&Date.now()<o.dead)return;if(o.dead){o.dead=0;o.amt=o.lv*20000+5000}
    const RI={food:['rs_food.webp',233/360,3.2],wood:['rs_wood.webp',261/360,3],stone:['rs_stone.webp',258/360,2.8],gold:['rs_gold.webp',282/360,2.6]}[o.t];
    if(det){const im=img(TL()?RI[0].replace('rs_','rsn_'):RI[0]),w=sk*RSZ()*RI[2],h=w*RI[1];if(ready(im))ctx.drawImage(im,X-w/2,Y-h*.75,w,h);labels.push(()=>badge(X,Y+h*.3,o.lv));hits.push({o,x:X,y:Y-h*.3,r:w*.45})}
    else if(TL()){const ia=1-FAR,ih=mIcon(X,Y,o.t,ia);labels.push(()=>{ctx.save();ctx.globalAlpha=ia;badge(X,Y+6,o.lv,.72);ctx.restore()});if(ia>.5)hits.push({o,x:X,y:Y-ih*.5,r:Math.max(16,ih*.55)})}
    else{const zz=Math.min(1.1,.55+s/24);resIcon(X,Y,o.t,zz);labels.push(()=>badge(X,Y+12*zz,o.lv,.85));hits.push({o,x:X,y:Y-8,r:18})}
   }}})}}
}
function bubble(x,y,r){const g=ctx.createRadialGradient(x,y,r*.6,x,y,r);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.85,'rgba(235,255,240,.12)');g.addColorStop(1,'rgba(255,255,255,.55)');
 ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2;ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y,r,r*.35,0,0,7);ctx.stroke()}
/* صورة القائد في دائرة ذهبية فوق جيشه (مثل رايز) */
const HFACE={joan:[.5,.17,.16],roland:[.5,.15,.16],diego:[.48,.16,.17],ramon:[.5,.1,.15],batu:[.5,.12,.16],subutai:[.5,.12,.16],othman:[.5,.1,.15],bjorn:[.5,.14,.18],fr:[.5,.3,.3],es:[.5,.3,.3],mn:[.5,.3,.3],ar:[.5,.3,.3],vk:[.5,.3,.3],khawla:[.576,.091,.114],lagertha:[.437,.102,.147],khutulun:[.61,.144,.145],isabella:[.583,.113,.128]};
function hBadge(x,y,h){const im=img(`lead_${h}.webp`),r=22;ctx.save();ctx.beginPath();ctx.arc(x,y,r+4,0,7);ctx.fillStyle='#8a5a12';ctx.fill();ctx.beginPath();ctx.arc(x,y,r+2,0,7);ctx.fillStyle='#ffd54a';ctx.fill();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle='#1d3f72';ctx.fill();ctx.clip();
 if(ready(im)){const [cx,cy,f]=HFACE[h]||[.5,.25,.3],sw=im.width*f*2,sx=im.width*cx-sw/2,sy=Math.max(0,im.height*cy-sw/2);ctx.drawImage(im,sx,sy,sw,sw,x-r,y-r,r*2,r*2)}ctx.restore()}
function plate(x,y,t,col,l,k){ctx.save();ctx.font=`700 ${Math.round(15*k+2)}px Cairo,sans-serif`;ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
 const w=ctx.measureText(t).width+28*k,h=24*k;ctx.fillStyle='rgba(20,28,24,.78)';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w/2+h/2,y-h/2);ctx.lineTo(x+w/2-h/2,y-h/2);ctx.lineTo(x+w/2,y);ctx.lineTo(x+w/2-h/2,y+h/2);ctx.lineTo(x-w/2+h/2,y+h/2);ctx.closePath();ctx.fill();
 ctx.fillStyle=col;ctx.fillText(t,x,y+1);ctx.restore();if(l!=null)badge(x,y+h*.5+9*k,l,k)}
function badge(x,y,n,k=.85,red){ctx.save();const w=26*k,h=17*k;ctx.fillStyle=red?'#e33b3b':'#e9ecef';ctx.strokeStyle=red?'#fff':'#59606b';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w/2+5,y-h/2);ctx.lineTo(x+w/2-5,y-h/2);ctx.lineTo(x+w/2,y);ctx.lineTo(x+w/2-5,y+h/2);ctx.lineTo(x-w/2+5,y+h/2);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle=red?'#fff':'#1d232b';ctx.font=`800 ${Math.round(13*k+1)}px Cairo,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,x,y+1);ctx.restore()}
/* فقاعة الحماية */
function shTag(X,Y){const ms=City.shield(),t=Math.floor(ms/1000),d=Math.floor(t/86400),hh=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),tx='🛡️ '+`${d*24+hh}:${String(m).padStart(2,'0')}`;ctx.save();ctx.font='800 12px Cairo';const w=ctx.measureText(tx).width+16;ctx.fillStyle='rgba(20,70,140,.85)';ctx.beginPath();ctx.roundRect(X-w/2,Y-10,w,20,10);ctx.fill();ctx.fillStyle='#bfe6ff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(tx,X,Y+1);ctx.restore()}
function shieldDome(X,Y,r){/* درع السلام من تصميمه */const im=img('fx_shield.webp');if(!ready(im))return;const t=performance.now()/1000,w=r*2.08,h=w*531/700,ry=r*CT*.62;
 ctx.save();ctx.globalAlpha=(.42+.08*Math.sin(t*2.2))*CFA;ctx.drawImage(im,X-w/2,Y+ry*.95-h*522/531,w,h);ctx.restore()}
function rook(x,y,c,k){if(TL()&&c!=='#28c25a'){const mi=img('mi_city.webp?v=1');if(ready(mi)){const h=40*k,w=h*mi.naturalWidth/mi.naturalHeight;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+2,y,w*.45,w*.14,0,0,7);ctx.fill();ctx.drawImage(mi,x-w/2,y-h*.92,w,h);return}}const im=img(c==='#28c25a'?'rook_g.webp':'rook.webp');if(ready(im)){const h=40*k,w=h*240/380;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x+2,y,w*.55,w*.18,0,0,7);ctx.fill();ctx.drawImage(im,x-w/2,y-h,w,h);return}ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(2,2,15,5,0,0,7);ctx.fill();
 ctx.fillStyle=c;ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-13,0);ctx.lineTo(13,0);ctx.lineTo(10,-6);ctx.lineTo(8,-24);ctx.lineTo(11,-27);ctx.lineTo(11,-36);ctx.lineTo(6,-36);ctx.lineTo(6,-32);ctx.lineTo(2,-32);ctx.lineTo(2,-37);ctx.lineTo(-2,-37);ctx.lineTo(-2,-32);ctx.lineTo(-6,-32);ctx.lineTo(-6,-36);ctx.lineTo(-11,-36);ctx.lineTo(-11,-27);ctx.lineTo(-8,-24);ctx.lineTo(-10,-6);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-7,-24,4,18);ctx.restore()}
/* سهم أخضر على طرف الشاشة يوري اتجاه مدينتك وكم تبعد */
function homeArrow(){if(TL())return homeBubble();const [X,Y,k]=PJ(WD.me.x,WD.me.y),m=46,top=96,bot=H-110;if(k>0&&X>-10&&X<W+10&&Y>40&&Y<H)return;
 const cx=W/2,cy=(top+bot)/2;let dx=X-cx,dy=Y-cy;if(!(k>0)){dx=(WD.me.x-cam.x);dy=(WD.me.y-cam.y)}
 const t=Math.min(Math.abs((W/2-m)/(dx||1e-6)),Math.abs(((bot-top)/2)/(dy||1e-6))),ax=cx+dx*t,ay=cy+dy*t,an=Math.atan2(dy,dx);
 const km=Math.max(1,Math.round(Math.hypot(WD.me.x-cam.x,WD.me.y-cam.y)/4));
 ctx.save();ctx.translate(ax,ay);
 ctx.save();ctx.rotate(an);ctx.fillStyle='#2fbf4a';ctx.beginPath();ctx.moveTo(27,0);ctx.lineTo(15,-9);ctx.lineTo(15,9);ctx.closePath();ctx.fill();ctx.restore();
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(0,2,18,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,18,0,7);ctx.fill();ctx.fillStyle='#35c84f';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.fillRect(-7,-3,14,9);ctx.fillRect(-7,-7,3,4);ctx.fillRect(-1.5,-7,3,4);ctx.fillRect(4,-7,3,4);ctx.fillStyle='#35c84f';ctx.fillRect(-2,1,4,5);
 const tx=km+' كم';ctx.font='700 11px Cairo,Tahoma,sans-serif';const tw=ctx.measureText(tx).width+12;
 ctx.fillStyle='rgba(40,50,60,.78)';ctx.beginPath();ctx.roundRect(-tw/2,21,tw,17,8);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(tx,0,30);
 ctx.restore();hits.push({o:{k:'home'},x:ax,y:ay,r:26})}
function pin(x,y,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#3a1a0a';ctx.beginPath();ctx.moveTo(-9,-14);ctx.lineTo(9,-14);ctx.lineTo(0,4);ctx.closePath();ctx.fill();
 const g=ctx.createRadialGradient(-6,-46,4,0,-36,26);g.addColorStop(0,'#ff6b5a');g.addColorStop(1,'#b3150f');ctx.fillStyle=g;ctx.strokeStyle='#ffcf4d';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-36,24,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='#ffd54a';ctx.strokeStyle='#9a5a08';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-14,-28);ctx.lineTo(-16,-44);ctx.lineTo(-8,-37);ctx.lineTo(0,-48);ctx.lineTo(8,-37);ctx.lineTo(16,-44);ctx.lineTo(14,-28);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
function axe(x,y,k){const im=img('i_axe.webp');if(!ready(im))return;const s=36*k;ctx.drawImage(im,x-s/2,y-s*.9,s,s)}
function resIcon(x,y,t,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(1,1,12,4,0,0,7);ctx.fill();
 ctx.fillStyle='#f4f6f8';ctx.strokeStyle='#8e98a3';ctx.lineWidth=1.5;
 if(t==='food'){ctx.beginPath();ctx.ellipse(0,-14,6,13,0,0,7);ctx.fill();ctx.stroke();for(let i=-8;i<=4;i+=6){ctx.beginPath();ctx.moveTo(-5,-14+i);ctx.lineTo(0,-10+i);ctx.lineTo(5,-14+i);ctx.stroke()}}
 else if(t==='wood'){for(const dy of[0,-9]){ctx.beginPath();ctx.ellipse(0,-6+dy,13,5,-.2,0,7);ctx.fill();ctx.stroke()}ctx.beginPath();ctx.arc(10,-8,4,0,7);ctx.stroke()}
 else if(t==='stone'){ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(-9,-14);ctx.lineTo(0,-20);ctx.lineTo(10,-13);ctx.lineTo(12,0);ctx.closePath();ctx.fill();ctx.stroke()}
 else{ctx.fillStyle='#ffe58a';ctx.strokeStyle='#b8860b';for(const dy of[0,-6,-12]){ctx.beginPath();ctx.ellipse(0,-4+dy,11,4.5,0,0,7);ctx.fill();ctx.stroke()}}
 ctx.restore()}
function fog(s){
 const x0=SX(0),y0=SY(0),w=MS*s;
 if(!fogC||fogC.width!==gcv.width||fogC.height!==gcv.height){fogC=document.createElement('canvas');fogC.width=gcv.width;fogC.height=gcv.height;fx=fogC.getContext('2d')}
 /* الأداء: نرسم بس الجزء الظاهر من خريطة الضباب (كانت تنرسم كاملة مكبّرة آلاف البكسلات كل فريم) */
 const sc=w/300,sx0=Math.max(0,Math.floor(-x0/sc)-2),sy0=Math.max(0,Math.floor(-y0/sc)-2),sx1=Math.min(300,Math.ceil((GW-x0)/sc)+2),sy1=Math.min(300,Math.ceil((GH-y0)/sc)+2);
 FOGON=false;if(x0<=0&&y0<=0&&x0+w>=GW&&y0+w>=GH){let all=true;for(let y=sy0;y<sy1&&all;y++){const r=y*300;for(let x=sx0;x<sx1;x++)if(maskD[r+x]!==255){all=false;break}}if(all)return}
 fx.setTransform(1,0,0,1,0,0);fx.globalCompositeOperation='source-over';fx.clearRect(0,0,fogC.width,fogC.height);fx.setTransform(gd,0,0,gd,0,0);
 const src=cloud,T=512;const p=fx.createPattern(src,'repeat'),k=Math.max(.3,s*34/T);p.setTransform(new DOMMatrix([k,0,0,k,x0%(T*k),y0%(T*k)]));fx.fillStyle=p;fx.fillRect(0,0,GW,GH);
 if(TL()){fx.globalCompositeOperation='source-atop';fx.fillStyle='rgba(55,72,105,.55)';fx.fillRect(0,0,GW,GH)}
 fx.globalCompositeOperation='destination-out';fx.imageSmoothingEnabled=true;if(sx1>sx0&&sy1>sy0)fx.drawImage(mask,sx0,sy0,sx1-sx0,sy1-sy0,x0+sx0*sc,y0+sy0*sc,(sx1-sx0)*sc,(sy1-sy0)*sc);
 gctx.save();gctx.setTransform(1,0,0,1,0,0);gctx.drawImage(fogC,0,0);gctx.restore();FOGON=true;
}
let fogC=null,fx=null,GK='',GM=null;

/* ---------- الواجهة ---------- */
function hud(){
 sideRender();
 const cx=Math.round(cam.x),cy=Math.round(cam.y);const kn=TL()?kAt(cam.x,cam.y):KID;$('mcoord').textContent=`#${kn||KID} X:${DX(cx)} Y:${cy}`;if(TL()){const bn=$('mkban'),bk=$('mback');if(bn){const nb=kn&&kn!==KID;bn.classList.toggle('on',!!nb);if(nb){const h=`<b>المملكة #${kn}</b><small>تنفتح قريباً</small>`;if(bn.innerHTML!==h)bn.innerHTML=h}}if(bk)bk.classList.toggle('on',kn!==KID)}mresUI();
 const s=cam.s;$('mfilter').classList.toggle('on',s<(TL()?8:MID+1));if(TL()){const m=$('map');m.classList.toggle('zm',s<ZN);m.classList.toggle('zf',s<ZF)}$('mmini').classList.toggle('on',s<8);
}
function mini(){
 if(cam.s>=8)return;const m=mmCv.getContext('2d'),k=150/MS,o=MMX();if(mmCv.width!==mmBg.width)mmCv.width=mmBg.width;m.clearRect(0,0,mmCv.width,150);m.drawImage(mmBg,0,0);
 m.strokeStyle='#fff';m.lineWidth=1.5;{const [xa,xb,ya,yb]=view(0);m.strokeRect((xa-o)*k,ya*k,(xb-xa)*k,(yb-ya)*k)}
 m.fillStyle='#3dff7a';m.strokeStyle='#123';m.lineWidth=1;m.beginPath();m.arc((WD.me.x-o)*k,WD.me.y*k,3.2,0,7);m.fill();m.stroke();
}
function resize(){const r=$('map').getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 PP=Math.max(W,H)*(TL()?4:1.15);/* بالطول: منظور أخف (شبه مستوي مثل رايز) عشان القلاع تثبت على الأرض وقت التحريك */const vT=(H/2)*PP/(PP*CT-(H/2)*ST),kT=PP/(PP+vT*ST);GH=Math.ceil(2*vT+60);GW=Math.ceil(W/kT+60);gd=Math.min(1.5,dpr);
 gcv.width=Math.round(GW*gd);gcv.height=Math.round(GH*gd);GK='';Object.assign(gcv.style,{width:GW+'px',height:GH+'px',left:(W-GW)/2+'px',top:(H-GH)/2+'px',transform:`perspective(${PP}px) rotateX(${TILT}rad)`});if(wcv){wcv.width=gcv.width;wcv.height=gcv.height;wcv.style.cssText=gcv.style.cssText}need=true}
const minS=()=>TL()?Math.max(1.6,Math.max(W/(MS-XMIN),H/MS)*1.15)/* ١٨ ديسمبر ١١:٥٠: مثل لعبة الثلج — أقصى تبعيد يبين جزء من الخريطة بس، وتمشي عشان تشوف الباقي */:.55,maxS=()=>TL()?8:44;
function clampCam(){cam.s=Math.max(minS(),Math.min(maxS(),cam.s));if(TL()){const fl=smz((ZN-cam.s)/.8),ex=(MS-XMIN+NG)*fl,ey=(MS+NG)*fl,hx=Math.min((MS-XMIN)/2,W/2/cam.s),hy=Math.min(MS/2,H/2/cam.s*.8);cam.x=Math.max(XMIN-ex+hx,Math.min(MS+ex-hx,cam.x));cam.y=Math.max(-ey+hy,Math.min(MS+ey-hy,cam.y));return}cam.x=Math.max(-20,Math.min(MS+20,cam.x));cam.y=Math.max(-20,Math.min(MS+20,cam.y))}
function zoomAt(f,px,py){if(f>1&&cam.s>=maxS()-.01)return;zIn=0;const [wx,wy]=unPJ(px,py);cam.s*=f;clampCam();const [nx,ny]=unPJ(px,py);cam.x+=wx-nx;cam.y+=wy-ny;clampCam();need=true;closePop()}
let zIn=0;
let fly=null;
function flyTo(x,y,s,ms=900){const a={...cam},t0=performance.now();fly=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;
 const ls=Math.log(a.s)+(Math.log(s)-Math.log(a.s))*e;cam.s=Math.exp(ls);cam.x=a.x+(x-a.x)*e;cam.y=a.y+(y-a.y)*e;need=true;if(k>=1)fly=null}}
let FXON=0;
/* ١٧ ديسمبر (السرعة): لما ما تلمس الشاشة وما فيه جيوش تمشي، الحركات الخفيفة (دخان، أعلام، ماء) تنرسم ٣٠ مرة بالثانية بدل ٦٠ — الجوال يرتاح واللمس يستجيب أسرع. أول ما تلمس يرجع ٦٠ */
let LIN=0,LDR=0;function loop(t){if(!on)return;if(fly)fly(t);const fx=FXON,wf=WVFX;FXON=0;WVFX=0;const act=need||fly||MARCHES.length||SCL.length||t-LIN<900,anim=cam.s>=DETV()||(fx&&cam.s>=CDET)||(wf&&cam.s>=WVMIN);if(act||(anim&&t-LDR>=31)){draw();LDR=t}else{FXON=fx;WVFX=wf}raf=requestAnimationFrame(loop)}

function bind(){
 const pts=new Map();let st=null,moved=false,pinch=null;
 for(const ev of ['pointerdown','pointermove','wheel'])cv.addEventListener(ev,()=>{LIN=performance.now()},{passive:true,capture:true});
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});fly=null;
  if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:cam.s};return}st={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y};moved=false;
  if(TPG&&!TPFX){const r=cv.getBoundingClientRect(),[X,Y,k]=PJ(TPG.x,TPG.y),R=Math.max(40,cam.s*6*k);if(Math.hypot(e.clientX-r.left-X,(e.clientY-r.top-Y)*1.6)<R)st.g=1}});
 cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y),r=cv.getBoundingClientRect();zoomAt(pinch.s*d/pinch.d/cam.s,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);return}
  if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(!moved&&Math.hypot(dx,dy)<7)return;moved=true;closePop();
  if(st.g){const r=cv.getBoundingClientRect(),[wx,wy]=unPJ(e.clientX-r.left,e.clientY-r.top);const nx=snap(wx),ny=snap(wy);if(nx!==TPG.x||ny!==TPG.y)tpSet(wx,wy);return}cam.x=st.cx-dx/cam.s;cam.y=st.cy-dy/(cam.s*CT);clampCam();need=true});
 const up=e=>{pts.delete(e.pointerId);if(pinch){if(pts.size<2)pinch=null;st=null;return}if(st&&!moved)tap(e);st=null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);pinch=null;st=null});
 cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)},{passive:false});
 mmCv.addEventListener('click',e=>{const r=mmCv.getBoundingClientRect();flyTo(MMX()+(e.clientX-r.left)/r.width*(MS-MMX()),(e.clientY-r.top)/r.height*MS,cam.s,600)});
}
function tap(e){
 const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=1e9;
 for(const h of hits){const d=Math.hypot(h.x-x,h.y-y);if(d<h.r&&d<bd){bd=d;best=h}}
 if(TPG&&!TPFX){const [wx,wy]=unPJ(x,y);tpSet(wx,wy);return}
 closePop();if(!best){const [wx,wy]=unPJ(x,y);if(wx>XMIN+2&&wy>2&&wx<MS-2&&wy<MS-2&&explored(wx,wy)<.4)scoutWin(wx,wy,x,y);else if(wx>XMIN+2&&wy>2&&wx<MS-2&&wy<MS-2)landPop(wx,wy,x,y);return}const o=best.o;
 if(o.k==='home'){flyTo(WD.me.x,WD.me.y,Math.max(cam.s,30),900);return}
 if(o.k==='mark'){marksWin();return}
 if(o.k==='me'){leave();return}
 pop(o,best.x,best.y-best.r*.6);
}
const RN={food:'حقل قمح',wood:'غابة خشب',stone:'محجر حجر',gold:'منجم ذهب'};
function pop(o,x,y){
 if(o.k==='atrap'){trapPop(o,x,y);return}
 if(o.k==='pal'){palPop(x,y);return}
 if(o.k==='thr'){thrPop(o.c,x,y);return}
 if(o.k==='twr'){twrPop(o.i,x,y);return}
 if(o.k==='afarm'){const f=o.ref,now=Date.now(),el=$('mpop'),done=f.st==='done',lead=City.aLead&&City.aLead();el.style.width='min(260px,calc(90*var(--vw)))';el.oninput=null;
  const ND=City.NODES[f.t||'food']||City.NODES.food;el.innerHTML=`<div class="mpt"><div><b>${ND[2]} ${ND[0]}</b><small>X:${DX(Math.round(f.x))} Y:${Math.round(f.y)}</small></div></div><div class="mpr"><span>الحالة</span><b>${done?'مكتملة':'تنبني · باقي '+mmss(f.end-now)}</b></div><p class="mrp">نقطة جمع ${RNM[f.t||'food']} لكل أعضاء التحالف</p>`+(done?'<button class="bt gold" data-x="gat">🌾 اجمع</button>':'')+(lead?'<button class="bt red" data-x="del">🧨 اهدم المزرعة</button>':'');
  el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';
  el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='gat'){closePop();gatherWin({k:'res',t:f.t||'food',lv:5,amt:1e8,x:f.x,y:f.y,af:1});return}
   if(!confirm('متأكد تهدم نقطة الجمع؟'))return;Promise.resolve(City.terrDel('afarm',f)).then(m=>{G.toast(m);need=true});closePop()};return}
 if(o.k==='afort'||o.k==='aflag'){const f=o.ref,now=Date.now(),el=$('mpop');el.style.width='min(260px,calc(90*var(--vw)))';el.oninput=null;el.innerHTML=`<div class="mpt"><div><b>${o.k==='afort'?'🏰 حصن التحالف':'🚩 راية التحالف'}</b><small>X:${DX(Math.round(f.x))} Y:${Math.round(f.y)}</small></div></div><div class="mpr"><span>الحالة</span><b>${f.st==='done'?'مكتمل':'ينبني · باقي '+mmss(f.end-now)}</b></div><div class="mpr"><span>الأرض</span><b>نصف قطر ${o.k==='afort'?TR_F:TR_G}</b></div>`+(City.aLead&&City.aLead()?`<button class="bt red" data-x="del">🧨 ${o.k==='afort'?'اهدم الحصن (والرايات كلها)':'اهدم الراية'}</button>`:'');el.classList.add('on');const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';el.onclick=e=>{const b=e.target.closest('[data-x="del"]');if(!b)return;if(!confirm(o.k==='afort'?'متأكد تهدم الحصن؟ الرايات كلها تنهدم معه':'متأكد تهدم الراية؟'))return;Promise.resolve(City.terrDel(o.k,f)).then(m=>{G.toast(m);need=true});closePop()};return}
 const C=o.k==='city'?G.CIVS.find(c=>c.id===o.civ):null;let h='';
 if(o.k==='city'&&o.real)h=`<div class="mpt"><img src="${o.av&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(o.av)?o.av:'ban_'+o.civ+'.webp'}" alt="" ${o.av?'style="border-radius:50%;object-fit:cover"':''}><div><b>👤 ${esc(o.nm)}</b><small>${esc(C.nm)} · قاعة ${o.lv}</small></div></div>${o.al?`<div class="mpr mpal" data-x="aly"><span>التحالف</span><b>[${esc(o.al)}] ${esc(o.an)} ›</b></div>`:''}<div class="mpr"><span>القوة</span><b>${(o.pw|0).toLocaleString('en')}</b></div>${o.sh?'<div class="mpr"><span>🛡️ درع السلام</span><b>محمية</b></div>':''}<div class="mpr"><span>⚔️ الهجوم على اللاعبين</span><b>ينفتح قريب</b></div><div class="mbb"><button class="bt" data-x="spy">🔍 تجسس</button>${(()=>{const M=City.raMe?City.raMe():{};return (M.aid&&M.r>=4&&!o.aid?'<button class="bt gold" data-x="inv">📨 ادعه للتحالف</button>':'')+(M.aid&&o.aid===M.aid?'<button class="bt gold" data-x="trd">🐪 دعم موارد</button>':'')})()}</div>`;
 else if(o.k==='city')h=`<div class="mpt"><img src="ban_${o.civ}.webp" alt=""><div><b>${o.nm}</b><small>${C.nm} · مستوى ${o.lv}</small></div></div><div class="mpr"><span>القوة</span><b>${o.pw.toLocaleString('en')}</b></div>${o.sh?'<div class="mpr"><span>🛡️ درع السلام</span><b>محمية، ما تنهاجم</b></div>':'<div class="mbb"><button class="bt blue" data-x="att">هجوم</button>'+ralBtn()+'<button class="bt" data-x="spy">🔍 تجسس</button></div>'}`;
 else if(o.k==='bar'&&o.m)h=`<div class="mpt"><img src="dmi_${o.m}.webp" alt=""><div><b>${DMN[o.m]}</b><small>مستوى ${o.lv}${o.m===3?' · يحتاج حشد':''}</small></div></div><div class="mpr"><span>القوة</span><b>${barPow(o).toLocaleString('en')}</b></div>${dmLock(o)?`<p class="mrp">🔒 مقفل — اهزم وحش مستوى ${o.lv-1} أول (أعلى مستوى هزمته: ${dmMax()})</p>`:`<div class="mbb">${o.m<3?'<button class="bt blue" data-x="att">هجوم</button>':''}${ralBtn()}<button class="bt" data-x="spy">🔍 تجسس</button></div>${o.m===3&&!ralBtn()?'<p class="mrp">الملعون ما ينهزم إلا بحشد مع تحالفك</p>':''}`}`;
 else if(o.k==='bar'&&TL()){rkBar(o,x,y);return}
 else if(o.k==='bar')h=`<div class="mpt"><img src="${o.f?'bf'+fortSt(o)+'.webp':'barb.webp'}" alt=""><div><b>${o.f?'حصن برابرة':'برابرة'}</b><small>مستوى ${o.lv}${o.f?' · غنائم أكبر':''}</small></div></div><div class="mpr"><span>القوة</span><b>${(barPow(o)).toLocaleString('en')}</b></div><div class="mbb"><button class="bt blue" data-x="att">هجوم</button>${o.f?ralBtn():''}<button class="bt" data-x="spy">🔍 تجسس</button></div>`;
 else h=`<div class="mpt"><img src="rs_${o.t}.webp" alt=""><div><b>${RN[o.t]}</b><small>مستوى ${o.lv}</small></div></div><div class="mpr"><span>الكمية</span><b>${o.amt.toLocaleString('en')}</b></div><button class="bt blue" data-x="gat">جمع</button>`;
 const el=$('mpop');el.classList.remove('rk');el.style.width='';el.oninput=null;el.innerHTML=h+`<div class="mpc">X:${DX(o.x)} Y:${o.y}</div>`;el.classList.add('on');
 const w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(W-w-8,x-w/2))+'px';el.style.top=Math.max(60,y-hh-10)+'px';
 el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='aly'){allyPop(o.aid,parseFloat(el.style.left)+el.offsetWidth/2,parseFloat(el.style.top)+el.offsetHeight);return}if(b.dataset.x==='inv'){b.disabled=true;City.raInvite(o.uid).then(ok=>{if(!ok)b.disabled=false});return}if(b.dataset.x==='trd'){const u=o.uid;leave();setTimeout(()=>City.trade(u),300);return}if(b.dataset.x==='spy'){closePop();spyWin(o);return}if(b.dataset.x==='ral'){closePop();rallyTimeWin(o);return}if(b.dataset.x==='att'&&(o.k==='bar'||o.k==='city')){closePop();attackWin(o);return}if(b.dataset.x==='gat'){closePop();gatherWin(o);return}G.toast(b.dataset.x==='att'?'الهجوم على المدن يجي بعدين':'الجمع يجي في المرحلة الجاية')};
}
/* بطاقة التحالف: بياناته + انضم / اطلب انضمام */
async function allyPop(aid,x,y){if(!aid||!City.raInfo)return;const el=$('mpop');el.style.width='min(280px,calc(90*var(--vw)))';el.innerHTML='<div class="mpr"><span>جاري التحميل…</span></div>';
 const a=await City.raInfo(aid);if(!a){el.innerHTML='<div class="mpr"><span>التحالف مو موجود</span></div>';return}
 const M=City.raMe(),md=a.mode||(a.open?'open':'req'),f=n=>(n|0).toLocaleString('en'),meL=(City.thLv&&City.thLv())|0,meP=(City.power&&City.power())|0;
 const cond=md==='open'?'🔓 مفتوح للكل':md==='req'?'🔐 بطلب وموافقة القائد':'📋 بشروط: '+[a.mlv?'قاعة '+a.mlv+'+':'',a.mpw?'قوة '+f(a.mpw)+'+':''].filter(Boolean).join(' · ');
 const ok=md!=='cond'||(meL>=(a.mlv|0)&&meP>=(a.mpw|0));
 const btn=M.aid===aid?'<div class="mpr"><span>✅ هذا تحالفك</span></div>':M.has?'<div class="mpr"><span>أنت داخل تحالف ثاني</span></div>':a.mine?'<div class="mpr"><span>✉️ طلبك ينتظر موافقة القائد</span></div>':!ok?'<div class="mpr"><span>❌ ما تنطبق عليك الشروط</span></div>':`<button class="bt blue" data-y="join">${md==='req'?'✉️ اطلب انضمام':'🤝 انضم'}</button>`;
 el.innerHTML=`<div class="mpt"><div><b>🛡️ [${esc(a.tg)}] ${esc(a.nm)}</b><small>👑 القائد: ${esc(a.ldr||'…')}</small></div></div><div class="mpr"><span>👥 الأعضاء</span><b>${a.n|0}</b></div><div class="mpr"><span>⚔️ القوة</span><b>${f(a.pw)}</b></div><div class="mpr"><span>الانضمام</span><b>${cond}</b></div>${a.ds?`<div class="mpr"><span>${esc(a.ds)}</span></div>`:''}${btn}`;
 el.classList.add('on');const w=el.offsetWidth;el.style.left=Math.max(8,Math.min(W-w-8,(x||W/2)-w/2))+'px';
 el.onclick=async e=>{const b=e.target.closest('[data-y="join"]');if(!b)return;b.disabled=true;const j=await City.raJoin(aid);if(j)closePop();else b.disabled=false}}
/* ===== الرسائل: تقارير المعارك ===== */
function mailBadge(){const b=$('mmb');if(!b||!City.reports)return;const n=City.reports().filter(r=>!r.read).length;b.textContent=n||'';b.style.display=n?'':'none'}
function mailWin(){const R=City.reports?City.reports():[],NM={inf:'المشاة',arc:'الرماة',cav:'الفرسان',sie:'المجانيق'},el=$('mpop'),sum=o=>Object.values(o||{}).reduce((a,b)=>a+b,0),f=n=>(n||0).toLocaleString('en');
 const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'الحين':m<60?`قبل ${m} دقيقة`:`قبل ${Math.round(m/60)} ساعة`};
 el.style.width='min(360px,calc(92*var(--vw)))';el.innerHTML=`<div class="mpt"><div><b>✉️ الرسائل</b><small>تقارير المعارك والجمع</small></div></div><div class="mlist">`+(R.length?R.map(r=>r.kind==='gat'?`<div class="mrep w"><div class="mrh"><b>${RIC[r.t]} تقرير جمع من ${RN[r.t]} مستوى ${r.lv}</b><small>${ago(r.at)} · X:${DX(r.x)} Y:${r.y}</small></div><div class="mrg"><span>جيشك</span><b>${f(sum(r.sent))}</b><span>جمعت</span><b>${RIC[r.t]} ${f(r.loot[r.t])} ${RNM[r.t]}</b></div></div>`:`<div class="mrep ${r.win?'w':'l'}"><div class="mrh"><b>${r.def?(r.win?'🛡️ صدّيتوا الهجوم عن ':'💀 سقط الدفاع عن ')+r.nm+' · ضد '+r.en:(r.ral?'🚩 حشد · ':'')+(r.win?'⚔️ انتصار':'💀 هزيمة')+' على '+(r.kind==='city'?'مدينة '+r.nm:r.ral?'حصن برابرة':'برابرة')+' مستوى '+r.lv}</b><small>${ago(r.at)} · X:${DX(r.x)} Y:${r.y}</small></div>
  ${r.e0!=null?(()=>{const s0=sum(r.sent),lw=sum(r.wounded),ld=sum(r.died),pc=v=>Math.max(0,Math.min(100,v/(s0||1)*100)).toFixed(1),ek=r.e0-r.e1;return `<div class="mvs"><div class="mvp"><span class="hx"><img src="lf_${r.mf}.webp" alt=""></span><b>${(City.name&&City.name())||''}</b><small>${f(s0-lw-ld)} / ${f(s0)}</small><div class="mbar"><i style="width:${pc(s0-lw-ld)}%"></i><u style="width:${pc(lw)}%"></u><s style="width:${pc(ld)}%"></s></div></div><div class="mvx">VS</div><div class="mvp e"><span class="hx"><img src="${r.ef}" alt=""></span><b>${r.en}</b><small>${f(r.e1)} / ${f(r.e0)}</small><div class="mbar"><i style="width:${(r.e1/(r.e0||1)*100).toFixed(1)}%"></i></div></div></div><div class="mtl"><span>⏱ مدة المعركة ${r.dur} ثانية</span><span>قتلت ${f(ek)} · خسرت ${f(lw+ld)}</span></div>`})():''}
  <div class="mrg"><span>جيشك</span><b>${f(sum(r.sent))}</b><span>قوتك</span><b>${f(r.ap)}</b><span>قوتهم</span><b>${f(r.bp)}</b><span>قتلت</span><b>${f(r.e0!=null?r.e0-r.e1:r.kills)} ${r.kind==='city'?'جندي':'برابرة'}</b><span>جرحى للمستشفى</span><b>${f(sum(r.wounded)-sum(r.dead))}</b><span>ماتوا (المستشفى مليان)</span><b>${f(sum(r.dead))}</b>${r.win?`<span>الغنائم</span><b>🌾 ${f(r.loot.food)} · 🪵 ${f(r.loot.wood)}${r.loot.stone?` · 🪨 ${f(r.loot.stone)} · 🪙 ${f(r.loot.gold)}`:''}</b>`:''}</div>
  <div class="mrs">${Object.keys(r.sent).map(u=>`${NM[u]} ${f(r.sent[u])}${r.wounded[u]?` <i>(-${f(r.wounded[u])})</i>`:''}`).join(' · ')}</div></div>`).join(''):'<div class="mpr"><span>ما فيه تقارير للحين</span></div>')+`</div>`;
 el.classList.add('on');el.style.left=Math.max(8,(W-el.offsetWidth)/2)+'px';el.style.top='70px';el.onclick=null;el.oninput=null;if(City.markRead)City.markRead();mailBadge()}
function closePop(){const el=$('mpop');if(el)el.classList.remove('on','rk')}

function ui(){
 const root=$('map');
 root.innerHTML=`<svg width="0" height="0" style="position:absolute"><filter id="wvn" color-interpolation-filters="sRGB"><feColorMatrix id="wvnm" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/></filter></svg><canvas id="mgcv"></canvas><canvas id="mwcv"></canvas><div class="msky"></div><div id="mnight"></div><canvas id="mcv"></canvas>
 <div class="mtop"><button class="mco" id="mco"><span id="mcoord"></span><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M15 15l6 6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg></button><button class="mco mfr" id="mfr" aria-label="بحث عن صديق">👤🔍</button></div>
 ${TL()?'<div class="mres" id="mres"></div><button class="mco mstar" id="mstar" aria-label="المفضلة">⭐</button><button class="mbtn world" id="mworldb" aria-label="خريطة العالم">🌍</button>':''}
 <div class="mmini" id="mmini"><canvas id="mmcv" width="150" height="150"></canvas></div>
 <div class="mfilter on" id="mfilter"><button class="mfh" id="mfh"><span>تصفية</span><b id="mfa">▲</b></button><div class="mfb" id="mfb">
  ${[['ally','تحالف'],['exp','اكتشاف'],['res','موارد'],['mark','علامات'],['bar','معقل بربري'],...(TL()?[['elite','النخبة']]:[])].map(([k,n])=>`<label class="mfc"><input type="checkbox" data-f="${k}" ${filt[k]?'checked':''}><i></i>${n}</label>`).join('')}
  <div class="mleg"><span><em style="--c:#c34bd6"></em>القائد</span><span><em style="--c:#2f86e8"></em>حليف</span><span><em style="--c:#28c25a"></em>قلعتي</span></div></div></div>
 <button class="mbtn home" id="mhome" aria-label="قلعتي"><img class="bti" src="bt_search.webp" alt=""></button>
 <button class="mbtn city" id="mcity" aria-label="المدينة"><img class="bti" src="bt_city.webp" alt=""></button>
 <button class="mbtn mail" id="mmail" aria-label="الرسائل"><img class="bti" src="bt_mail.webp" alt=""><i id="mmb"></i></button>
 <button class="mral" id="mral"></button>${TL()?'<div class="mkban" id="mkban"></div><button class="mback" id="mback"><span>↩</span> مدينتي</button>':''}
 <div class="mpop" id="mpop"></div><div id="mside"></div>
 <div class="mgo" id="mfs"><div class="mgb mfsb"><b>🔍 بحث عن صديق</b><div class="mfsr"><input id="mfn" maxlength="24" placeholder="اسم الحاكم" autocomplete="off"><button class="bt blue" id="mfk">بحث</button></div>
  <div id="mfres"></div><div class="mfsr"><label>X <input id="mfx" type="number" inputmode="numeric" min="0" max="${MS-XMIN}"></label><label>Y <input id="mfy" type="number" inputmode="numeric" min="0" max="${MS}"></label><button class="bt blue" id="mfg">روح</button></div>
  <div class="btns"><button class="bt gold" id="mfc">إغلاق</button></div></div></div>
 <div class="mgo" id="mbs"><div class="mgb mbsb"><b>🔍 بحث بالخريطة</b><div class="mbst" id="mbst">${[['bar','برابرة','barb.webp'],['elite','حصن','bf1.webp'],['food','طعام','rs_food.webp'],['wood','خشب','rs_wood.webp'],['stone','حجر','rs_stone.webp'],['gold','ذهب','rs_gold.webp']].map(([k,n,i])=>`<button data-t="${k}"><img src="${i}" alt="">${n}</button>`).join('')}</div>
  <div class="mbsl"><button class="bt" id="mbsm">−</button><div><small>المستوى</small><b id="mbsv">1</b></div><button class="bt" id="mbsp">+</button></div><input type="range" id="mbsr" min="1" max="25" value="1">
  <p class="mrp" id="mbsn"></p><div class="btns"><button class="bt gold" id="mbsc">إغلاق</button><button class="bt blue" id="mbsk">بحث</button></div></div></div>
 <div class="mgo" id="mgo"><div class="mgb"><b>انتقل إلى</b><label>X <input id="mgx" type="number" inputmode="numeric" min="0" max="${MS-XMIN}"></label><label>Y <input id="mgy" type="number" inputmode="numeric" min="0" max="${MS}"></label><div class="btns"><button class="bt gold" id="mgc">إلغاء</button><button class="bt blue" id="mgk">انتقل</button></div></div></div>`;
 cv=$('mcv');ctx=cv.getContext('2d');
 /* ١٦ ديسمبر: الليل على الخريطة مع وقت الجوال (وضع المطوّر) — طبقة كحلية فوق الأرض والماء، والقلاع تغمق شوي */
 {const nt=()=>{const el=$('mnight');if(!el||!cv)return;const k=TL()&&window.NIGHTK?NIGHTK():0;el.style.opacity='0';const wm=document.getElementById('wvnm');if(wm)wm.setAttribute('values',`${(1-.74*k).toFixed(3)} 0 0 0 0 0 ${(1-.53*k).toFixed(3)} 0 0 0 0 0 ${(1-.22*k).toFixed(3)} 0 0 0 0 0 1 0`);{const g=$('mgcv');if(g)g.style.filter=''}{const g=$('mwcv');if(g)g.style.filter=''}if(k>0&&window.__gk!==k){window.__gk=k;if(typeof gmDirty!=='undefined')gmDirty=1}cv.style.filter=k>0?`brightness(${(1-.2*k).toFixed(3)}) saturate(${(1-.2*k).toFixed(3)})`:''};nt();clearInterval(window.__nt);window.__nt=setInterval(nt,60000)}gcv=$('mgcv');gctx=gcv.getContext('2d');$('mside').addEventListener('click',sideClick);wcv=$('mwcv');wctx=wcv.getContext('2d');mmCv=$('mmcv');
 if(TL()){filt.mark=true;$('mstar').onclick=marksWin;$('mworldb').onclick=worldWin;const s0=$('mstar'),mt=document.querySelector('#map .mtop');if(mt&&s0)mt.appendChild(s0)}
 $('mcity').onclick=leave;if($('mback'))$('mback').onclick=()=>flyTo(WD.me.x,WD.me.y,Math.max(cam.s,2.4));$('mral').onclick=rallyInfo;$('mmail').onclick=mailWin;mailBadge();$('mhome').onclick=()=>bsOpen();
 /* البحث بالخريطة: نوع (برابرة/حصن/موارد) + مستوى، ويودّيك لأقرب واحد، وكل ضغطة بحث تجيب اللي بعده */
 const BS={t:'bar',lv:1,seen:new Set()},bsMax=t=>t==='dm'?30:t==='bar'?25:t==='elite'?25:4;
 const bsUI=()=>{for(const b of $('mbst').children)b.classList.toggle('on',b.dataset.t===BS.t);const m=bsMax(BS.t);BS.lv=Math.max(1,Math.min(m,BS.lv));$('mbsr').max=m;$('mbsr').value=BS.lv;$('mbsv').textContent=BS.lv;$('mbsn').textContent=BS.t==='dm'?(BS.lv>dmMax()+1?`🔒 مقفل — أعلى مستوى هزمته ${dmMax()}`:`${DMN[dmT(BS.lv)]} · قوته ${dmPow(BS.lv).toLocaleString('en')}${BS.lv>20?' · حشد':''}`):''};
 const bsList=()=>BS.t==='dm'?WD.bars.filter(o=>o.m&&!(o.dead&&Date.now()<o.dead)&&o.lv===BS.lv):BS.t==='bar'?WD.bars.filter(o=>!(o.dead&&Date.now()<o.dead)&&!o.m&&!o.f&&o.lv===BS.lv):BS.t==='elite'?WD.bars.filter(o=>!o.dead&&o.f&&o.lv===BS.lv):WD.res.filter(o=>o.t===BS.t&&o.lv===BS.lv&&!(o.amt<=0));
 window.bsOpen=()=>{if(TL()&&window.rkSearch)return rkSearch();BS.seen.clear();bsUI();$('mbs').classList.add('on')};
 $('mbst').onclick=e=>{const b=e.target.closest('button');if(!b)return;BS.t=b.dataset.t;BS.seen.clear();bsUI()};
 $('mbsm').onclick=()=>{BS.lv--;BS.seen.clear();bsUI()};$('mbsp').onclick=()=>{BS.lv++;BS.seen.clear();bsUI()};$('mbsr').oninput=e=>{BS.lv=+e.target.value;BS.seen.clear();bsUI()};
 $('mbsc').onclick=()=>$('mbs').classList.remove('on');
 $('mbsk').onclick=()=>{const L=bsList();if(!L.length){$('mbsn').textContent='ما لقيت شي بهالمستوى، جرّب مستوى ثاني';return}
  const cx=WD.me.x,cy=WD.me.y;let best=null,bd=1e9;for(const o of L){const k=Math.round(o.x)+','+Math.round(o.y);if(BS.seen.has(k))continue;const d=Math.hypot(o.x-cx,o.y-cy);if(d<bd){bd=d;best=o}}
  if(!best){BS.seen.clear();return $('mbsk').onclick()}BS.seen.add(Math.round(best.x)+','+Math.round(best.y));
  $('mbs').classList.remove('on');flyTo(best.x,best.y,Math.max(cam.s,30));setTimeout(()=>{const [X,Y]=PJ(best.x,best.y);pop(best,X,Y-20)},950)};

 /* بحث مثل رايز (وضع المطوّر): شريط تحت فيه ٥ أنواع + لوحة المستوى وزر بحث */
 const RKS=[['bar','برابرة','ui5_sr_bar.webp','اهزم البرابرة واحصل على مكافآت'],['food','مزرعة','ui5_sr_food.webp','ابحث عن مزرعة واجمع منها الطعام'],['wood','مستودع أخشاب','ui5_sr_wood.webp','ابحث عن مستودع أخشاب واجمع منه'],['stone','منجم أحجار','ui5_sr_stone.webp','ابحث عن منجم أحجار واجمع منه'],['gold','منجم ذهب','ui5_sr_gold.webp','ابحث عن منجم ذهب واجمع منه']];
 const rksGo=()=>{const L=bsList();if(!L.length){G.toast('ما لقيت شي بهالمستوى، جرّب مستوى ثاني');const m=document.querySelector('#rks .rks-mx');if(m)m.textContent='ما لقيت شي بهالمستوى قريب منك، جرّب مستوى ثاني';return}
  const cx=WD.me.x,cy=WD.me.y;let best=null,bd=1e9;for(const o of L){const k=Math.round(o.x)+','+Math.round(o.y);if(BS.seen.has(k))continue;const d=Math.hypot(o.x-cx,o.y-cy);if(d<bd){bd=d;best=o}}
  if(!best){BS.seen.clear();return rksGo()}BS.seen.add(Math.round(best.x)+','+Math.round(best.y));
  rksClose();flyTo(best.x,best.y,TL()?Math.min(maxS(),Math.max(cam.s,6)):Math.max(cam.s,30));setTimeout(()=>{const [X,Y]=PJ(best.x,best.y);pop(best,X,Y-20)},950)};
 const rksClose=()=>{const w=$('rks');if(w)w.remove()};
 const rksUI=()=>{const w=$('rks');if(!w)return;const m=bsMax(BS.t);BS.lv=Math.max(1,Math.min(m,BS.lv));const T=RKS.find(r=>r[0]===BS.t)||RKS[0];
  w.querySelector('.rks-t').textContent=T[3];w.querySelector('.rks-v').textContent=BS.lv;w.querySelector('.rks-mx').textContent=BS.t==='bar'?`الحد الأقصى للمستوى ${Math.min(25,barMx()+1)} برابرة يُمكن مهاجمته.`:`المستويات من ١ لين ${m}`;
  const r=w.querySelector('input');r.max=m;r.value=BS.lv;r.style.setProperty('--p',(m>1?(BS.lv-1)/(m-1)*100:100)+'%');
  for(const b of w.querySelectorAll('.rks-i'))b.classList.toggle('on',b.dataset.t===BS.t);requestAnimationFrame(()=>{const t=w.querySelector('.u3tri'),p=w.querySelector('.u3s'),b=w.querySelector('.rks-i.on');if(t&&p&&b){const R=p.getBoundingClientRect(),B=b.getBoundingClientRect();t.style.left=Math.max(10,Math.min(R.width-10,B.left+B.width/2-R.left))+'px'}})};
 window.rkSearch=()=>{rksClose();if(!['bar','food','wood','stone','gold'].includes(BS.t))BS.t='bar';BS.seen.clear();
  const w=document.createElement('div');w.id='rks';
  w.innerHTML=`<div class="rks-bg" data-r="x"></div><button class="u3back" data-r="x" aria-label="رجوع"></button><div class="u3w u3s">${(P_=>`<b class="u3 rks-t" style="${P_(92,118,1740,408)}"></b><div class="u3 rks-lv" style="${P_(300,418,1540,524)}">المستوى: <span class="rks-v">1</span></div><button class="u3 u3pm" data-r="m" style="${P_(104,568,261,693)}" aria-label="أقل"></button><div class="u3 u3sl" style="${P_(323,566,1501,686)}"><input type="range" min="1" max="25" value="1"></div><button class="u3 u3pm" data-r="p" style="${P_(1577,561,1736,693)}" aria-label="أكثر"></button><small class="u3 rks-mx" style="${P_(150,722,1690,845)}"></small><button class="u3 u3btn" data-r="go" style="${P_(568,849,1280,1123)}">بحث</button><i class="u3tri"></i>`)(U3(1838,1257))}</div><div class="rks-bar">${RKS.map(([k,n,i])=>`<button class="rks-i" data-t="${k}"><span><img src="${i}" alt=""></span><em>${n}</em></button>`).join('')}</div>`;
  $('map').appendChild(w);rksUI();
  w.querySelector('input').oninput=e=>{BS.lv=+e.target.value;BS.seen.clear();rksUI()};
  w.onclick=e=>{const b=e.target.closest('[data-r],[data-t]');if(!b)return;if(b.dataset.t){BS.t=b.dataset.t;BS.seen.clear();rksUI();return}
   const r=b.dataset.r;if(r==='x')rksClose();else if(r==='m'){BS.lv--;BS.seen.clear();rksUI()}else if(r==='p'){BS.lv++;BS.seen.clear();rksUI()}else if(r==='go')rksGo()}};
 $('mfh').onclick=()=>{fpOpen=!fpOpen;$('mfb').style.display=fpOpen?'':'none';$('mfa').textContent=fpOpen?'▲':'▼'};
 $('mfb').onchange=e=>{const f=e.target.dataset.f;if(f){filt[f]=e.target.checked;need=true}};
 $('mco').onclick=()=>{$('mgx').value=DX(cam.x);$('mgy').value=Math.round(cam.y);$('mgo').classList.add('on')};
 $('mgc').onclick=()=>$('mgo').classList.remove('on');
 /* البحث عن صديق: بالاسم (الأسماء ما تتكرر) أو بالإحداثيات، وتقدر تروح له أو تنقل مدينتك جنبه */
 $('mfr').onclick=()=>{$('mfs').classList.add('on');$('mfres').innerHTML='';$('mfx').value='';$('mfy').value=''};
 $('mfc').onclick=()=>$('mfs').classList.remove('on');
 $('mfg').onclick=()=>{const x=+$('mfx').value+(TL()?XMIN:0),y=+$('mfy').value;if(!(x>=XMIN&&y>=0&&x<=MS&&y<=MS))return G.toast('اكتب X و Y صح (X ٠–'+(MS-XMIN)+'، Y ٠–'+MS+')');$('mfs').classList.remove('on');flyTo(x,y,Math.max(cam.s,20))};
 const fsearch=async()=>{const v=($('mfn').value||'').trim(),R=$('mfres');if(v.length<2)return G.toast('اكتب الاسم');R.innerHTML='<p class="mrp">جاري البحث…</p>';
  try{const db=firebase.firestore(),k=window.CloudSave&&CloudSave.norm?CloudSave.norm(v):v;const n=await db.collection('names').doc(k).get();
   if(!n.exists){R.innerHTML='<p class="mrp">ما لقيت حاكم بهالاسم ❌</p>';return}const uid=n.data().uid,me=CloudSave.uid&&CloudSave.uid();
   const ps=await db.collection('pub').doc(uid).get(),p=ps.exists?ps.data():null;if(!p||!(p.x&&p.x>XMIN)){R.innerHTML='<p class="mrp">الحاكم موجود بس ما له مكان بالخريطة للحين</p>';return}
   const C=(G.CIVS||[]).find(c=>c.id===p.civ)||{nm:''};
   R.innerHTML=`<div class="mfcard"><img src="${p.av&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p.av)?p.av:'ban_'+esc(p.civ||'ar')+'.webp'}" alt="" ${p.av?'style="border-radius:50%;object-fit:cover"':''}><div><b>${esc(p.nm||v)}</b>${p.aid?`<small class="mpal" data-fa="${esc(p.aid)}">🛡️ [${esc(p.al)}] ${esc(p.an||'')} ›</small>`:'<small>بدون تحالف</small>'}<small>${esc(C.nm)} · قاعة ${p.th|0||1} · قوة ${(p.pw|0).toLocaleString('en')}</small><small>📍 X:${DX(Math.round(p.x))} Y:${Math.round(p.y)}</small></div></div>
    <div class="btns"><button class="bt blue" data-fg="${p.x},${p.y}">👁️ روح له</button>${(()=>{const M=City.raMe?City.raMe():{};return uid!==me&&M.aid&&M.r>=4&&!p.aid?`<button class="bt" data-fi="${uid}">📨 ادعه</button>`:''})()}${uid===me?'':`<button class="bt gold" data-ft="${p.x},${p.y}">🤝 انقل جنبه <small>${(INV.tpA|0)>0?'(عندك '+(INV.tpA|0)+')':TP_PRICE.adv.toLocaleString('en')+' 💎'}</small></button>`}</div>`;
   R.onclick=async e=>{const g=e.target.closest('[data-fg]'),t=e.target.closest('[data-ft]'),fa=e.target.closest('[data-fa]'),fi=e.target.closest('[data-fi]');
    if(fa){$('mfs').classList.remove('on');allyPop(fa.dataset.fa,W/2,120);return}if(fi){fi.disabled=true;City.raInvite(fi.dataset.fi);return}
    if(g){const [x,y]=g.dataset.fg.split(',').map(Number);$('mfs').classList.remove('on');flyTo(x,y,Math.max(cam.s,20))}
    if(t){t.disabled=true;const [x,y]=t.dataset.ft.split(',').map(Number);const ok=await tele('near',x,y);if(ok)$('mfs').classList.remove('on');else t.disabled=false}}}
  catch(e){R.innerHTML='<p class="mrp">ما قدرت أبحث، تأكد من الاتصال</p>'}};
 $('mfk').onclick=fsearch;$('mfn').onkeydown=e=>{if(e.key==='Enter')fsearch()};
 $('mgk').onclick=()=>{const x=+$('mgx').value+(TL()?XMIN:0),y=+$('mgy').value;$('mgo').classList.remove('on');if(x>=XMIN&&y>=0&&x<=MS&&y<=MS)flyTo(x,y,Math.max(cam.s,20))};
 addEventListener('resize',()=>{if(on)resize()});
 bind();
}
function leave(){if(!on)return;try{evPause()}catch(e){}closePop();SIDE.pick=null;SIDE.open=false;TPG=null;tpBar();on=false;cancelAnimationFrame(raf);G.show('city');window.City.back&&window.City.back()}

let SNAP=null;
function open(c,level,ringPx){
 civ=c;lv=level||1;SNAP=window.City&&City.snapshot?City.snapshot():null;if(SNAP){img(SNAP.ring.b);img(SNAP.ring.f);SNAP.blds.forEach(o=>img(o.src))}
 if(!P){P=loadMap();if(!P){const r=rng(Date.now()&0xffff);let hx=0,hy=0;/* ١٦ ديسمبر: ما فيه مناطق حضارات — اللاعب الجديد بأي مكان فاضي بالخريطة (السيرفر يحدد المكان النهائي) */for(let t=0;t<200;t++){hx=Math.round(60+r()*(MS-120));hy=Math.round(60+r()*(MS-120));if(Math.hypot(hx-PALX,hy-PALY)>130&&!(TL()&&GMON&&GTON===2?gmBox(hx,hy):lmHit(hx,hy,8)))break}P={w2:1,w3:1,w4:1,w5:1,w6:1,w7:1,home:[hx,hy],name:'الحاكم'+(238480000+Math.floor(r()*9999)),exp:[[hx-34,hy-24,hx+30,hy+16],[hx-6,hy+16,hx+30,hy+30],[hx-34,hy-34,hx-10,hy-24]]};saveMap()}}
 if(window.City&&City.name){P.name=City.name();saveMap()}
 if(!WD){build()}
 realSync().then(ch=>{if(ch&&on&&!MARCHES.length){WD=null;build();cam.x=WD.me.x;cam.y=WD.me.y;need=true}else if(ch)WD=null});
 if(!cv){fpOpen=innerHeight>=560;ui();$('mfb').style.display=fpOpen?'':'none';$('mfa').textContent=fpOpen?'▲':'▼'}
 G.show('map');resize();rallyRestore();rallyTick();
 cam.x=WD.me.x;cam.y=WD.me.y;cam.s=TL()?Math.min(58,maxS()*1.5):58;need=true;flyTo(WD.me.x,WD.me.y,TL()?Math.min(maxS(),5.5):Math.max(30,Math.min(44,W/10)),700);on=true;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
 ['ground3.webp','b_th.webp','barb.webp','rs_food.webp','rs_wood.webp','rs_stone.webp','rs_gold.webp','rdg1.webp','rdg2.webp','rdg3.webp','msa1.webp','msa2.webp','msa3.webp','msa4.webp','bush1.webp','bush2.webp','bush3.webp','rook.webp','rook_g.webp','t3_big.webp','t3_tall.webp','t3_mul.webp','rk_col.webp'].forEach(img);
}
/* النقل: adv متقدم (تختار المكان) أو rnd عشوائي — يستهلك أداة، ولو ما عندك يندفع بالجواهر */
/* مؤثرات النقل (كلها من تصميمه): دوامة تبلع القلعة، الكاميرا تنتقل، عمود نور ينزل والقلعة تطلع، وحلقة غبار */
function tpFx(nx,ny){const o={x:WD.me.x,y:WD.me.y};TPFX={t0:performance.now(),o,n:{x:nx,y:ny},moved:0};need=true;['fx_tp_swirl.webp','fx_tp_beam.webp'].forEach(img);flyTo(nx,ny,cam.s,900)}
function tpFxStep(){const F=TPFX;if(!F)return;const t=performance.now()-F.t0;need=true;
 if(t<1100)ME_A=Math.max(0,1-Math.max(0,t-300)/700);
 if(!F.moved&&t>=1100){F.moved=1;ME_A=0;setHome(F.n.x,F.n.y);WD=null;build()}
 if(F.moved)ME_A=Math.min(1,Math.max(0,(t-2300)/500));
 if(t>3600){TPFX=null;ME_A=1}}
function tpFxDraw(){const F=TPFX;if(!F)return;const t=performance.now()-F.t0,sz=Math.max(40,cam.s*9);ctx.save();ctx.globalCompositeOperation='lighter';
 if(t<1300){const im=img('fx_tp_swirl.webp');if(ready(im)){const [X,Y,k]=PJ(F.o.x,F.o.y),q=t/1300,a=q<.2?q/.2:q>.75?(1-q)/.25:1,r=sz*k*(.4+q*.9);ctx.globalAlpha=a;ctx.translate(X,Y-r*.15);ctx.scale(1,.6);ctx.rotate(t/180);ctx.drawImage(im,-r,-r,r*2,r*2)}}
 ctx.restore();ctx.save();ctx.globalCompositeOperation='lighter';
 if(F.moved&&t>1800&&t<3200){const im=img('fx_tp_beam.webp');if(ready(im)){const [X,Y,k]=PJ(F.n.x,F.n.y),q=(t-1800)/1400,a=q<.2?q/.2:q>.6?Math.max(0,(1-q)/.4):1,w=sz*k*.8,h=Math.min(Y+w*.2,H*.9),drop=Math.min(1,q/.25);ctx.globalAlpha=a;ctx.drawImage(im,X-w/2,Y+w*.12-h*drop,w,h*drop)}}
 ctx.restore();}
const awayAny=()=>MARCHES.length>0||(window.City&&City.busy&&City.busy());
async function tele(mode,tx,ty){if(!P)P=loadMap();if(!P)return false;const near=mode==='near';mode=mode==='adv'||near?'adv':'rnd';
 if(awayAny()){G.toast('رجّع جيوشك للمدينة أول');return false}
 if(!homeOk)await realSync(true);
 const f=mode==='adv'?'tpA':'tpR',pay=(INV[f]|0)<=0,cost=TP_PRICE[mode];
 if(pay&&!(window.City&&City.pay&&City.pay(cost)))return false;
 try{const j=await srv('/move',{mode:near?'near':mode,x:tx>0?Math.round(tx):undefined,y:ty>0?Math.round(ty):undefined,pay});INV={tpA:j.tpA|0,tpR:j.tpR|0};homeOk=true;realAt=0;TPG=null;
  if(on&&!MARCHES.length&&WD){tpFx(j.x,j.y)}else{setHome(j.x,j.y);WD=null}
  G.toast(near?'🤝 انتقلت مدينتك جنب صديقك':mode==='adv'?'📍 انتقلت مدينتك للمكان اللي اخترته':'🎲 انتقلت مدينتك لمكان عشوائي');return true}
 catch(e){if(pay&&window.City&&City.refund)City.refund(cost);const m={taken:'المكان محجوز للاعب ثاني، اختر مكان ثاني',no_item:'ما عندك أداة نقل',same:'هذا مكانك الحين',bad_target:'ما ينفع تنتقل هنا',full:'السيرفر ممتلي (٥٠٠ لاعب)',no_near:'ما فيه مكان فاضي قريب منه، جرّب بعدين'}[e.message];G.toast(m||('ما قدرت أنقل المدينة: '+e.message));return false}}
window.WMap={mq:()=>MARCHES.map(M=>({h:M.h,ph:M.ph,kind:M.kind})),fly:(x,y)=>flyTo(x,y,Math.max(cam.s,34),900),tele,inv:()=>INV,invOk:()=>homeOk,sync:()=>realSync(true),open,__t:{dm:(a,b)=>{DSC=a;DYO=b;need=true},gb:v=>{GBW_C=v;GK='';need=true},cz:(s,x,y)=>{cam.s=s;if(x!=null){cam.x=x;cam.y=y}clampCam();need=true;return [cam.s,cam.x,cam.y,minS()]},fogOff:()=>{maskD.fill(255);const m=mask.getContext("2d");m.fillStyle="#000";m.fillRect(0,0,300,300);GK=null;need=true},wf:()=>wfList(),mt:()=>mtList(),pc:()=>pcList(),pc:()=>pcList(),tp:(x,y)=>tpFx(x,y),gh:()=>TPG?[...PJ(TPG.x,TPG.y),TPG.ok]:null,WD:()=>WD,send:(o,T,h)=>send(o,T,h),M:()=>MARCHES,cam:()=>cam,fly:(x,y,s)=>flyTo(x,y,s,10)}};
}
