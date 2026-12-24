# Soạn nhạc và tiếng động của game bằng code. Chạy: python3 cong-cu/tao-nhac.py [thư mục am của Xưởng Short]
import numpy as np, subprocess, sys, os, json, wave
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/am'); rng = np.random.default_rng(5)
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def loc(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def quet(f): return np.sin(2 * np.pi * np.cumsum(f) / SR)
def dat(x, s, y, g=1.):
    i = int(s * SR); k = min(len(y), len(x) - i)
    if k > 0: x[i:i + k] += y[:k] * g
on = lambda d: rng.uniform(-1, 1, int(d * SR))
def vang(x, d=.6, g=.18):
    t = T(d); h = rng.normal(size=len(t)) * np.exp(-t * 6 / d); h = loc(h, 300, 6000); h /= np.sqrt((h ** 2).sum()); y = fftconvolve(x, h); y[:len(x)] += 0; r = y * g; r[:len(x)] += x; return r
# ---- nhạc cụ
def xuong(m, d=.5):  # mộc cầm, nghe như gõ lên xương
    f = hz(m); t = T(d); y = np.sin(2 * np.pi * f * t) * np.exp(-t * 9) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22) + .12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 45); dat(y, 0, loc(on(.02), 900, 7000), .25); return y
def tranh(m, d=1.2, sang=.5):  # dây gảy kiểu đàn tranh
    f = hz(m); n = int(d * SR); p = int(SR / f); b = rng.uniform(-1, 1, p); b = np.convolve(np.r_[b, b], np.ones(max(1, int(7 * (1 - sang)))) / max(1, int(7 * (1 - sang))), 'same')[:p]; y = np.empty(n)
    for i in range(0, n, p):
        k = min(p, n - i); y[i:i + k] = b[:k]; b = .995 * (.5 * b + .5 * np.roll(b, 1))
    y /= np.abs(y).max(); y[-400:] *= np.linspace(1, 0, 400); return y
def tram(m, d=.28):  # bass búng rón rén
    f = hz(m); t = T(d); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) + .2 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 11) * np.minimum(1, t * 400) * np.minimum(1, (d - t) * 60)
def hop(m, d=1.8):
    f = hz(m); t = T(d); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2 * t) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 9)) * np.exp(-t * 2.8) * np.minimum(1, t * 900)
def ken(m, d, m2=None, wah=5.5):  # kèn đồng bịt miệng
    t = T(d); f = np.linspace(hz(m), hz(m2 or m), len(t)) * (1 + .012 * np.sin(2 * np.pi * wah * t)); ph = np.cumsum(f) / SR; y = sum(np.sin(2 * np.pi * k * ph) / k ** (1.1 + .5 * np.cos(2 * np.pi * wah * .5 * t)) for k in range(1, 9)); return y * np.minimum(1, t * 25) * np.minimum(1, (d - t) * 14) * .5
def day(m, d):  # dây rung căng thẳng
    t = T(d); f = hz(m); y = sum(2 * ((f * q * t) % 1) - 1 for q in (1, 1.005, .995)) / 3; return loc(y, 150, 2200) * (.6 + .4 * np.sin(2 * np.pi * 11 * t)) * np.minimum(1, t * 6) * np.minimum(1, (d - t) * 6)
mo = lambda f=900: (lambda t: np.sin(2 * np.pi * f * t) * np.exp(-t * 55))(T(.12))
kick = lambda: (lambda t: quet(48 + 90 * np.exp(-t * 40)) * np.exp(-t * 11))(T(.3))
lac = lambda: loc(on(.06), 5000, 14000) * np.exp(-T(.06) * 60)
vo = lambda: loc(on(.16), 900, 7000) * np.exp(-T(.16) * 26)
# ---- ghi file
CHI = set(filter(None, os.environ.get('CHI', '').split(',')))  # CHI=s_soi,... để chỉ làm lại vài tiếng
D = json.load(open(f'{O}/am.json')) if CHI else {}
def ghi(ten, x, dinh=.8, kbps=80, lap=0):
    if CHI and ten not in CHI: return
    x = np.asarray(x, float); x = x / (np.abs(x).max() + 1e-9) * dinh
    if lap:  # chép thêm đầu vào cuối để vòng lặp không bị khựng
        k = int(.25 * SR); x = np.r_[x[-k:], x, x[:k]]
    w = wave.open('/tmp/z.wav', 'wb'); w.setparams((1, 2, SR, 0, 'NONE', '')); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/z.wav', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', f'{O}/{ten}.mp3'], check=True); D[ten] = {'lap': round(lap, 5)} if lap else {}
