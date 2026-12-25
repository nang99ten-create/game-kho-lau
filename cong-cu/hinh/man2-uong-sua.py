# Bỏ dòng sữa trong hình Bin uống sữa (m2/b1): vẽ lại vạt áo và quần cho kín
import cv2, numpy as np, os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/hinh/m2/b1.webp'); z = cv2.imread(F, -1); K = 4
P = lambda *p: (np.array([[(x / 2.4 + 60) * K, (y / 2.4 + 540) * K] for x, y in p], np.float32)).round().astype(np.int32)
c = z[..., :3].copy(); a = z[..., 3].copy(); b, g, r = [v.astype(int) for v in cv2.split(c)]
# 1) xoá vũng sữa và dòng chảy
kem = ((r > 175) & (g > 170) & (b > 150) & (np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b) < 60)).astype(np.uint8); vung = np.zeros_like(a); y0 = int(430 / 2.4 + 540); vung[y0:, int(110 / 2.4 + 60):int(690 / 2.4 + 60)] = 1; kem &= vung
da = ((r - b > 50) & (r > 150)).astype(np.uint8); n, nh, st, _ = cv2.connectedComponentsWithStats(da); da = np.isin(nh, [i for i in range(1, n) if st[i, 4] > 4000]).astype(np.uint8); n, nh, st, _ = cv2.connectedComponentsWithStats(1 - da, connectivity=4); da |= np.isin(nh, [i for i in range(1, n) if st[i, 4] < 300]).astype(np.uint8); giu = cv2.dilate(da, np.ones((9, 9), np.uint8))
quan = ((b - r > 14) & (b < 110)).astype(np.uint8); quan = cv2.morphologyEx(quan, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); giu |= cv2.dilate(quan, np.ones((9, 9), np.uint8))
xoa = cv2.dilate(kem, np.ones((13, 13), np.uint8)) & (1 - giu) & vung; xoa |= kem & vung & (1 - da); a[xoa > 0] = 0
cc = (a > 60).astype(np.uint8); n, nh, st, _ = cv2.connectedComponentsWithStats(cc); a[np.isin(nh, [i for i in range(1, n) if st[i, 4] < 900])] = 0
# 2) vẽ kín vạt áo và đáy quần (vẽ ở cỡ gấp 4 rồi thu lại cho mịn)
H, W = a.shape; to = cv2.resize(np.dstack([c, a]), (W * K, H * K), interpolation=cv2.INTER_CUBIC); ao = (240, 238, 237, 255); bong = (222, 217, 214, 255); nau = (58, 37, 32, 255); den = (16, 12, 12, 255); d = lambda w: int(w * K)
cv2.fillPoly(to, [P((352, 219), (420, 230), (484, 222), (468, 300), (460, 420), (420, 452), (380, 420), (372, 300))], nau, cv2.LINE_AA)
cv2.polylines(to, [P((418, 222), (421, 330), (420, 446))], False, den, d(2.6), cv2.LINE_AA); cv2.polylines(to, [P((372, 436), (420, 456), (466, 436))], False, den, d(3), cv2.LINE_AA)
cv2.fillPoly(to, [P((425, 20), (392, 100), (352, 214), (420, 226), (486, 220), (462, 120), (436, 20))], ao, cv2.LINE_AA); cv2.fillPoly(to, [P((425, 60), (418, 224), (445, 224), (438, 120))], bong, cv2.LINE_AA)
cv2.polylines(to, [P((424, 0), (424, 90), (420, 226))], False, den, d(2.8), cv2.LINE_AA); cv2.polylines(to, [P((346, 214), (420, 229), (490, 219))], False, den, d(3), cv2.LINE_AA)
ra = cv2.resize(to, (W, H), interpolation=cv2.INTER_AREA); ys, xs = np.nonzero(ra[..., 3] > 20); print(ra.shape, ys.max(), xs.min(), xs.max()); ra = ra[:ys.max() + 1]; cv2.imwrite(F, ra, [cv2.IMWRITE_WEBP_QUALITY, 88]); al = ra[..., 3:] / 255.; cv2.imwrite('/tmp/v3.png', (ra[..., :3] * al + np.array([70, 64, 58]) * (1 - al)).astype(np.uint8))
