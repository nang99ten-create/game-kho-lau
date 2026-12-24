# Trốn đi Khô Lâu

Game giải đố kéo thả dọc 9:16. Trang tĩnh trong `public/`, không cần build. Cloudflare đọc `wrangler.jsonc`.

| File | Việc |
|---|---|
| `public/js/app.js` | Trang chủ, chọn màn, kéo thả, lưu tiến độ, màn hình kết, chế độ dev |
| `public/js/may.js` | Bộ máy chung cho màn 2 trở đi. Mỗi màn chỉ là dữ liệu, ý nghĩa từng mục ghi ở đầu file |
| `public/js/man2-4.js`, `man5-7.js`, `man8-10.js` | Dữ liệu từng màn: vị trí, lời thoại, bước đúng, món bẫy, hai kết |
| `public/js/man1.js`, `ve.js`, `hinh.js`, `man1-goi.js` | Màn 1, viết riêng từ trước |
| `public/js/tu-choi.js` | Tự chơi và xuất video MP4 (chế độ dev) |
| `public/js/am.js` | Nhạc, tiếng động, giọng nói. Màn nào chưa tải được giọng thì kêu lắp bắp |
| `public/js/noi.js`, `noi-bang.js` | Câu nào nằm ở giây nào trong `public/am/noi/m<số>.mp3`. Câu sau luôn chờ câu trước nói xong |
| `public/hinh/m<số>/` | Hình đã cắt. a: nhân vật chính, b: nhân vật khác, c: đồ vật, d: thêm |
| `cong-cu/cat-anh.py`, `cat-man.py` | Tách nền hồng và cắt dáng từ ảnh gốc (màn 1; màn 2 trở đi) |
| `cong-cu/tao-nhac.py` | Soạn lại nhạc và tiếng động. `CHI=ten1,ten2` để chỉ làm lại vài tiếng |
| `cong-cu/thu-choi.py` | Chơi thật bằng chuột cả 10 màn như người chơi thường, giữa chừng đóng mở lại |
| `cong-cu/thu-man.py` | Tua nhanh một màn, chụp ảnh ghép mọi cảnh để soát vị trí |
| `cong-cu/thu-quay.py` | Thử chế độ dev và quay video |

Tiến độ lưu trong trình duyệt người chơi, mỗi màn một ô `luu_<số>`. Thêm màn mới: chép một khối `taoMan({...})`, thêm vào `MAN` trong `app.js`, thêm ảnh nhỏ `public/hinh/nho/<số>.webp`.

Một số tiếng động lấy từ SFX Kit by Wyzowl (CC0). Chữ Bungee và Be Vietnam Pro (OFL).

## Đếm người chơi

`src/may-chu.js` là máy chủ nhỏ chạy trên Cloudflare (Durable Object, bản miễn phí dùng được). Nhận `/api/dem` (vào, chơi, thắng, thua), trả số liệu ở `/api/so` cho người đã nhập mật khẩu dev. Mỗi trình duyệt có một mã ngẫu nhiên, không lưu tên hay IP. Lượt của dev và lượt tự chơi không bị tính. Đổi mật khẩu dev thì đổi mã SHA-256 ở cả `src/may-chu.js` và `public/js/app.js`.
Thử trên máy: `npx wrangler dev`.

## Giọng nói nhân vật

Thu sẵn bằng bộ giọng Supertonic trong Xưởng Short, mỗi màn một file mp3, chỉ tải khi vào màn đó. Đổi lời thoại thì phải thu lại câu đó, không thì câu mới sẽ kêu lắp bắp như cũ. Các bước trong `cong-cu/giong/`: lấy câu, chọn giọng và cảm xúc, thu (cần mở máy chủ thử của Xưởng Short ở cổng 8123), rồi gói thành mp3 và `noi-bang.js`. Đường dẫn tạm trong các file là `/tmp/gg`. Kiểm tra câu có đè nhau không: `python3 cong-cu/thu-giong.py 1,2,3`.
