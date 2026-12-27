# Cắt hình màn 4-10 bản mới (27/12/2026): mỗi màn 5 ảnh M<số>-A nền, B nhân vật chính (3x2), C kẻ hù và đồ vật (3x3), D hình hù, E hình kết.
# Chạy: python3 man4-10-moi.py <thư mục ảnh gốc> <noise0_scale2x.onnx của waifu2x cunet/art> <public/hinh> [4,5,...]
import sys, os, glob, time, numpy as np, cv2, onnxruntime as O
G, MH, RA = sys.argv[1:4]; MAN = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else range(4, 11)
o = O.SessionOptions(); o.intra_op_num_threads = 2; SS = O.InferenceSession(MH, o, providers=['CPUExecutionProvider']); OFF, T = 18, 256
def phong(im):  # phóng nét gấp đôi
    h, w = im.shape[:2]; b = T - 2 * OFF; a = cv2.copyMakeBorder(im, OFF, OFF + T, OFF, OFF + T, cv2.BORDER_REFLECT_101)[..., ::-1].astype(np.float32) / 255; ra = np.zeros((h * 2, w * 2, 3), np.uint8)
    for y in range(0, h, b):
        for x in range(0, w, b):
            t = a[y:y + T, x:x + T].transpose(2, 0, 1)[None]; r = SS.run(None, {'x': t})[0][0]; r = (np.clip(r, 0, 1) * 255 + .5).astype(np.uint8).transpose(1, 2, 0)[..., ::-1]; hh = min(b * 2, h * 2 - y * 2); ww = min(b * 2, w * 2 - x * 2); ra[y * 2:y * 2 + hh, x * 2:x * 2 + ww] = r[:hh, :ww]
    return ra
def ghi(t, im, q=86): os.makedirs(os.path.dirname(f'{RA}/{t}'), exist_ok=True); cv2.imwrite(f'{RA}/{t}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q])
MEM = {(5, 'c', 1), (5, 'c', 2), (7, 'c', 1), (7, 'c', 2)}  # hình nửa người: làm mờ dần mép dưới cho khỏi lộ đường cắt
TRONG = {(5, 'c', 5), (5, 'c', 6), (8, 'c', 7)}  # hình có chỗ trong suốt: dấu tay, băng keo, khói mì
def tach(im, trong):  # nền hồng #FF00FF -> trong suốt, bỏ viền hồng
    f = im.astype(np.float32); d = np.minimum(f[..., 2], f[..., 0]) - f[..., 1]
    if trong: a = np.clip(1 - (d - 12) / 235, 0, 1); a[d < 14] = 1; c = np.clip((f - (1 - a[..., None]) * np.array([255, 0, 255], np.float32)) / np.maximum(a[..., None], .06), 0, 255).astype(np.uint8); return c, a
    a = np.clip((190 - d) / 140, 0, 1); m = (d < 34).astype(np.uint8); _, l = cv2.distanceTransformWithLabels(1 - m, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); bang = np.zeros((l.max() + 1, 3), np.uint8); bang[l[m > 0]] = im[m > 0]; return bang[l], a
def khuTim(c):  # bớt ánh hồng tím còn dính ở mép tóc, đầu ngón tay
    f = c.astype(np.float32); d = np.clip(np.minimum(f[..., 2], f[..., 0]) - f[..., 1] - 9, 0, 255) * .92; f[..., 0] -= d; f[..., 2] -= d; return np.clip(f, 0, 255).astype(np.uint8)
def cat(im, cot, hang):  # chia theo lưới, mảnh rời (vệt rung, dép rơi) đi theo ô gần nhất
    f = im.astype(int); d = np.minimum(f[..., 2], f[..., 0]) - f[..., 1]; m = (d < 215).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8)); n, l, st, ct = cv2.connectedComponentsWithStats(cv2.dilate(m, np.ones((9, 9), np.uint8))); H, W = m.shape; o = [[] for _ in range(cot * hang)]
    for i in range(1, n):
        x, y, w, h, s = st[i]
        if s > 160: o[min(hang - 1, int((y + h / 2) / H * hang)) * cot + min(cot - 1, int((x + w / 2) / W * cot))].append(i)
    ra = []
    for ds in o: k = np.isin(l, ds); ys, xs = np.where(k & (m > 0)); ra.append((k, max(0, xs.min() - 3), max(0, ys.min() - 3), min(W, xs.max() + 4), min(H, ys.max() + 4)))
    return ra
if __name__ == '__main__':
    for m in MAN:
        t0 = time.time(); p = lambda c: cv2.imread(glob.glob(f'{G}/**/M{m}-{c}.png', recursive=True)[0])[..., :3]
        for c, ten in () if os.environ.get('CHI_CAT') else (('A', 'nen'), ('D', 'hu'), ('E', 'ket')): ghi(f'm{m}/{ten}', cv2.resize(phong(p(c)), (1296, 2304), interpolation=cv2.INTER_AREA), 84)
        for c, hang, tl in (('B', 2, .72), ('C', 3, 1)):  # tl: cỡ lưu so với bản đã phóng đôi
            im = p(c); cl = c.lower()
            for i, (k, x0, y0, x1, y1) in enumerate(cat(im, 3, hang)):
                q = im[y0:y1, x0:x1].copy(); q[~k[y0:y1, x0:x1]] = (255, 0, 255); tr = (m, cl, i) in TRONG; mau, a = tach(q, tr); mau = phong(mau); a = cv2.resize(a, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC); a = np.clip(a if tr else (cv2.GaussianBlur(a, (0, 0), .8) - .3) / .45, 0, 1); mau = khuTim(mau); h, w = a.shape
                if (m, cl, i) in MEM: a = a * np.clip((h - np.arange(h)) / (h * .2), 0, 1)[:, None]; b = np.minimum(np.arange(w), np.arange(w)[::-1]) / (w * .05); a = a * (np.clip(b, 0, 1)[None] if m == 5 else 1)
                r = np.dstack([mau, (a * 255).astype(np.uint8)]); r = cv2.resize(r, None, fx=tl, fy=tl, interpolation=cv2.INTER_AREA) if tl != 1 else r; ghi(f'm{m}/{cl}{i}', r); print(f'm{m}/{cl}{i}', r.shape[1::-1], end=' ')
        print('\n màn', m, round(time.time() - t0), 'giây', flush=True)
