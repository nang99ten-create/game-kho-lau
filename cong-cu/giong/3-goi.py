# Pha giọng (bà Nghe thì thào, Bin nói đều đều, gấu như đồ chơi, mẹ như qua điện thoại) rồi gói thành am/noi/m<số>.mp3 và js/noi-bang.js.
import json, os, subprocess, numpy as np, pyworld as pw
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public'); rng = np.random.default_rng(3)
loc = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def the(x, cao=1., deu=0., tho=0., cham=1., hoi=0.):  # cao độ, nói đều, độ thì thào, nói chậm, giọng hơi
    f, t = pw.harvest(x, SR, f0_floor=70, f0_ceil=600); sp = pw.cheaptrick(x, f, t, SR); ap = pw.d4c(x, f, t, SR); co = f > 0; m = np.exp(np.log(f[co]).mean()) if co.any() else 1; g = f.copy(); g[co] = m * (f[co] / m) ** (1 - deu) * cao; k = 5. * cham
    y = pw.synthesize(g, sp, np.clip(ap + hoi, 0, 1), SR, k)
    if tho: w = pw.synthesize(np.zeros_like(f), sp, np.ones_like(ap), SR, k); w = loc(w, 350, 9000); n = min(len(y), len(w)); r = lambda q: np.sqrt((q ** 2).mean()) + 1e-9; y = y[:n] * (1 - tho) + w[:n] * r(y) / r(w) * tho * 1.25
    return y
def vang(x, d=1.2, g=.3):
    t = np.arange(int(d * SR)) / SR; h = rng.normal(size=len(t)) * np.exp(-t * 5 / d); h = loc(h, 250, 4500); h /= np.sqrt((h ** 2).sum()); y = fftconvolve(np.r_[x, np.zeros(int(d * SR * .7))], h)[:len(x) + int(d * SR * .7)] * g; y[:len(x)] += x; return y
CHAM = {'À... ơi...': 2.3, 'Nghe... thấy... rồi.': 1.9, 'Cháu đang ôm': 1.35, 'bà chỉ nghe có một': 1.3, 'Chị nhốt bà lại': 1.22, 'Lần sau chị': 1.18, 'bà đi ngang em': 1.12, 'Bin ngủ với mẹ': 1.12}  # câu cần nói chậm hơn
def pha(c, x):
    a = c['ai']; ch = next((v for k, v in CHAM.items() if k in c['chu']), None)
    if a == 'ba': y = the(x, .86, .2, .4, ch or 1.2, 0); z = the(x, .5, .5, .2, ch or 1.2); n = min(len(y), len(z)); y = y[:n]; y[int(.03 * SR):] += z[:n - int(.03 * SR)] * .14; return vang(y, 1.3, .24), .5
    if a == 'bin': y = the(x, 1.02, .55, .08, ch or 1.05); return (vang(y, .8, .2), .2) if c['o'] in ('thang', 'thua') else (y, 0)
    if a == 'gau': y = loc(the(x, 1.18, .1, 0, 1.05), 420, 4200); t = np.arange(len(y)) / SR; return vang(y * (1 + .25 * np.sin(2 * np.pi * 7 * t)), .5, .2), .1
    if a == 'me': return loc(the(x, 1, 0, 0, ch or 1), 280, 3600), 0
    return (the(x, 1, 0, .34, 1.0) if c['cx'] == 'thi_tham' else the(x, 1, 0, .16)), 0
if __name__ == '__main__':
    ds = json.load(open('/tmp/gg/ds.json')); bang = {}; os.makedirs(P + '/am/noi', exist_ok=True)
    for so in sorted({c['so'] for c in ds}):
        ph, t, b = [], 0, {}
        for c in [c for c in ds if c['so'] == so]:
            x = np.fromfile(c['f'], '<i2').astype(float) / 32768; k = SR // 100; cat = lambda x: (lambda e: (max(0, np.where(e > e.max() * .045)[0][0] - 3), np.where(e > e.max() * .045)[0][-1] + 4))(np.abs(x[:len(x) // k * k]).reshape(-1, k).max(1)); a, z = cat(x); x = x[a * k:z * k + k * 2]; y, duoi = pha(c, x)
            e = np.abs(y[:len(y) // k * k]).reshape(-1, k).max(1); d = (np.where(e > e.max() * (.13 if duoi else .05))[0][-1] + 4) / 100; r = np.sqrt((y[np.abs(y) > .02] ** 2).mean()); y = np.tanh(y * .16 / r * 1.05) * .95; m = min(600, len(y)); y[-m:] *= np.linspace(1, 0, m)
            b[c['ai'] + '|' + c['chu']] = [round(t / SR, 2), round(float(min(d, len(y) / SR)), 2)]; q = int(np.ceil((len(y) + .3 * SR) / 441)) * 441; ph.append(np.r_[y, np.zeros(q - len(y))]); t += q
        x = np.concatenate(ph).astype(np.float32); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', '32000', '-b:a', '56k', f'{P}/am/noi/m{so}.mp3'], input=x.tobytes(), check=True); x.tofile('/tmp/gg/tat.raw'); bang[so] = b; print(so, len(b), 'câu', round(t / SR, 1), 'giây', os.path.getsize(f'{P}/am/noi/m{so}.mp3') // 1000, 'KB'); print('nghe thử: /tmp/gg/tat.raw')
    open(P + '/js/noi-bang.js', 'w').write('// Tự sinh bằng cong-cu/giong, đừng sửa tay. Câu: [bắt đầu ở giây nào trong file, nói bao lâu]\nexport const NOI = ' + json.dumps(bang, ensure_ascii=False, separators=(',', ':')) + ';\n')
