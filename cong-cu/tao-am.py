# Làm toàn bộ tiếng của game. Chạy: python3 cong-cu/tao-am.py <thư mục am của Xưởng Short>. Kết quả ra public/am.
# Tiếng thật lấy từ kho CC0 của Xưởng Short, nhạc nền, nhịp tim và hộp nhạc thì soạn bằng code.
import numpy as np, subprocess, sys, os, json, wave
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../public/am'); X = sys.argv[1]; rng = np.random.default_rng(7); D = {}
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
loc = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
thap = lambda x, f: sosfilt(butter(3, f, 'low', fs=SR, output='sos'), x)
cao = lambda x, f: sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
on = lambda d: rng.uniform(-1, 1, int(d * SR))
quet = lambda f: np.sin(2 * np.pi * np.cumsum(f) / SR)
def dat(x, s, y, g=1.):
    i = int(s * SR); k = min(len(y), len(x) - i)
    if k > 0: x[i:i + k] += y[:k] * g
def vang(x, d=1.6, g=.35):
    t = T(d); h = rng.normal(size=len(t)) * np.exp(-t * 5 / d); h = loc(h, 180, 4200); h /= np.sqrt((h ** 2).sum()); y = fftconvolve(x, h) * g; y[:len(x)] += x; return y
def lay(f, toc=1., d=None):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{X}/{f}.ogg', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; x = np.frombuffer(r, np.float32).astype(float); x = x / (np.abs(x).max() + 1e-9)
    if toc != 1: x = np.interp(np.arange(0, len(x) - 1, toc), np.arange(len(x)), x)
    return x[:int(d * SR)] if d else x
def ghep(d, *m):
    x = np.zeros(int(d * SR))
    for s, y, g in m: dat(x, s, y, g)
    return x
HP = butter(4, 88, 'high', fs=SR, output='sos')
def gioihan(y, tran):  # chặn đỉnh êm, không bẻ sóng nên không rè
    from scipy.ndimage import maximum_filter1d, gaussian_filter1d
    e = maximum_filter1d(np.abs(y), int(.008 * SR)); return y * gaussian_filter1d(np.minimum(1, tran / np.maximum(e, 1e-6)), .003 * SR)
def ghi(ten, x, dinh=.8, kbps=72, lap=0):  # tiếng nào cũng bỏ phần dưới 88 Hz: loa điện thoại không phát được, cố phát là rè
    x = np.asarray(x, float); x = sosfilt(HP, np.r_[x, x])[len(x):] if lap else sosfilt(HP, x); x = x / (np.abs(x).max() + 1e-9) * min(dinh, .88)
    if lap: k = int(.25 * SR); x = np.r_[x[-k:], x, x[:k]]
    else: m = min(1200, len(x) // 4); x = x.copy(); x[-m:] *= np.linspace(1, 0, m)
    w = wave.open('/tmp/z.wav', 'wb'); w.setparams((1, 2, SR, 0, 'NONE', '')); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/z.wav', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', f'{O}/{ten}.mp3'], check=True); D[ten] = {'lap': round(lap, 5)} if lap else {}
def vong(d, x):  # gộp đuôi vang vào đầu cho vòng lặp liền
    n = int(round(d * SR)); y = x[:n].copy(); r = x[n:2 * n]; y[:len(r)] += r; return y
for f in os.listdir(O):
    if f.endswith('.mp3'): os.remove(f'{O}/{f}')

