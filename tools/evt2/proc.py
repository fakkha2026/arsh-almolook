#!/usr/bin/env python3
# قلعة الحدث الكرتونية: فيديو جيمني (وردي) -> evt_castle.mp4 (فوق لون مضروب بالشفافية، تحت الشفافية) + evt_castle.webp
import cv2, numpy as np, subprocess, sys, os
src, out_dir = sys.argv[1], sys.argv[2]
X0, Y0, CW, CH = 308, 13, 664, 640   # قص حول القلعة (نفس نسب القلعة القديمة)
OW, OH = 616, 594
BG = np.array([237, 14, 247], np.float32)  # BGR للوردي
RING = np.zeros((OH, OW), bool); RING[50:165, 225:395] = True   # منطقة الحلقة والنجمة بس (عشان البلورات تظل)
cap = cv2.VideoCapture(src); fr = []
while True:
    ok, f = cap.read()
    if not ok: break
    fr.append(f[Y0:Y0+CH, X0:X0+CW])
N = len(fr); print('frames', N)

def key(f):
    f = cv2.resize(f, (OW, OH), interpolation=cv2.INTER_AREA).astype(np.float32)
    d = np.sqrt(((f - BG) ** 2).sum(2))
    bgm = d < 50                                   # وردي أكيد
    band = cv2.dilate(bgm.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & ~bgm
    a = np.ones(d.shape, np.float32); a[bgm] = 0
    a[band] = np.clip((d[band] - 30) / 80, 0, 1)    # الحواف بس تاخذ شفافية جزئية
    # التوهج الوردي (حول النجمة والأجنحة): شفاف جزئي ونشيل لونه
    glow = ((np.minimum(f[..., 2], f[..., 0]) - f[..., 1]) > 85) & (f[..., 2] > 195) & (f[..., 0] > 170) & ~bgm & RING
    a[glow] = np.minimum(a[glow], np.clip((d[glow] - 30) / 140, 0, 1))
    bgm = bgm | glow
    # شيل النقاط الطايرة: نخلي بس القطع الكبيرة وما حولها
    m = (a > .5).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 400: keep[lab == i] = 1
    keep = cv2.dilate(keep, np.ones((7, 7), np.uint8))
    a = a * keep
    # فك خلط الوردي من الحواف
    aa = np.maximum(a, 1e-3)[..., None]
    c = np.clip((f - (1 - a[..., None]) * BG) / aa, 0, 255)
    c[a < 1e-3] = 0
    # شيل لون الوردي من الأطراف (حول الشفافية بس، عشان القبة والبلورات تظل)
    edge = cv2.dilate(bgm.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
    B, G, R = c[..., 0], c[..., 1], c[..., 2]
    ex = np.clip(np.minimum(R, B) - G, 0, None) * edge
    c[..., 0] -= ex * .85; c[..., 2] -= ex * .85
    return c, a

C, A = [], []
for f in fr:
    c, a = key(f); C.append(c * a[..., None]); A.append(a)   # لون مضروب بالشفافية
L = 24; M = N - L; outs = []
for i in range(M):
    if i < L:
        w = i / L; p = C[M + i] * (1 - w) + C[i] * w; q = A[M + i] * (1 - w) + A[i] * w
    else:
        p, q = C[i], A[i]
    outs.append((p, q))
tmp = os.path.join(out_dir, 'evt_castle.mp4')
ff = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{OW}x{OH*2}', '-r', '24', '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart', '-an', tmp], stdin=subprocess.PIPE)
for p, q in outs:
    top = np.clip(p, 0, 255).astype(np.uint8)
    bot = np.repeat((np.clip(q, 0, 1) * 255).astype(np.uint8)[..., None], 3, 2)
    ff.stdin.write(np.vstack([top, bot]).tobytes())
ff.stdin.close(); ff.wait()
# صورة احتياط من أول فريم
p, q = outs[0]; aa = np.maximum(q, 1e-3)[..., None]
col = np.clip(p / aa, 0, 255).astype(np.uint8)
rgba = np.dstack([col[..., ::-1], (q * 255).astype(np.uint8)])
cv2.imwrite(os.path.join(out_dir, 'evt_castle_png.png'), cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGRA))
print('done', len(outs))