def vong(d, f, rv=.16):  # dựng một vòng, gộp đuôi vang vào đầu
    x = np.zeros(int((d + 3) * SR)); f(x); x = vang(x, .7, rv); n = int(round(d * SR)); y = x[:n].copy(); y[:len(x) - n][:n] += x[n:2 * n][:n] if len(x) <= 2 * n else x[n:2 * n]; return y
def hat(x, b, nc, chuoi, bat=0, g=1., oc=0):  # chuỗi nốt: "A4 . C5" mỗi ô nửa phách
    for i, k in enumerate(chuoi.split()):
        if k in '.|': continue
        s = bat + i * b / 2 + (b * .09 if i % 2 else 0); dat(x, s, nc(NOT(k) + oc), g * (1 if i % 4 == 0 else .82))
def NOT(k): return {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}[k[0]] + (1 if '#' in k else 0) + 12 * (int(k[-1]) + 1)

# 1. Trang chủ: ma mà vui, bass bước lụp bụp, mộc cầm xương dẫn giai điệu, đàn tranh đáp lại
b = 60 / 116
def chu(x):
    bs = ['A2 . E3 . A2 . E3 .', 'A2 . E3 . C3 . E3 .', 'D3 . A2 . D3 . F3 .', 'E3 . B2 . E3 . G#3 .'] * 2 + ['F3 . C3 . F3 . A3 .', 'C3 . G2 . C3 . E3 .', 'D3 . A2 . F3 . D3 .', 'E3 . E3 . G#3 . B3 .', 'A2 . E3 . A2 . E3 .', 'D3 . A2 . D3 . F3 .', 'E3 . B2 . G#2 . E3 .', 'A2 . E3 . A2 . . .']
    gd = ['A4 . C5 E5 . D5 C5 .', 'A4 . E4 . A4 B4 C5 .', 'D5 . F5 D5 . C5 A4 .', 'B4 . G#4 . E4 . . .', 'A4 . C5 E5 . D5 C5 .', 'E5 . A5 . G5 E5 C5 .', 'D5 . F5 D5 . C5 B4 .', 'E5 . D#5 . E5 . . .',
          'F5 . . C5 A4 . C5 .', 'E5 . . C5 G4 . C5 .', 'D5 F5 . A5 . F5 D5 .', 'E5 . B4 . G#4 . B4 .', 'A4 . C5 E5 . D5 C5 .', 'D5 . F5 A5 . F5 D5 .', 'E5 D5 C5 B4 . G#4 B4 .', 'A4 . . E4 A4 . . .']
    for i in range(16):
        s = i * 4 * b; hat(x, b, tram, bs[i], s, .75); hat(x, b, xuong, gd[i], s, .62)
        for p in range(4): dat(x, s + p * b, mo(1100 if p % 2 else 760), .22); dat(x, s + (p + .59) * b, lac(), .22)
        dat(x, s, kick(), .7); dat(x, s + 2 * b, kick(), .55); dat(x, s + b, vo(), .2); dat(x, s + 3 * b, vo(), .26)
        if i % 4 == 3:
            for q, m in enumerate((76, 79, 81, 84, 86)): dat(x, s + 2.6 * b + q * .055, tranh(m, 1), .22)
        if i >= 8: hat(x, b, lambda m: tranh(m, .7), '. A4 . A4 . A4 . A4' if i % 2 else '. C5 . C5 . C5 . C5', s, .13)
ghi('nhac_chu', vong(64 * b, chu), .8, 96, 64 * b)

