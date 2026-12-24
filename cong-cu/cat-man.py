# Cắt hình màn 2 trở đi. Chạy: python3 cong-cu/cat-man.py <thư mục có các thư mục Man-xx-...>
# Ra public/hinh/m<số>/: nen, a0-5 (nhân vật chính), b0-5 (nhân vật khác), c0-8 (đồ vật), d0-1 (thêm)
import sys, os, re, glob, json, importlib.util
import numpy as np, cv2
D = os.path.dirname(os.path.abspath(__file__)); src = open(f'{D}/cat-anh.py').read(); m = {}; exec(src[src.index('def tach'):src.index('BO = [')], {'np': np, 'cv2': cv2}, m); tach = m['tach']
for d in sorted(glob.glob(sys.argv[1] + '/Man-*')):
    so = int(re.search(r'Man-(\d+)', d)[1]); O = f'{D}/../public/hinh/m{so}'; os.makedirs(O, exist_ok=True); K = {}
    for f in sorted(glob.glob(d + '/*.png')):
        n = int(os.path.basename(f)[:2])
        if n == 1: cv2.imwrite(f'{O}/nen.webp', cv2.imread(f), [cv2.IMWRITE_WEBP_QUALITY, 86]); continue
        chu, cot, hang = {2: ('a', 3, 2), 3: ('b', 3, 2), 4: ('c', 3, 3), 5: ('d', 2, 1)}[n]; im = tach(f); h, w = im.shape[:2]; al = (im[..., 3] > 40).astype(np.uint8); c, nh, st, ct = cv2.connectedComponentsWithStats(al); ch, cw = h // hang, w // cot; o = {}
        for i in range(1, c):
            if st[i, 4] >= 12: o.setdefault(min(hang - 1, int(ct[i][1] // ch)) * cot + min(cot - 1, int(ct[i][0] // cw)), []).append(i)
        assert len(o) == cot * hang, (f, len(o))
        for q in range(cot * hang):
            ma = cv2.dilate(np.isin(nh, o[q]).astype(np.uint8), np.ones((5, 5), np.uint8)); s = im.copy(); s[..., 3] *= ma; ys, xs = np.nonzero(s[..., 3]); s = s[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; cv2.imwrite(f'{O}/{chu}{q}.webp', s, [cv2.IMWRITE_WEBP_QUALITY, 88]); K[f'{chu}{q}'] = [s.shape[1], s.shape[0]]
    print(so, json.dumps(K).replace('"', ''))
