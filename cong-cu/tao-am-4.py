# Làm lại các lớp nền hay làm loa điện thoại bị rè. Chạy: python3 cong-cu/tao-am-4.py <thư mục am của Xưởng Short> (chạy sau tao-am.py, 2, 3)
# Ba thứ gây rè đã bỏ: tiếng trầm dưới 150 Hz (loa nhỏ rung màng), tiếng ù điện 50 Hz nhiều hoạ âm, và các nốt nằm sát nhau (đánh nhau thành tiếng rung 9-60 lần mỗi giây).
import os, json
H = os.path.dirname(os.path.abspath(__file__)); exec(open(H + '/tao-am.py').read().split("for f in os.listdir(O):")[0].replace('os.path.abspath(__file__)', 'os.path.abspath(H + "/x")'))
HP = butter(4, 140, 'high', fs=SR, output='sos')
# nhịp tim: đẩy lực lên 190-300 Hz để loa nhỏ vẫn nghe "thịch" mà không rung màng loa
def bup(f0, d=.26): t = T(d); f = f0 + 40 * np.exp(-t * 34); return (.45 * quet(f) + quet(2 * f) * .8 + .3 * quet(3 * f)) * np.exp(-t * 17) * np.minimum(1, t * 90) * np.minimum(1, (d - t) * 30)
def tim(x, s, g=1.): dat(x, s, bup(92), g); dat(x, s + .24, bup(112, .22), g * .6)
def vongtim(n, b): x = np.zeros(int(n * b * SR)); [tim(x, i * b + .02) for i in range(n)]; return x
ghi('tim_cham', vongtim(4, 1.05), .62, 80, 4.2); ghi('tim_nhanh', vongtim(6, .56), .62, 80, 6 * .56)
x = np.zeros(int(3 * SR)); tim(x, .05); ghi('s_tim1', vang(x, 2.2, .4)[:3 * SR], .75, 80)
def hop(m, d=2.6, lech=1.): t = T(d); f = hz(m) * lech; return (np.sin(2 * np.pi * f * t) + .32 * np.sin(2 * np.pi * f * 2.01 * t) + .18 * np.sin(2 * np.pi * f * 5.42 * t) * np.exp(-t * 10)) * np.exp(-t * 2.4) * np.minimum(1, t * 900)
L = 32.; t = T(L); w = lambda c, a=0: np.sin(2 * np.pi * c / L * t + a)
def deu(m, c, a): k = round(hz(m) * L) / L; return (np.sin(2 * np.pi * k * t + a) + .16 * np.sin(4 * np.pi * k * t + a * 2)) * (.62 + .38 * w(c, a))
# nền u ám: la, mi, la, si, cách xa nhau nên không đánh nhau. Mỗi nốt phập phồng chậm một kiểu
nen = .55 * deu(57, 2, 0) + .5 * deu(64, 3, 2) + .3 * deu(69, 5, 1.2) + .16 * deu(77, 4, .4) * (.5 + .5 * w(1)) + .25 * deu(52, 3, 4)
gio = loc(on(L + 1), 280, 760)[:len(t)] * (.5 + .5 * w(4)) * .8; k = int(.5 * SR); gio[:k] *= np.linspace(0, 1, k); gio[-k:] *= np.linspace(1, 0, k)
def vong(d, x): n = int(round(d * SR)); y = x[:n].copy(); r = x[n:2 * n]; y[:len(r)] += r; return y
x = np.zeros(int((L + 5) * SR)); x[:len(t)] += nen * .3 + gio * .2; xa = np.zeros_like(x)
for s, m, q in ((3, 76, 1), (3.7, 75, .985), (11.5, 72, 1.01), (17.2, 76, .99), (18.1, 71, 1), (26, 68, 1.015), (26.6, 75, .98)): dat(xa, s, hop(m, 3, q), .16)
for s in (8.2, 22.7): dat(xa, s, thap(lay('k_cua_ket_2', .5), 1500), .12)
ghi('nhac_tu', vong(L, x + vang(xa, 3, .9)[:len(x)]), .6, 96, L)
# lớp căng: dây kéo dài cao dần, nốt chói cách nhau hơn một quãng tám nên căng mà không rè
def day(m, c, a): k = round(hz(m) * L) / L; v = 2 * np.pi * k * t + .9 * np.sin(2 * np.pi * 4.5 * t + a); return sum(np.sin(j * v + a * j) / j ** 1.5 for j in range(1, 5)) * (.55 + .45 * w(c, a))
y = day(76, 6, 0) + .6 * day(89, 7, 1) + .75 * day(69, 5, 2) + .3 * day(96, 8, 3); ghi('nhac_cang', y * (.82 + .18 * np.sin(2 * np.pi * 3 * t)) * .5 + nen * .35, .5, 96, L)
# trang chủ
b = .46; giai = '76 . 79 76 74 . 72 . 74 . 76 74 72 . 69 . 72 . 74 76 79 . 76 . 74 72 74 . 72 . . . 69 . 72 74 76 . 74 . 72 . 74 72 69 . 67 . 69 . 72 69 67 . 64 . 67 69 72 . 69 . . .'.split()
R = 32.; x = np.zeros(int((R + 5) * SR)); x[:len(t)] += nen * .3
for i, m in enumerate(giai):
    if m != '.' and i < 60: dat(x, 1 + i * .5, hop(int(m) - 5, 2.8, .992), .2)
m1 = lay('nen_mua'); m1 = np.tile(m1, 5)[:int((R + .5) * SR)]; k = int(.5 * SR); m1[:k] = m1[:k] * np.linspace(0, 1, k) + m1[-k:] * np.linspace(1, 0, k); m1 = thap(m1[:int(R * SR)], 5000)
y = vong(R, vang(x, 2.6, .7)); ghi('nhac_bia', y / np.abs(y).max() * .8 + m1 * .13, .65, 96, R)
def lap(ten, x, to, kb=80): x = np.asarray(x, float); m = int(.4 * SR); y = x[:-m].copy(); y[:m] = y[:m] * np.linspace(0, 1, m) + x[-m:] * np.linspace(1, 0, m); ghi(ten, y, to, kb, len(y) / SR)
# phòng kín về đêm: hơi gió rất nhẹ thay cho tiếng ù điện
q = T(12); lap('nen_u', loc(on(12), 160, 480) * (.8 + .2 * np.sin(2 * np.pi * .25 * q)) + .25 * loc(on(12), 480, 1100), .3)
# máy xe: ù đều, không còn phần rung loa
lap('nen_xe', loc(on(12), 150, 420) * (.85 + .15 * np.sin(2 * np.pi * .25 * q)) + .12 * sum(np.sin(2 * np.pi * f * q + f) for f in (165, 247.5)), .42)
# mưa và dế: bớt phần xì chói
m2 = lay('nen_mua'); ghi('nen_mua', thap(m2, 5200), .62, 80, len(m2) / SR); lap('nen_de', thap(lay('nen_de'), 5600), .3)
C = json.load(open(O + '/am.json')); C.update(D); json.dump(C, open(O + '/am.json', 'w')); print(D)