# 2. Trong màn: lớp rón rén và lớp căng thẳng dài bằng nhau, chồng lên theo độ nóng
b = 60 / 92
def ron(x):
    bs = ['A2 . . E2 . . G2 G#2', 'A2 . . E2 . . C3 B2', 'D3 . . A2 . . F2 F#2', 'E2 . . B2 . . G#2 .'] * 2
    gd = ['. . A4 . C5 . B4 .', '. . . . E4 . G#4 .', '. . D5 . F5 . E5 .', '. . D#5 E5 . . . .', '. . A4 . C5 . D5 .', '. . E5 . . C5 A4 .', '. . F5 E5 D5 . C5 .', '. . B4 . . . G#4 .']
    for i in range(8):
        s = i * 4 * b; hat(x, b, tram, bs[i], s, .85); hat(x, b, xuong, gd[i], s, .4)
        for p in range(4): dat(x, s + (p + .5) * b, mo(620 if p % 2 else 980), .2)
        if i % 4 == 1:
            for q, m in enumerate((81, 80, 77, 76)): dat(x, s + (1 + q * .25) * b, tranh(m, .8), .22)
def cang(x):
    for i, m in enumerate((57, 57, 62, 64, 57, 60, 62, 64)):
        s = i * 4 * b; dat(x, s, day(m, 4 * b), .5); dat(x, s, day(m + (6 if i % 2 else 7), 4 * b), .34)
        for p in range(8): dat(x, s + p * b / 2, lac(), .5 if p % 2 else .28)
        for p in (0, .3, 2, 2.3): dat(x, s + p * b, kick(), 1.)
        for q in range(4): dat(x, s + (3 + q / 4) * b, xuong(m + 24 + q % 2, .2), .22)
ghi('nhac_man', vong(32 * b, ron), .75, 80, 32 * b); ghi('nhac_nong', vong(32 * b, cang), .7, 80, 32 * b)

# 3. Radio: bài ru ngủ và karaoke bốc lửa, lọc hẹp cho ra tiếng radio cũ
b = 60 / 84; x = np.zeros(int(9 * SR))
for i, k in enumerate('A4 . D5 . E5 D5 A4 . G4 . A4 . . . F#4 . A4 . B4 A4 F#4 . D4 .'.split()):
    if k != '.': dat(x, i * b / 2, hop(NOT(k) + 12), .7)
for i, m in enumerate((50, 57, 62, 55, 59, 62, 50, 57, 54, 50, 57, 62)): dat(x, i * b, hop(m, 1.6), .5)
x = loc(x, 260, 3600) + loc(on(9), 1500, 5000) * .02; x *= np.minimum(1, (9 - T(9)) * .8); ghi('radio_ru', x, .7)
b = 60 / 138; x = np.zeros(int(3.9 * SR))
for i in range(8): dat(x, i * b, kick(), 1.); dat(x, (i + .5) * b, lac(), .7); dat(x, i * b, vo(), .6 * (i % 2)); dat(x, i * b, tram((45, 45, 50, 50, 52, 52, 45, 45)[i], .3), .8)
for i, k in enumerate('A4 A4 C5 . D5 . E5 E5 . D5 C5 D5 A4 . . .'.split()):
    if k != '.': dat(x, i * b / 2, ken(NOT(k), b * .48), .55)
ghi('radio_karaoke', np.tanh(loc(x, 220, 4800) * 1.3), .75)

# 4. Hai cái kết
b = 60 / 126; x = np.zeros(int(5.4 * SR))
for i, k in enumerate('A4 C5 E5 A5 . E5 A5 . C6 . B5 . A5 . . .'.split()):
    if k != '.': dat(x, i * b / 2, xuong(NOT(k), .7), .6); dat(x, i * b / 2, ken(NOT(k) - 12, b * .45), .2)
