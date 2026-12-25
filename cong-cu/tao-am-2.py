# Tiếng thêm cho màn 11-20, không đụng tới tiếng cũ. Chạy: python3 cong-cu/tao-am-2.py <thư mục am của Xưởng Short>
import os, json
H = os.path.dirname(os.path.abspath(__file__)); exec(open(H + '/tao-am.py').read().split("for f in os.listdir(O):")[0].replace('os.path.abspath(__file__)', 'os.path.abspath(H + "/x")'))
ghi('s_tach', ghep(.7, (0, lay('k_chup_anh_1'), 1)), .85)
t = T(.09); tk = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 90) + .6 * np.sin(2 * np.pi * 900 * t) * np.exp(-t * 60); ghi('s_tich', ghep(.7, (0, tk, 1), (.42, tk * .7, .8)), .55)
ghi('s_dat', ghep(.35, (0, lay('k_buoc_chan_2'), 1)), .5)
ghi('s_lac', ghep(.4, (0, cao(on(.16), 5200) * np.exp(-T(.16) * 26), .8), (0, sum(np.sin(2 * np.pi * f * T(.3)) for f in (5230, 6410, 7120)) * np.exp(-T(.3) * 16), .16), (.05, cao(on(.1), 6000) * np.exp(-T(.1) * 34), .5)), .6)
def huyt(d, a, b): t = T(d); return np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, len(t)) + 40 * np.sin(2 * np.pi * 28 * t)) / SR) * np.minimum(1, t * 60) * np.minimum(1, (d - t) * 20)
ghi('s_huyt', vang(ghep(1.6, (0, huyt(.7, 2300, 2450), 1)), 1.2, .4), .6)
v = np.zeros(int(2.4 * SR))  # vỗ tay: nhiều tiếng bộp lệch nhau
for i in range(90): dat(v, rng.uniform(0, 2) , loc(on(.03), 900, 3200) * np.exp(-T(.03) * 120), rng.uniform(.3, 1) * min(1, i / 8))
ghi('s_vo_tay', vang(v, .5, .25), .6)
def hat(m, d): t = T(d); f = hz(m) * (1 + .012 * np.sin(2 * np.pi * 5.6 * t) * np.minimum(1, t * 3)); x = sum(np.sin(2 * np.pi * k * np.cumsum(f) / SR) / k ** 1.25 for k in range(1, 12)); return (loc(x, 600, 1100) + .7 * loc(x, 2300, 3200) + .35 * thap(x, 700)) * np.minimum(1, t * 14) * np.minimum(1, (d - t) * 10)
ghi('s_hat', vang(ghep(1.7, (0, hat(69, .5), 1), (.48, hat(72, .42), 1), (.88, hat(71, .7), .9)), 1, .4), .5)
# nhạc karaoke: điệu bolero tự soạn, hợp âm la thứ, nghe qua loa cũ
B = .62; KA = [(57, 60, 64), (57, 60, 64), (62, 65, 69), (57, 60, 64), (55, 59, 62), (60, 64, 67), (64, 68, 71), (57, 60, 64)]; GD = [76, 0, 74, 72, 74, 0, 72, 69, 77, 0, 76, 74, 76, 0, 0, 0, 74, 0, 72, 71, 72, 0, 67, 0, 71, 0, 72, 68, 69, 0, 0, 0]; L3 = 32 * B; x = np.zeros(int((L3 + 3) * SR))
def dan(m, d=.7): t = T(d); f = hz(m); return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.3 for k in range(1, 7)) * np.exp(-t * 5) * np.minimum(1, t * 400)
def sao(m, d): t = T(d); f = hz(m) * (1 + .008 * np.sin(2 * np.pi * 5.5 * t)); p = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(p) + .3 * np.sin(2 * p) + .12 * np.sin(3 * p)) * np.minimum(1, t * 18) * np.minimum(1, (d - t) * 9)
for i in range(32):
    a = KA[i // 4]; s = i * B; dat(x, s, dan(a[0] - 12 if i % 2 == 0 else a[2] - 12, .6), .5)
    for q, k in ((.0, 1), (.25, 2), (.5, 1), (.75, 0)): dat(x, s + q * B, dan(a[k], .5), .2)
    for q, g in ((0, .16), (.5, .1), (.75, .12)): dat(x, s + q * B, cao(on(.05), 5000) * np.exp(-T(.05) * 60), g)
    if i % 2 == 0: dat(x, s, bup(104, .18) if 'bup' in globals() else thap(on(.12), 220) * np.exp(-T(.12) * 30), .5)
    if GD[i]:
        n = 1
        while i + n < 32 and GD[i + n] == 0 and n < 3: n += 1
        dat(x, s, sao(GD[i], B * n * .95), .22)
ghi('nhac_ka', vong(L3, loc(vang(x, .8, .3), 150, 6500)), .6, 72, L3)
# nền chợ: tiếng nói rì rầm; nền sông: nước vỗ
d = 9.6; k = int((d + 1) * SR); y = np.zeros(k)
for i in range(70):
    a = rng.uniform(.25, .7); f0 = rng.choice([130, 165, 210, 240]) * rng.uniform(.9, 1.1); t = T(a); f = f0 * (1 + .12 * np.sin(2 * np.pi * rng.uniform(1.5, 4) * t + i)); p = 2 * np.pi * np.cumsum(f) / SR; z = sum(np.sin(q * p) / q for q in range(1, 9)); z = loc(z, rng.uniform(350, 700), rng.uniform(1100, 2400)) * (.5 + .5 * np.sin(2 * np.pi * rng.uniform(3, 6) * t)) * np.hanning(len(t)); dat(y, rng.uniform(0, d), z, rng.uniform(.15, .6))
ghi('nen_cho', vong(d, vang(y, 1, .5)), .5, 64, d)
y = loc(on(d + 1), 200, 900) * (.25 + .75 * np.abs(np.sin(2 * np.pi * np.arange(int((d + 1) * SR)) / SR * 3 / d)) ** 3)
for i in range(7): z = lay(f'k_bong_nuoc_{i % 5 + 1}', rng.uniform(.6, .9), .6); dat(y, rng.uniform(0, d), thap(z, 1500), .5)
ghi('nen_song', vong(d, y), .45, 64, d)
C = json.load(open(O + '/am.json')); C.update(D); json.dump(C, open(O + '/am.json', 'w')); print(D)
