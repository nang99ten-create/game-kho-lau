# Cắt hình màn 31-40 (28/12/2026): mỗi màn 8 ảnh M<số>-A nền, B nền hai, C nhân vật chính (3x2), D khung cử động (4x2, khung ngang), E kẻ hù và đồ vật (3x3), F cảnh cận, G hình hù, H hình kết.
# Chạy: python3 man31-40.py <thư mục ảnh gốc> <noise0_scale2x.onnx của waifu2x cunet/art> <public/hinh> [31,32,...]   (CHI_CAT=1: chỉ cắt hình rời)
import sys, os, glob, time, importlib.util, numpy as np, cv2
q = importlib.util.spec_from_file_location('cu', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'man4-10-moi.py')); cu = importlib.util.module_from_spec(q); q.loader.exec_module(cu); G = sys.argv[1]
MAN = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(31, 41)
MOT = set()
TRONG = set()
def manh(im, k, x0, y0, x1, y1, khoa, tl):
    if khoa in MOT: n, l, st, _ = cv2.connectedComponentsWithStats(k.astype(np.uint8)); k = l == 1 + st[1:, 4].argmax(); ys, xs = np.where(k); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    p = im[y0:y1, x0:x1].copy(); p[~k[y0:y1, x0:x1]] = (255, 0, 255); tr = khoa in TRONG; mau, a = cu.tach(p, tr); mau = cu.khuTim(cu.phong(mau)); a = cv2.resize(a, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC); a = np.clip(a if tr else (cv2.GaussianBlur(a, (0, 0), .8) - .3) / .45, 0, 1)
    r = np.dstack([mau, (a * 255).astype(np.uint8)]); return cv2.resize(r, None, fx=tl, fy=tl, interpolation=cv2.INTER_AREA) if tl != 1 else r, (x0, y0, x1, y1)
for m in MAN:
    t0 = time.time(); p = lambda c: cv2.imread(glob.glob(f'{G}/**/M{m}-{c}.png', recursive=True)[0])[..., :3]
    for c, hang, cl, tl in (('C', 2, 'c', .72), ('E', 3, 'e', 1)):
        im = p(c)
        for i, (k, *h) in enumerate(cu.cat(im, 3, hang)): r, _ = manh(im, k, *h, (m, cl, i), tl); cu.ghi(f'm{m}/{cl}{i}', r); print(f'{cl}{i}', *r.shape[1::-1], end=' ')
    # khung cử động: bốn khung một hàng chung một cỡ khổ, chung mặt đất, thân người ở giữa, nên thay hình là chạy liền mạch
    im = p('D'); ds = cu.cat(im, 4, 2); TL = .8
    for h in (0, 1):
        ks = [manh(im, k, *b, (m, 'd', h * 4 + j), TL) for j, (k, *b) in enumerate(ds[h * 4:h * 4 + 4])]; tren = min(b[1] for _, b in ks); duoi = max(b[3] for _, b in ks); f = 2 * TL; tam = [np.median(np.where(r[..., 3] > 128)[1]) for r, _ in ks]; nua = int(max(max(t, r.shape[1] - t) for t, (r, _) in zip(tam, ks))) + 4; cao = int((duoi - tren) * f) + 4
        for j, (r, b) in enumerate(ks): o = np.zeros((cao, nua * 2, 4), np.uint8); x, y = int(nua - tam[j]), min(cao - r.shape[0], int((b[1] - tren) * f)); o[y:y + r.shape[0], x:x + r.shape[1]] = r; cu.ghi(f'm{m}/d{h * 4 + j}', o)
        print(f'd{h * 4}', nua * 2, cao, end=' ')
    print('\n màn', m, 'cắt rời', round(time.time() - t0), 'giây', flush=True)
    for c, ten in () if os.environ.get('CHI_CAT') else (('A', 'nen'), ('B', 'nen2'), ('F', 'can'), ('G', 'hu'), ('H', 'ket')): cu.ghi(f'm{m}/{ten}', cv2.resize(cu.phong(p(c)), (1296, 2304), interpolation=cv2.INTER_AREA), 84)
    print(' màn', m, 'xong', round(time.time() - t0), 'giây', flush=True)
# Hình có bụi lấm tấm hay mép rơm rách thì nền hồng lọt vô giữa: kéo màu hồng còn sót về màu của chính nó, chỗ hồng đậm thì cho trong bớt
HONG = {38: ['e0', 'e1', 'e2', 'e5', 'e8'], 36: ['e0']}
for m in MAN:
    for h in HONG.get(m, []):
        f = f'{sys.argv[3]}/m{m}/{h}.webp'; r = cv2.imread(f, cv2.IMREAD_UNCHANGED); b, g, d, a = [r[..., i].astype(np.int16) for i in range(4)]; du = np.minimum(b, d) - g; k = du > 4
        d2 = np.minimum(d, g + 22) if m == 38 else np.where(k, np.minimum(d, g + 16), d); b2 = np.where(k, np.minimum(b, g), b); a2 = np.where(du > 46, a * np.clip(1 - (du - 46) / 70, 0, 1), a); cu.ghi(f'm{m}/{h}', np.dstack([b2, g, d2, a2]).clip(0, 255).astype(np.uint8))