for i, m in enumerate((45, 52, 53, 50, 52, 52, 45, 45)): dat(x, i * b, tram(m, .4), .8); dat(x, i * b, kick(), .7); dat(x, (i + .5) * b, vo(), .3)
for q, m in enumerate((69, 72, 76, 81, 84, 88)): dat(x, 7 * b + q * .05, tranh(m, 1.6), .32)
ghi('ket_thang', vang(x, .9, .2), .8)
x = np.zeros(int(5 * SR)); s = 0
for m, d in ((62, .42), (61, .42), (60, .42)): dat(x, s, ken(m, d), .7); s += .5
dat(x, s, ken(59, 1.7, 53, 6.5), .8)
for i in range(11): dat(x, s + 1.5 + i * .085 + rng.random() * .03, xuong(88 - i * 2 - rng.integers(0, 3), .3), .5 * .93 ** i)
dat(x, s + 2.75, xuong(57, .6), .6); ghi('ket_thua', vang(x, .6, .15), .8)

# 5. Tiếng động tự tạo
x = np.zeros(int(.7 * SR))
for i in range(9): dat(x, i * .055 + rng.random() * .02, xuong(rng.integers(82, 96), .16), rng.uniform(.4, 1))
ghi('s_xuong', x, .6)
t = T(.62); f = 520 + 330 * np.sin(np.pi * np.minimum(1, t / .5)) - 120 * t; y = sum(np.sin(2 * np.pi * k * np.cumsum(f) / SR) * g for k, g in ((1, .7), (2, 1), (3, .8), (4, .4), (5, .25))); ghi('s_meo', y * np.sin(np.pi * t / .62) ** .6, .55)
t = T(2.6); r = loc(on(2.6), 90, 900); e = np.where(t < 1.3, np.sin(np.pi * t / 1.3) ** 2, 0); y = r * e * (.45 + .55 * np.sign(np.sin(2 * np.pi * 31 * t))); d1 = T(1); dat(y, 1.45, quet(900 + 260 * d1) * np.sin(np.pi * d1) ** 2, .05); ghi('s_ngay', y, .5)
def soi(x):
    for _ in range(80):  # lục bục trầm và thưa, để làm nền chứ không lấn nhạc
        d = rng.uniform(.06, .15); u = T(d); f = rng.uniform(110, 290); dat(x, rng.uniform(0, 8), quet(f * (1 + u / d * .5)) * np.sin(np.pi * u / d) ** 2, rng.uniform(.2, .7))
ghi('s_soi', loc(vong(8, soi, .05), 80, 700), .4, 64, 8)
x = np.zeros(int(1.15 * SR)); u = T(.5); dat(x, 0, loc(on(.5), 500, 3000) * (u / .5) ** 2, .5); u = T(.5); dat(x, .55, loc(on(.5), 700, 8000) * np.exp(-u * 9), 1.6); dat(x, .55, quet(620 - 500 * u) * np.exp(-u * 9), .5); ghi('s_hat_xi', x, .8)
x = np.zeros(int(.5 * SR)); dat(x, 0, mo(300), 1); dat(x, 0, loc(on(.09), 800, 6000) * np.exp(-T(.09) * 50), 1.6); dat(x, .02, xuong(91, .4), .8); ghi('s_cop', x, .85)
for ten, ds in (('s_dung', (81, 85, 88)), ('s_sao', (88, 93))):
    x = np.zeros(int(1 * SR))
    for i, m in enumerate(ds): dat(x, i * .075, xuong(m, .5), .7); dat(x, i * .075, hop(m, .8), .3)
    ghi(ten, x, .6)
x = np.zeros(int(.8 * SR)); dat(x, 0, ken(55, .22), .7); dat(x, .25, ken(51, .42, 49), .8); ghi('s_sai', x, .65)
x = np.zeros(int(.12 * SR)); dat(x, 0, xuong(84, .12), 1); ghi('s_nut', x, .5)
# 5b. Nhạc nền cho các màn rợn: cùng nhịp 92, cùng giọng La thứ, cùng độ dài với nhac_nong nên chồng lên được
b = 60 / 92
def nen_tram(x, ds, g=.5):
    for i, m in enumerate(ds):
        d = 8 * b; t = T(d); y = sum(np.sin(2 * np.pi * hz(m) * q * t + 2 * np.sin(2 * np.pi * .23 * q * t)) / (j + 1) for j, q in enumerate((1, 1.003, 1.5, 2.002))); dat(x, i * d, loc(y, 40, 900) * np.sin(np.pi * t / d) ** .6, g)