# ---- nhịp tim
def bup(f0, d=.24): t = T(d); f = f0 + 50 * np.exp(-t * 40); return (quet(f) + .4 * quet(2 * f) + .12 * quet(3 * f)) * np.exp(-t * 19) * np.minimum(1, t * 160) * np.minimum(1, (d - t) * 40)
def tim(x, s, g=1.): dat(x, s, bup(98), g); dat(x, s + .24, bup(118, .2), g * .6)
def vongtim(n, b): x = np.zeros(int(n * b * SR)); [tim(x, i * b + .02) for i in range(n)]; return x
ghi('tim_cham', vongtim(4, 1.05), .8, 64, 4.2); ghi('tim_nhanh', vongtim(6, .56), .8, 64, 6 * .56)
x = np.zeros(int(3 * SR)); tim(x, .05); ghi('s_tim1', vang(x, 2.2, .4)[:3 * SR], .9)
# ---- nền u ám: hai nốt trầm lệch nhau, thỉnh thoảng một nốt hộp nhạc lạc giọng ở xa
def u(m, d, r=.07, p=0): t = T(d); f = hz(m); return sum(np.sin(2 * np.pi * f * q * t + p + q * 3) / a for q, a in ((1, 1), (1.004, 1.2), (2.003, 3.2), (3.01, 6))) * (.7 + .3 * np.sin(2 * np.pi * r * t + p))
def hop(m, d=2.6, lech=1.): t = T(d); f = hz(m) * lech; return (np.sin(2 * np.pi * f * t) + .32 * np.sin(2 * np.pi * f * 2.01 * t) + .18 * np.sin(2 * np.pi * f * 5.42 * t) * np.exp(-t * 10)) * np.exp(-t * 2.4) * np.minimum(1, t * 900)
L = 32.; x = np.zeros(int((L + 5) * SR)); t = T(L); w = lambda c: np.sin(2 * np.pi * c / L * t)  # mọi dao động chẵn vòng
def deu(m, c, a): k = round(hz(m) * L) / L; return np.sin(2 * np.pi * k * t + a) * (.65 + .35 * w(c))
nen = .8 * deu(45, 2, 0) + .7 * deu(45.07, 3, 1) + .55 * deu(52, 3, 2) + .45 * deu(51.02, 5, .5) * (.5 + .5 * w(1)) + .22 * deu(57.04, 4, 1.2) + .12 * deu(64, 3, .4); gio = loc(on(L + 1), 260, 720)[:len(t)] * (.5 + .5 * w(4)) * .8; k = int(.5 * SR); gio[:k] = gio[:k] * np.linspace(0, 1, k); gio[-k:] *= np.linspace(1, 0, k)
x[:len(t)] += nen * .3 + gio * .22; xa = np.zeros_like(x)
for s, m, q in ((3, 76, 1), (3.7, 75, .985), (11.5, 72, 1.01), (17.2, 76, .99), (18.1, 71, 1), (26, 68, 1.015), (26.6, 75, .98)): dat(xa, s, hop(m, 3, q), .16)
for s in (8.2, 22.7): dat(xa, s, thap(lay('k_cua_ket_2', .5), 1500), .12)
ghi('nhac_tu', vong(L, x + vang(xa, 3, .9)[:len(x)]), .72, 72, L)
# lớp căng: dây rít cao dần, chồng lên khi bà nghe thấy nhiều
def ret(m, c, a): k = round(hz(m) * L) / L; return sum(np.sin(2 * np.pi * k * j * t + a * j + 2.2 * np.sin(2 * np.pi * 5 * t + a)) / j for j in range(1, 7)) * (.55 + .45 * w(c))
y = ret(81, 6, 0) + .9 * ret(82.1, 7, 1) + .7 * ret(75.05, 5, 2) + .8 * ret(87.9, 8, 3); ghi('nhac_cang', loc(np.r_[y, y], 500, 5200)[len(y):] * (.7 + .3 * np.sin(2 * np.pi * 9 * t)) + nen * .5, .5, 72, L)
# hộp nhạc của bà: điệu ru tự đặt, lên dây chậm dần, hơi lạc
b = .46; giai = '76 . 79 76 74 . 72 . 74 . 76 74 72 . 69 . 72 . 74 76 79 . 76 . 74 72 74 . 72 . . . 69 . 72 74 76 . 74 . 72 . 74 72 69 . 67 . 69 . 72 69 67 . 64 . 67 69 72 . 69 . . .'.split(); L2 = len(giai) * b / 2; x = np.zeros(int((L2 + 4) * SR))
for i, m in enumerate(giai):
    if m != '.': dat(x, i * b / 2 + rng.uniform(0, .025), hop(int(m), 2.6, 1 + rng.uniform(-.006, .006)), .5)
    if i % 8 == 0: dat(x, i * b / 2, hop([57, 60, 57, 55, 57, 53, 55, 57][i // 8], 2.6), .3)
    dat(x, i * b / 2, cao(on(.012), 3500) * np.linspace(1, 0, int(.012 * SR)), .03)
ghi('ru', vong(L2, vang(x, 1.6, .5)), .72, 72, L2)
# trang chủ: mưa, nền u ám và hộp nhạc ở xa
R = 32.; x = np.zeros(int((R + 5) * SR)); x[:len(t)] += nen * .3
for i, m in enumerate(giai):
    if m != '.' and i < 60: dat(x, 1 + i * .5, hop(int(m) - 5, 2.8, .992), .2)
m1 = lay('nen_mua'); m1 = np.tile(m1, 5)[:int((R + .5) * SR)]; k = int(.5 * SR); m1[:k] = m1[:k] * np.linspace(0, 1, k) + m1[-k:] * np.linspace(1, 0, k); m1 = m1[:int(R * SR)]
y = vong(R, vang(x, 2.6, .7)); ghi('nhac_bia', y / np.abs(y).max() * .8 + m1 * .16, .8, 80, R)
m2 = lay('nen_mua'); ghi('nen_mua', m2, .7, 72, len(m2) / SR)
# ---- tiếng trong màn
go = lay('k_go_cua_1', .8); ghi('s_go3', vang(ghep(1.7, (0, go, 1), (.42, go, .95), (.84, lay('k_go_cua_2', .8), 1.05)), .7, .4), .95)
ghi('s_cot_ket', vang(ghep(3, (0, lay('s_cua_ket', .8), 1)), .9, .35), .85)
ghi('s_lanh', vang(ghep(3.4, (0, lay('k_nen_ma_3', 1, 3) * np.linspace(1, 0, int(3 * SR)), .7), (.1, hop(63, 3, .99), .25), (.1, hop(64, 3, 1.01), .25)), 1.6, .5), .7)
set_ = lay('x_thunder_1'); ghi('s_set', ghep(4, (0, set_, 1), (0, lay('k_set_danh_1'), .7)), .95); ghi('s_set_xa', thap(ghep(4, (.5, lay('k_set_danh_1', .75), 1)), 420), .5)
ghi('s_goi', ghep(.6, (0, thap(lay('k_dam_1'), 700), 1), (0, lay('w_foley_fabric_touch'), .5)), .7)
reo = np.tile(lay('w_time_alarm'), 1); ghi('s_reo_bit', thap(reo, 480) * np.linspace(1, .3, len(reo)), .5)
for i, (f, q) in enumerate((('k_san_ket_1', .8), ('k_san_ket_2', .72), ('k_san_ket_3', .78)), 1): ghi(f's_san{i}', vang(lay(f, q), .6, .3), .75)
ghi('s_mo_cs', ghep(1.3, (0, lay('w_foley_wood_slide', .8), .8), (.25, lay('k_cua_mo_1'), .9), (.3, lay('w_foley_fabric_slide'), .7)), .8)
ghi('s_ren', vang(ghep(2.4, (0, lay('x_zombie_2', .92), .8)), 1.1, .5), .6); ghi('s_gao', vang(ghep(2, (0, lay('x_scream_1', .74), .8), (0, lay('x_zombie_1', .8), .5)), 1, .45), .85)
ghi('s_vai', lay('w_foley_fabric_slide'), .7); th = lay('k_tho_manh_1', .62); ghi('s_tho', vang(ghep(2.2, (0, th, .8), (1.05, th, 1)), .5, .25), .7)
ghi('s_nap', ghep(.9, (0, lay('k_chia_khoa_1'), .5), (.15, lay('x_creak2', 1.5), .7)), .6)
ghi('s_sap', vang(ghep(1.6, (0, lay('k_cua_dong_1', .8), 1), (0, lay('k_dam_manh_1', .7), .9), (.35, lay('w_mechanical_lock_heavy'), .7)), .8, .35), .95)
ghi('s_ram', vang(ghep(1.2, (0, lay('k_dam_manh_1', .62), 1), (0, lay('k_boom_1'), .7), (.02, lay('k_cua_dong_2', .7), .6)), .8, .35), .95)
ghi('s_chom', ghep(1.4, (0, lay('k_giat_manh_1'), .6), (.05, lay('w_boom_hit_strong'), 1)), .9)
ghi('s_cong_tac', lay('k_cong_tac_1'), .8); ghi('s_chop', ghep(.8, (0, lay('k_giat_hinh_1'), .7), (.18, lay('k_giat_hinh_2'), .6), (.4, lay('k_giat_hinh_1', 1.2), .5)), .55)
hu = ghep(2.4, (0, lay('x_scream_1'), 1), (0, lay('k_giat_minh_1'), .9), (0, lay('k_boom_1', .7), 1), (0, lay('k_tieng_het_5', .7), .6)); ghi('s_hu', gioihan(hu, .75), .92, 96)
ghi('s_tin', lay('w_notification_message_in_clear'), .8); ghi('s_rung', lay('w_phone_vibrate_table'), .8); ghi('s_xe', ghep(1, (0, lay('k_vai_1', .8), 1), (.12, lay('k_vai_3', .7), 1)), .8)
bi = [lay(f'k_da_lan_{i}', 1.6) for i in (1, 2, 3)]; ghi('s_vo', ghep(1.6, (0, lay('s_kinh_vo'), 1), (0, lay('k_kinh_vo_2'), .8)), .95)
x = np.zeros(int(3.2 * SR)); v = [cao(np.sin(2 * np.pi * f * T(.05)) * np.exp(-T(.05) * 90), 900) for f in (2300, 2900, 3500, 4100)]
for i in range(90): s = 3 * (i / 90) ** 1.25 + rng.uniform(0, .04); dat(x, s, v[i % 4], (1 - i / 95) * rng.uniform(.3, 1))
for i in range(5): dat(x, .3 + i * .5, bi[i % 3], .5 - i * .07)
ghi('s_lan', x, .7)
ghi('s_ngung', ghep(2, (0, thap(lay('x_ngung_gio'), 900), 1)), .55); ghi('s_boom', vang(ghep(2.6, (0, lay('k_boom_1', .6), 1), (0, lay('w_cinematic_drum_big'), 1)), 2, .4), .95)
ghi('s_chim', ghep(3, (0, lay('nen_chim', 1, 3), .8)), .5)
# ---- tiếng của nút bấm
ghi('s_nut', ghep(.25, (0, thap(lay('k_go_cua_3'), 1800), 1)), .5); ghi('s_cam', lay('w_foley_fabric_touch'), .6); ghi('s_tha', ghep(.4, (0, thap(lay('k_go_cua_2', 1.2), 2200), 1)), .5)
ghi('s_dung', vang(hop(72, 1.2) * .6 + np.r_[np.zeros(3000), hop(79, 1.2)[:-3000]] * .5, .8, .4), .5); ghi('s_sai', vang(hop(51, 1) + hop(52, 1), .6, .3), .5); ghi('s_sao', vang(hop(84, 1.4) + .4 * hop(91, 1.4), 1, .5), .55)
# ---- thêm cho màn 2 tới 10. k(loại, thứ tự) lấy tiếng theo tên loại trong kho
MUC = json.load(open(f'{X}/muc.json')); k = lambda ten, i=0, toc=1., d=None: lay(MUC['sfx'][ten][i]['f'], toc, d)
def nho(ten, x, to=.75): x = np.asarray(x, float); e = np.abs(x) > .02 * np.abs(x).max(); a = int(np.argmax(e)); ghi(ten, x[max(0, a - 300):], to)
nho('s_uc', lay('x_drink_2')); nho('s_nho', ghep(2.4, *[(.15 + j * .42, k('nho_giot', j % len(MUC['sfx']['nho_giot'])), 1 - j * .12) for j in range(5)]), .7); nho('s_chia', k('chia_khoa', 0)); nho('s_vut', k('vung_gay', 0, .8)); nho('s_vut', k('vung_gay', 1, .75), .8)
nho('s_tv', ghep(1.6, (0, k('cong_tac'), .8), (.05, k('nhieu', 0, 1, 1.5), .5)), .6); nho('s_rac', ghep(.8, (0, k('go_gay'), 1), (.1, k('go_gay', -1, 1.2), .8), (.2, lay('k_da_vo_1', 1.3), .5)), .9); nho('s_bip', k('go_phim'), .6); nho('s_bang', ghep(1.2, (0, k('keo_gian'), .5), (0, k('keo_khoa'), .9)), .75)
nho('s_muoi', k('lac_lo') if 'lac_lo' in MUC['sfx'] else k('rac_muoi'), .7); nho('s_soi', ghep(2.6, (0, k('xa_nuoc', 0, 1, 1), .5), (.1, k('nuoc_soi', 0, 1, 2.4), 1)), .7); nho('s_do_vo', ghep(1.4, (0, k('sup_do', 0, 1, 1.3), .7), (.1, k('go_dau'), .8), (.3, k('go_dau', -1), .6), (.45, k('go_dau', 0, 1.2), .5)), .8); nho('s_u_tai', k('u_tai', 0, 1, 3), .4)
nho('s_cho', ghep(1.6, (0, k('cho_sua'), 1), (.5, k('cho_sua', -1), .8)), .75); nho('s_xich', k('xich', 0), .65); nho('s_go1', ghep(.6, (0, k('dam', 3), 1), (0, k('go_dau'), .5)), .85); nho('s_coi', vang(k('coi_tau', 0, .9, 3), 1.6, .35), .7)
chg = k('chuong_do', 0); nho('s_kin', ghep(2.4, *[(j * .42, chg, 1) for j in range(5)]), .55); tau = k('tau_chay', 0); nho('s_tau', ghep(6.4, *[(j * len(tau) / SR * .92, tau, 1) for j in range(int(6.4 * SR / len(tau)) + 1)], (0, k('coi_tau', 0, 1, 2.5), .5), (0, thap(on(6.2), 160), .7)), .95)
nho('s_nhai', ghep(1.3, (0, lay('x_eat_1'), 1), (.5, lay('x_eat_3'), .9)), .75); nho('s_chuong_xe', k('chuong_xe')); nho('s_cuon', ghep(1.8, *[(j * .11, k('xich', j % 2, 1.2), .6) for j in range(12)], (0, k('truot'), .5)), .8); nho('s_bat_lon', ghep(.9, (0, k('nut_chai'), .7), (.08, k('xi_hoi', 0, 1, .7), .6)), .7)
nho('s_xe_toi', ghep(3, (0, k('no_may', 0, 1, 2.8), 1), (1.6, k('phanh_xe', 0, 1, .9), .3)), .7); nho('s_khoa_xe', ghep(.6, (0, lay('w_mechanical_lock_heavy'), 1), (.02, lay('k_khoa_cua_1'), .7)), .9); nho('s_phanh', ghep(2.2, (0, k('phanh_xe', 0, 1, 1.8), 1), (1.2, k('dam_manh', 1, .8), .8)), .95); nho('s_lach', k('mo_khoa'), .6); nho('s_tom', vang(lay('x_splash_1', .9), .8, .3), .75)
nho('s_viet', lay('w_writing_chalk_write'), .7); trg = np.r_[quet(70 + 90 * np.exp(-T(.9) * 26)) * np.exp(-T(.9) * 5.5)]; trg += thap(on(.9), 900) * np.exp(-T(.9) * 40) * .5; nho('s_trong', vang(trg, 1.8, .5), .95)
nho('s_cuoi_be', vang(np.interp(np.arange(0, 1.6 * SR), np.arange(len(lay('x_laugh_1'))), lay('x_laugh_1')) if 0 else lay('x_laugh_1', 1.25, 1.8), 1.2, .5), .4); nho('s_lua', k('bat_lua'), .7); nho('s_cat', lay('w_props_scissors'), .75)
def lap(ten, x, to=.6, kb=72):  # nối đuôi vào đầu để lặp không nghe vết nối
    x = np.asarray(x, float); m = int(.4 * SR); y = x[:-m].copy(); y[:m] = y[:m] * np.linspace(0, 1, m) + x[-m:] * np.linspace(1, 0, m); ghi(ten, y, to, kb, len(y) / SR)
lap('nen_gio', lay('nen_gio')); lap('nen_de', lay('nen_de'), .4); hum = sum(np.sin(2 * np.pi * 50 * j * T(8)) / j ** 1.4 for j in (1, 2, 3, 4, 6)) * (1 + .06 * np.sin(2 * np.pi * .5 * T(8))); lap('nen_u', hum + .5 * thap(on(8), 300) * 2, .35)
may = thap(on(12), 130) * 5 * (1 + .15 * np.sin(2 * np.pi * .25 * T(12))) + .5 * sum(np.sin(2 * np.pi * 38 * j * T(12) + .3 * np.sin(2 * np.pi * .5 * T(12))) / j for j in (1, 2, 3)); lap('nen_xe', may, .5)
json.dump(D, open(f'{O}/am.json', 'w')); print(len(D), sum(os.path.getsize(f'{O}/{k}.mp3') for k in D) // 1000, 'KB')
