# Trộn tiếng từng màn như lúc chơi rồi đo: đỉnh, số mẫu chạm trần, độ to, phần trầm dưới 170 Hz (trên 10% là loa điện thoại dễ rè). Chạy: python3 cong-cu/soat-tieng.py 1,2,3 [cách]
import subprocess, sys, os, wave, re, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); ca = sys.argv[2] if len(sys.argv) > 2 else '0'
for m in sys.argv[1].split(','):
    f = f'/tmp/tieng{m}.wav'; subprocess.run([sys.executable, f'{D}/thu-tieng.py', m, ca, f], capture_output=True); w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768
    X = np.abs(np.fft.rfft(x)) ** 2; q = np.fft.rfftfreq(len(x), 1 / 48000); r = subprocess.run(['ffmpeg', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; to = re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]
    print(f'màn {m}: đỉnh {np.abs(x).max():.2f}, chạm trần {np.mean(np.abs(x) > .985) * 100:.4f}%, độ to {to} LUFS, dưới 170 Hz {X[q < 170].sum() / X.sum() * 100:.1f}%', flush=True)
