# Tách nền hồng, cắt từng dáng, xuất vào public/hinh. Chạy: python3 cong-cu/cat-anh.py <thư mục 10 ảnh gốc>
import sys, os, json
import numpy as np, cv2
G = sys.argv[1]; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/hinh'); os.makedirs(O, exist_ok=True)
def tach(p):
    c = cv2.imread(p).astype(np.float32); b, g, r = cv2.split(c); nen = np.median(np.r_[c[:6].reshape(-1, 3), c[-6:].reshape(-1, 3)], 0); m = np.clip((np.minimum(r, b) - g) / 255, 0, 1)
    dac = (m > .8).astype(np.uint8); gan = cv2.dilate(dac, np.ones((7, 7), np.uint8)) > 0; a = np.where(gan, np.clip(1 - (m - .06) / .84, 0, 1), 1.); a[a < .06] = 0
    f = (c - (1 - a[..., None]) * nen) / np.maximum(a[..., None], .06); f = np.clip(f, 0, 255); k = gan & (a < 1); cao = np.minimum(f[..., 2], f[..., 0]) - f[..., 1]; du = np.where(k, np.maximum(0, cao), 0); f[..., 2] -= du * .9; f[..., 0] -= du * .9
    cao = np.minimum(f[..., 2], f[..., 0]) - f[..., 1]; du = np.where(cao > 34, cao, 0); f[..., 2] -= du; f[..., 0] -= du  # vệt hồng còn kẹt trong khe nhỏ
    return np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)
BO = [('kho', '04-kholau-1', 3, 2), ('kho', '05-kholau-2', 3, 2), ('bac', '06-bac-ba-to-1', 3, 2), ('bac', '07-bac-ba-to-2', 3, 2), ('meo', '08-meo-muop', 3, 2), ('do', '09-do-vat', 3, 3), ('phu', '10-do-phu', 2, 2)]
T, dem = {}, {}
for nhom, ten, cot, hang in BO:
    im = tach(f'{G}/{ten}.png'); h, w = im.shape[:2]; al = (im[..., 3] > 40).astype(np.uint8); n, nh, st, ct = cv2.connectedComponentsWithStats(al); ch, cw = h // hang, w // cot; o = {}
    for i in range(1, n):  # mỗi mảnh thuộc về ô chứa tâm của nó, nên dáng lấn ô vẫn không bị cắt
        if st[i, 4] >= 12: o.setdefault((min(hang - 1, int(ct[i][1] // ch)), min(cot - 1, int(ct[i][0] // cw))), []).append(i)
    for q in range(hang * cot):
        k = q // cot, q % cot; ma = cv2.dilate(np.isin(nh, o[k]).astype(np.uint8), np.ones((5, 5), np.uint8)); s = im.copy(); s[..., 3] = s[..., 3] * ma; ys, xs = np.nonzero(s[..., 3]); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        id = f'{nhom}{dem.get(nhom, 0)}'; dem[nhom] = dem.get(nhom, 0) + 1; cv2.imwrite(f'{O}/{id}.webp', s[y0:y1, x0:x1], [cv2.IMWRITE_WEBP_QUALITY, 90]); T[id] = [int(v) for v in (x0 - k[1] * cw, y0 - k[0] * ch, x1 - x0, y1 - y0)]
for a, b in (('bep', '02-nen-bep'), ('quan', '03-nen-truoc-quan')): cv2.imwrite(f'{O}/{a}.webp', cv2.imread(f'{G}/{b}.png'), [cv2.IMWRITE_WEBP_QUALITY, 86])
json.dump(T, open(f'{O}/hinh.json', 'w')); print(json.dumps(T))
