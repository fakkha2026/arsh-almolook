# رقعة الرمل الموجودة بالمخطط
exec(open('p25_autumn.py').read().split('# رقعة الرمل')[0].split('o=cv2.imread')[0])
o=cv2.imread('jadid/p31.jpg')
code=open('p25_autumn.py').read(); code=code[code.index('S=cv2.imread'):]
code=code.replace("P=S[y0:y1,x0:x1].astype(np.float32); h,w=P.shape[:2]","P=cv2.resize(S[y0:y1,x0:x1],None,fx=1.2,fy=1.05).astype(np.float32); h,w=P.shape[:2]")
code=code.replace("int(1445*K),int(1312*K)","int(1640*K),int(1350*K)").replace("jadid/p25_t.jpg","jadid/p31.jpg")
exec(code)