def dem(x):  # hộp nhạc lạc giọng: nghĩa địa, nhà cũ, búp bê
    nen_tram(x, (45, 41, 38, 40), .45)
    for i, l in enumerate(('E5 . A5 . C6 . B5 .', 'A5 . . . E5 . . .', 'F5 . A5 . D6 . C6 .', 'B5 . . . G#5 . . .', 'E5 . A5 . C6 . B5 .', 'A5 . . . D#5 . . .', 'F5 . E5 . D5 . C5 .', 'B4 . . . . . E5 .')): hat(x, b, lambda m: hop(m, 1.6) * (1 + .15 * np.sin(2 * np.pi * 4.3 * T(1.6))), l, i * 4 * b, .3)
    for i in range(8): dat(x, i * 4 * b + 2 * b, mo(420), .18)
def khuya(x):  # nhỏ giọt, tích tắc: phòng trọ, thang máy, xe buýt
    nen_tram(x, (33, 33, 38, 40), .7)
    for i in range(32): dat(x, i * b, mo(1500 if i % 2 else 1150), .12)
    for i, l in enumerate(('A4 . . . . . . .', '. . . . G#4 . . .', 'C5 . . . . . . .', '. . B4 . . . . .', 'A4 . . . . . D#5 .', '. . . . E5 . . .', 'F4 . . . . . . .', '. . G#4 . . . B4 .')): hat(x, b, lambda m: tranh(m, 1.6, .2), l, i * 4 * b, .42)
    for i in (1, 3, 5, 7): dat(x, i * 4 * b, tram(45, .5), .5)
def lanh(x):  # trống không và lạnh: ma-nơ-canh, gương, nhà xác
    nen_tram(x, (33, 34, 33, 32), .75)
    for i, (m, q) in enumerate(((69, 70), (68, 72), (69, 75), (64, 65), (69, 70), (76, 75), (72, 71), (68, 64))): dat(x, i * 4 * b + b, hop(m, 2.4), .34); dat(x, i * 4 * b + 2.5 * b, hop(q, 2.4), .26); dat(x, (i * 4 + 3.5) * b, xuong(m + 12, .4), .1)
    for i in range(8): dat(x, i * 4 * b, kick(), .55); dat(x, (i * 4 + .4) * b, kick(), .35)
ghi('nhac_dem', vong(32 * b, dem, .3), .75, 80, 32 * b); ghi('nhac_khuya', vong(32 * b, khuya, .3), .7, 80, 32 * b); ghi('nhac_lanh', vong(32 * b, lanh, .35), .75, 80, 32 * b)
# 5c. Tiếng động cho màn 2 tới 10
def go(f, n=3, cach=.24):
    x = np.zeros(int((n * cach + .5) * SR))
    for i in range(n): dat(x, i * cach, quet(f * (1 + .5 * np.exp(-T(.2) * 60))) * np.exp(-T(.2) * 30), 1); dat(x, i * cach, loc(on(.05), 600, 4000) * np.exp(-T(.05) * 90), 1.2)
    return x
