# Pha giọng (bà Nghe thì thào, Bin nói đều đều, gấu như đồ chơi, mẹ như qua điện thoại) rồi gói thành am/noi/m<số>.mp3 và js/noi-bang.js.
import json, os, sys, subprocess, numpy as np, pyworld as pw
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public'); rng = np.random.default_rng(3)
loc = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def the(x, cao=1., deu=0., tho=0., cham=1., hoi=0.):  # cao độ, nói đều, độ thì thào, nói chậm, giọng hơi
    f, t = pw.harvest(x, SR, f0_floor=70, f0_ceil=600); sp = pw.cheaptrick(x, f, t, SR); ap = pw.d4c(x, f, t, SR); co = f > 0; m = np.exp(np.log(f[co]).mean()) if co.any() else 1; g = f.copy(); g[co] = m * (f[co] / m) ** (1 - deu) * cao; k = 5. * cham
    y = pw.synthesize(g, sp, np.clip(ap + hoi, 0, 1), SR, k)
    if tho: w = pw.synthesize(np.zeros_like(f), sp, np.ones_like(ap), SR, k); w = loc(w, 350, 9000); n = min(len(y), len(w)); r = lambda q: np.sqrt((q ** 2).mean()) + 1e-9; y = y[:n] * (1 - tho) + w[:n] * r(y) / r(w) * tho * 1.25
    return y
cao = lambda x: sosfilt(butter(2, 95, 'high', fs=SR, output='sos'), x)
def vang(x, d=1.2, g=.3):
    t = np.arange(int(d * SR)) / SR; h = rng.normal(size=len(t)) * np.exp(-t * 5 / d); h = loc(h, 250, 4500); h /= np.sqrt((h ** 2).sum()); y = fftconvolve(np.r_[x, np.zeros(int(d * SR * .7))], h)[:len(x) + int(d * SR * .7)] * g; y[:len(x)] += x; return y
CHAM = {'À... ơi...': 2.3, 'Nghe... thấy... rồi.': 1.9, 'Cháu đang ôm': 1.35, 'bà chỉ nghe có một': 1.3, 'Chị nhốt bà lại': 1.22, 'Lần sau chị': 1.18, 'bà đi ngang em': 1.12, 'Bin ngủ với mẹ': 1.12, 'Một... hai... ba...': 1.5, 'Chín... mười!': 1.35, 'không có tim.': 1.25, 'Thấy chị rồi': 1.2, 'Dạ, con ra liền': 1.25, '...con... ngủ': 1.4, 'Ra xách đồ': 1.12,
        'Hai chị em mua gì': 1.15, 'Chị hé kìa': 1.25, 'Tám... chín... mười': 1.9, 'Em đâu có học': 1.25, 'Có mặt.': 1.3, 'Đừng nói cho ai': 1.2, 'Cảm ơn chị.': 1.2, 'quay lại đây': 1.15, 'Bà nghe cháu rồi': 1.25}  # câu cần nói chậm hơn
def lop(y, *l):  # chồng thêm bản cao thấp khác nhau, nghe như nhiều người nói một lúc
    n = min([len(y)] + [len(z) for z, _ in l]); r = y[:n].copy()
    for z, g in l: r += z[:n] * g
    return r
def gioihan(y, tran=.86):  # chặn đỉnh êm, không bẻ sóng như tanh nên không bị rè
    from scipy.ndimage import maximum_filter1d, gaussian_filter1d
    e = maximum_filter1d(np.abs(y), int(.006 * SR)); return y * gaussian_filter1d(np.minimum(1, tran / np.maximum(e, 1e-6)), .0025 * SR)
