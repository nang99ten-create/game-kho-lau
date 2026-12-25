# Tiếng thêm cho màn 21-30. Chạy: python3 cong-cu/tao-am-3.py <thư mục am của Xưởng Short>
import os, json
H = os.path.dirname(os.path.abspath(__file__)); exec(open(H + '/tao-am.py').read().split("for f in os.listdir(O):")[0].replace('os.path.abspath(__file__)', 'os.path.abspath(H + "/x")'))
# bào gỗ: tiếng sột kéo dài rồi tắt
t = T(.5); ghi('s_bao', ghep(.6, (0, loc(on(.5), 1100, 5200) * np.minimum(1, t * 9) * np.minimum(1, (.5 - t) * 12) * (.7 + .3 * np.sin(2 * np.pi * 34 * t)), 1)), .4)
# hắt xì
t = T(.32); a = T(.3); ghi('s_nhay_mui', ghep(.9, (0, loc(on(.3), 1500, 4200) * a * 2, .3), (.36, cao(on(.32), 1800) * np.exp(-t * 11), 1), (.36, loc(on(.2), 500, 1500) * np.exp(-T(.2) * 16), .8)), .5)
def cong(f, d, r): t = T(d); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * r * (1 + .4 * i)) / (i + 1) for i, k in enumerate((1, 2.76, 5.4)))
cach = lambda f: cong(f, .16, 34) * .5 + thap(on(.16), 700) * np.exp(-T(.16) * 30) * 1.5
ghi('s_xinh', ghep(.4, (0, cach(410), 1), (.11, cach(340), .75)), .6)  # bánh tàu qua chỗ nối ray
ghi('s_khop', ghep(.6, (0, lay('k_buoc_go_2'), .8), (0, cong(620, .3, 14), .35), (.05, cong(930, .4, 10), .3)), .6)
t = T(.26); ghi('s_truot', ghep(.3, (0, loc(on(.26), 300, 1600) * np.hanning(len(t)), 1)), .4)
ghi('s_guoc', ghep(.4, (0, cong(520, .12, 40), .9), (0, thap(on(.1), 900) * np.exp(-T(.1) * 45), 1), (.13, cong(470, .1, 48), .5)), .6)  # guốc gỗ
t = T(.16); ghi('s_ket_nho', ghep(.2, (0, loc(np.sign(np.sin(2 * np.pi * np.cumsum(160 + 60 * t / .16) / SR)), 500, 2600) * np.hanning(len(t)), 1)), .25)
ghi('s_dong_dinh', vang(ghep(.7, (0, lay('k_bua_1'), 1)), .8, .3), .75)
# trong toa tàu: ù ù và tiếng bánh sắt xa xa
d = 7.2; k = int((d + 1) * SR); y = loc(on(d + 1), 95, 420) * (.7 + .3 * np.sin(2 * np.pi * np.arange(k) / SR * 5 / d)) * .8
for i in range(8): dat(y, i * .9, thap(cach(300), 900), .22); dat(y, i * .9 + .12, thap(cach(260), 900), .16)
ghi('nen_tau', vong(d, y), .4, 64, d)
C = json.load(open(O + '/am.json')); C.update(D); json.dump(C, open(O + '/am.json', 'w')); print(D)