ghi('s_go_cua', vang(go(150), .4, .15), .7); x = go(210, 3, .2)
for i in range(3): dat(x, i * .2, np.sin(2 * np.pi * 640 * T(.3)) * np.exp(-T(.3) * 16) + .5 * np.sin(2 * np.pi * 1013 * T(.3)) * np.exp(-T(.3) * 20), .3)
ghi('s_go_tu', vang(x, .8, .3), .7)
t = T(1.3); y = np.sign(np.sin(2 * np.pi * np.cumsum(62 + 14 * np.sin(2 * np.pi * 1.1 * t)) / SR)) * (.6 + .4 * np.sin(2 * np.pi * 23 * t)); ghi('s_gam', loc(y + on(1.3) * .5, 90, 900) * np.sin(np.pi * t / 1.3) ** .5, .7)
x = np.zeros(int(1.3 * SR))
for i in (0, .62): u = T(.5); dat(x, i, quet(880 + 260 * np.sin(np.pi * u / .5) - 200 * u) * np.sin(np.pi * u / .5), .8)
ghi('s_ren', x, .35)
t = T(1.8); ghi('s_may_say', (loc(on(1.8), 500, 5000) + .5 * loc(np.sign(np.sin(2 * np.pi * 190 * t)), 200, 2500)) * np.minimum(1, t * 5) * np.minimum(1, (1.8 - t) * 5), .35)
t = T(1.6); f = 1900 - 700 * t; ghi('s_phanh', loc(quet(f) * .7 + quet(f * 1.51) * .5 + on(1.6) * .25, 500, 7000) * np.minimum(1, t * 20) * np.exp(-t * 1.6), .55)
x = np.zeros(int(.9 * SR)); u = T(.75); dat(x, 0, loc(on(.75), 300, 2600) * (.5 + .5 * np.sign(np.sin(2 * np.pi * (18 + 10 * u) * u))) * np.minimum(1, u * 9), 1); ghi('s_hut', x, .5)
t = T(.22); ghi('s_bip', np.sin(2 * np.pi * 1320 * t) * np.minimum(1, (.22 - t) * 30), .4)
t = T(2.2); ghi('s_ron_ren', vang(loc(sum(np.sin(2 * np.pi * f * (1 + .01 * np.sin(2 * np.pi * 5 * t)) * t) for f in (311, 330, 349, 466, 494)) * np.sin(np.pi * t / 2.2) ** 2, 200, 3000), 1, .4), .5)
# 6. Tiếng thu sẵn lấy từ kho âm của Xưởng Short (SFX Kit by Wyzowl, CC0) và vài tiếng tự tạo ở đó
K = sys.argv[1] if len(sys.argv) > 1 else ''
if K:
    for ten, f, v in (('s_cam', 'w_pop_medium_bubble', .5), ('s_tha', 'w_swish_hard', .5), ('s_da', 'w_foley_glass_touch', .8), ('s_bang', 's_dong_bang', .5), ('s_rau', 'w_foley_fabric_slide', .7), ('s_got', 'w_props_scissors', .7), ('s_lua', 's_lua_chay', .7), ('s_nuoc', 'w_props_splash', .7), ('s_muoi', 's_kim_loai', .6), ('s_nap', 'w_move_spring', .7), ('s_xoay', 'w_move_spin', .6), ('s_bat_ngo', 'w_sting_bold_short', .75), ('s_tim', 's_tim_dap', .7), ('s_cong_tac', 'w_mechanical_switch_heavy', .7), ('s_vo_tay', 'w_celebration_applause_small', .5), ('s_ron', 's_buoc_chan', .35), ('s_nuot', 's_nuot', .6), ('s_khoa', 'w_mechanical_lock_light', .6), ('s_giat_minh', 's_giat_minh', .75), ('s_cuoi_ma', 's_cuoi_ma', .55), ('s_ken_tram', 's_ken_tram', .7), ('s_chop', 's_dien_giat', .5), ('s_boom', 'w_boom_hit_strong', .7), ('s_keng', 'w_cinematic_metal_big', .55), ('s_giay', 'w_foley_paper_touch', .6), ('s_ting', 'w_tone_ding_mid', .55), ('s_dien_thoai', 'w_phone_ring_modern', .45), ('s_chup', 'w_mechanical_shutter_heavy', .6), ('s_viet', 'w_writing_pencil_draw', .6), ('s_bang_keo', 'w_props_tape', .6), ('s_nut_kinh', 's_kinh_vo', .5), ('s_cua', 's_cua_ket', .5), ('s_bien_mat', 'w_appear_poof', .5), ('s_gio', 's_gio_rit', .5), ('s_chuong', 'w_props_doorbell', .5), ('s_tut', 'w_digital_power_down', .5), ('s_vali', 'w_props_zip', .6), ('s_gam_nhe', 'w_bass_rumble_short', .6)):
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{K}/{f}.ogg', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; ghi(ten, np.frombuffer(r, '<f4'), v)
json.dump(D, open(f'{O}/am.json', 'w'), indent=0)