def pha(c, x):  # giọng người thật thì để nguyên bản thu. Chỉ bà Nghe, Bin giả và Kẻ Nhại mới pha, và không trộn tiếng xì
    a, so = c['ai'], c['so']; ch = next((v for k, v in CHAM.items() if k in c['chu']), None); cham = lambda x: the(x, 1, 0, 0, ch) if ch else x
    if 3 < so < 11:  # màn 4-10 bản mới: người thường để nguyên, ma quái mới pha
        toi = lambda x, tram=.62, g=.2, d=.9: (vang(lop(the(x, .97, .35, 0, ch or 1.08), (the(x, tram, .5, 0, ch or 1.08), g)), d, .17), .2)
        if a in ('tigia', 'angia', 'vest', 'ngoai8', 'bup'): return toi(x)
        if a in ('nang', 'mada'): return vang(lop(the(x, 1, .2, .06, 1.1), (the(x, 1.34, .3, 0, 1.1), .14)), 1.3, .3), .4
        if a == 'dai8': return vang(loc(x, 380, 3400), .4, .12), .1
        if a == 'bot': return the(x, .94, .1, 0, 1.02), 0
        if a == 'banh': return toi(x, .7, .26, .5)
        if a == 'he': return vang(lop(x, (the(x, .7, .3), .16)), .6, .12), .1
        return x, 0
    if 10 < so < 21:  # màn 11-20 bản mới
        toi = lambda x, tram=.62, g=.2, d=.9, cao=.97: (vang(lop(the(x, cao, .35, 0, ch or 1.08), (the(x, tram, .5, 0, ch or 1.08), g)), d, .17), .2)
        if a in ('khach11', 'chobong', 'vua'): return toi(x)
        if a in ('nuoc17',): return vang(lop(the(x, 1, .2, .06, 1.1), (the(x, 1.34, .3, 0, 1.1), .14)), 1.3, .3), .4
        if a == 'tram17': return vang(lop(the(x, .8, .3, 0, 1.2), (the(x, .5, .4, 0, 1.2), .3)), 1.6, .3), .4
        if a == 'la15': return vang(loc(the(x, .92, .4, 0, 1.12), 300, 3600), .5, .14), .1
        if a == 'embe15': return loc(x, 320, 3600), 0
        if a == 'muop': return the(x, 1.16, 0, 0, 1), 0
        if a == 'ongke': return lop(the(x, .84, 0, 0, 1.04), (the(x, .6, .2, 0, 1.04), .22)), 0
        if a == 'bogia': return the(x, .9, .2, 0, 1.03), 0
        if a in ('toc', 'sau'): return the(x, 1.14, 0, 0, 1), 0
        if a in ('macon', 'mama'): return vang(x, .6, .12), .1
        return x, 0
    if 30 < so < 41:  # màn 31-40 bản mới
        toi = lambda x, tram=.62, g=.2, d=.9, cao=.97: (vang(lop(the(x, cao, .35, 0, ch or 1.08), (the(x, tram, .5, 0, ch or 1.08), g)), d, .17), .2)
        if a in ('giay32', 'khach36'): return toi(x)
        if a in ('quai40', 'thume'): return lop(the(x, .84, .1, 0, 1.05), (the(x, .58, .3, 0, 1.05), .24)), 0
        if a in ('ma31', 'khan34', 'ngoai39', 'khach39', 'mc39'): return vang(x, .6, .12), .1
        if a in ('ma38', 'bong36'): return vang(the(x, .98, .3, 0, 1.06), .9, .18), .2
        if a == 'sach32': return loc(the(x, 1.1, 0, 0, 1), 260, 4600), 0
        if a == 'vali34': return loc(the(x, .92, 0, 0, 1), 200, 2600), 0
        if a == 'ca33': return vang(x, 1.1, .22), .3
        if a in ('traicam', 'thucon'): return the(x, 1.14, 0, 0, 1), 0
        if a == 'bui': return loc(the(x, 1.08, 0, .05, 1), 300, 4600), 0
        return x, 0
    if 20 < so < 31:  # màn 21-30 bản mới
        toi = lambda x, tram=.62, g=.2, d=.9, cao=.97: (vang(lop(the(x, cao, .35, 0, ch or 1.08), (the(x, tram, .5, 0, ch or 1.08), g)), d, .17), .2)
        if a in ('cogiao', 'bong26', 'khuya', 'quachua'): return toi(x)
        if a == 'khach23': return vang(the(x, .98, .2, 0, 1.08), .9, .16), .2
        if a == 'bongden': return vang(lop(the(x, 1, .2, .06, 1.1), (the(x, 1.34, .3, 0, 1.1), .14)), 1.3, .3), .4
        if a in ('banma', 'ongma', 'bama', 'ma25', 'khach28'): return vang(x, .7, .13), .1
        if a == 'roibu': return lop(the(x, .84, 0, 0, 1.04), (the(x, .6, .2, 0, 1.04), .22)), 0
        if a == 'dua29': return the(x, 1.14, 0, 0, 1), 0
        if a == 'khuyacon': return the(x, 1.1, 0, 0, 1), 0
        return x, 0
    if a == 'ba': y = the(x, .86, .2, .08, ch or 1.2); z = the(x, .5, .5, 0, ch or 1.2); n = min(len(y), len(z)); y = y[:n]; y[int(.03 * SR):] += z[:n - int(.03 * SR)] * .12; return vang(y, 1.2, .2), .5
    if a == 'bin' and so > 8: return cham(x), 0
    if a in ('bin', 'cuoi'): y = the(x, 1.02, .5, 0, ch or 1.06); return (vang(lop(y, (the(x, .5, .6, 0, ch or 1.06), .18)) if a == 'cuoi' or so > 1 and c['o'] in ('thang', 'thua') else y, .8, .16), .2) if a == 'cuoi' or c['o'] in ('thang', 'thua') else (y, 0)
    if a == 'gau': return vang(loc(the(x, 1.18, .1, 0, 1.05), 380, 5200), .5, .16), .1
    if a == 'me' and so < 9 or a == 'txt': return loc(cham(x), 260, 4200), 0
    if a in ('rad', 'loa'): return vang(loc(x, 380, 3400), .5, .2), .1
    if a == 'gia' and so == 3: y = the(x, .97, .45, 0, ch or 1.12); return vang(lop(y, (the(x, .73, .5, 0, ch or 1.12), .2)), .9, .18), .2
    if a in ('nvy', 'vyg'): y = the(x, .98, .5, 0, ch or 1.12); return vang(lop(y, (the(x, .74, .5, 0, ch or 1.12), .12)), 1, .2), .2
    if a == 'kin': return vang(the(x, 1, .3, .12, ch or 1.12), 1, .24), .4
    if a == 'nhai': x = loc(x, 90, 5200); y = the(x, 1, .4, 0, 1.1); return vang(lop(y, (the(x, 1.35, .4, 0, 1.1), .28), (the(x, .68, .4, 0, 1.1), .4)), .9, .2), .2
    if a == 'nghi': return vang(cham(x), .5, .12), .1  # nghĩ thầm: hơi vang nhẹ trong đầu
    if a == 'song': return vang(the(x, .9, .2, .15, ch or 1.5), 1.6, .4), .5
    if a == 'khach' and so == 16: return vang(lop(the(x, .92, .3, 0, 1.1), (the(x, 1.25, .3, 0, 1.1), .35), (the(x, .7, .3, 0, 1.1), .4)), .9, .2), .2
    if a in ('gia',) and 10 < so < 21: return vang(the(x, 1.03, .25, 0, ch or 1.04), .7, .12), .1
    if a == 'ngoai' and so == 20 and c['o'] in ('hop', 'den', 'phan', 'ao'): return vang(loc(cham(x), 220, 4600), .9, .22), .2  # vọng qua cái tủ
    if a == 'moc': return vang(lop(the(x, .92, .3, 0, ch or 1.14), (the(x, .62, .5, 0, ch or 1.14), .16)), .9, .17), .3  # Ông Mộc: chậm rãi, lịch sự, có tiếng trầm đi kèm
    if a == 'namgia': return loc(the(x, 1, .85, 0, 1.12), 260, 4400), 0  # Năm giả: đều đều qua điện thoại
    if a == 'binnhan': return loc(cham(x), 260, 4400), 0
    if a == 'loto': return vang(loc(x, 260, 5200), .6, .16), .1
    if a == 'khach' and so == 24: return vang(lop(the(x, .92, .3, 0, 1.1), (the(x, 1.25, .3, 0, 1.1), .35), (the(x, .7, .3, 0, 1.1), .4)), .9, .2), .2
    if a == 'be' and so == 30: return vang(the(x, .98, .2, .1, 1.2), 1.4, .3), .5
    if a == 'tam': return vang(cham(x), .8, .14), .1
    if a in ('uot', 'can', 'doi'): return vang(the(x, .84, .1, 0, 1.05) if a == 'doi' else x, 1, .22), .3
    return cham(x), 0
