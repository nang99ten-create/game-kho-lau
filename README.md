# Trốn đi Khô Lâu

Game giải đố kéo thả dọc 9:16. Trang tĩnh trong `public/`, không cần build. Cloudflare đọc `wrangler.jsonc`.

| File | Việc |
|---|---|
| `public/js/man1.js` | Luật, lời thoại, mốc thời gian màn 1 (không vẽ gì) |
| `public/js/ve.js` | Đặt hình và hiệu ứng lên canvas |
| `public/js/hinh.js`, `public/hinh/` | Nạp hình đã cắt: Khô Lâu 12 dáng, bác Ba Tô 12, mèo 6, đồ vật 9, đồ phụ 4, nền 2 |
| `cong-cu/cat-anh.py` | Tách nền hồng và cắt dáng từ ảnh gốc |
| `public/js/am.js` | Nhạc, tiếng động, giọng lắp bắp của nhân vật |
| `public/js/app.js` | Trang chủ, chọn màn, kéo thả, màn hình kết |
| `public/js/tu-choi.js` | Các cách tự chơi và xuất video MP4 (chế độ dev) |
| `cong-cu/tao-nhac.py` | Soạn lại toàn bộ nhạc và tiếng động |
| `cong-cu/thu.py` | Chơi thử tự động bằng Chrome, chụp hình từng cảnh |

Một số tiếng động lấy từ SFX Kit by Wyzowl (CC0). Chữ Bungee và Be Vietnam Pro (OFL).