if __name__ == '__main__':
    ds = json.load(open('/tmp/gg/ds.json')); cu = P + '/js/noi-bang.js'; bang = {int(k): v for k, v in json.loads(open(cu).read().split('NOI = ')[1].rstrip().rstrip(';')).items()} if len(sys.argv) > 1 and os.path.exists(cu) else {}  # gói lại vài màn thì giữ các màn kia
    os.makedirs(P + '/am/noi', exist_ok=True)
    CHI = set(map(int, sys.argv[1].split(','))) if len(sys.argv) > 1 else {c['so'] for c in ds}
    for so in sorted(CHI):
        ph, t, b = [], 0, {}
        for c in [c for c in ds if c['so'] == so]:
            x = np.fromfile(c['f'], '<i2').astype(float) / 32768; k = SR // 100; cat = lambda x: (lambda e: (max(0, np.where(e > e.max() * .012)[0][0] - 2), np.where(e > e.max() * .012)[0][-1] + 3))(np.abs(x[:len(x) // k * k]).reshape(-1, k).max(1)); a, z = cat(x); x = x[a * k:z * k + k * 2]; y, duoi = pha(c, x)
            e = np.abs(y[:len(y) // k * k]).reshape(-1, k).max(1); d = (np.where(e > e.max() * (.13 if duoi else .05))[0][-1] + 4) / 100; r = np.sqrt((y[np.abs(y) > .02] ** 2).mean()); y = gioihan(cao(y) * .15 / r); m = min(600, len(y)); y[-m:] *= np.linspace(1, 0, m)
            b[c['ai'] + '|' + c['chu']] = [round(t / SR, 2), round(float(min(d, len(y) / SR)), 2)]; q = int(np.ceil((len(y) + .3 * SR) / 441)) * 441; ph.append(np.r_[y, np.zeros(q - len(y))]); t += q
        x = np.concatenate(ph).astype(np.float32); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', '32000', '-b:a', '64k', f'{P}/am/noi/m{so}.mp3'], input=x.tobytes(), check=True); x.tofile('/tmp/gg/tat.raw'); bang[so] = b; print(so, len(b), 'câu', round(t / SR, 1), 'giây', os.path.getsize(f'{P}/am/noi/m{so}.mp3') // 1000, 'KB'); print('nghe thử: /tmp/gg/tat.raw')
    open(P + '/js/noi-bang.js', 'w').write('// Tự sinh bằng cong-cu/giong, đừng sửa tay. Câu: [bắt đầu ở giây nào trong file, nói bao lâu]\nexport const NOI = ' + json.dumps(bang, ensure_ascii=False, separators=(',', ':')) + ';\n')
