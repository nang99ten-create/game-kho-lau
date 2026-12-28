# Trong Tủ Có Người

Game giải đố kinh dị kéo thả, dọc 9:16. Trang tĩnh trong `public/`, không cần build. Cloudflare đọc `wrangler.jsonc`. Tên cũ của game là "Trốn đi Khô Lâu", nên kho và đường dẫn vẫn còn chữ `game-kho-lau`.

| File | Việc |
|---|---|
| `public/js/app.js` | Trang chủ, chọn màn, kéo thả, lưu tiến độ, màn hình kết, chế độ dev |
| `public/js/bia.js` | Bìa động ở trang chủ (mưa, sấm chớp) |
| `public/js/cac-man.js` | Danh sách màn đang chơi được (`MAN`) và màn sắp ra (`SAU`) |
| `public/js/may.js` | Bộ máy chung. Mỗi màn chỉ là dữ liệu, ý nghĩa từng mục ghi ở đầu file |
| `public/js/do-nghe.js` | Đồ nghề dùng chung: cú hù, luồng đèn, mưa, khói |
| `public/js/man<số>.js` | Dữ liệu từng màn: vị trí, lời thoại, bước đúng, bẫy, hù doạ, ánh sáng, hai kết |
| Cách chơi khác kéo thả | Khai báo trong mục `tro` của màn (xem đầu `may.js`). Hàm `tu` là ngón tay tự chơi, dùng luôn để làm mẫu, quay video và thử tự động |
| Màn 4 đến 10 (bản mới 27/12/2026) | Mỗi màn một file, một chuyện riêng, không dính cốt truyện của Vy: 4 nhìn gương chọn mở hay đóng, 5 chà màn hình lau kính, 6 giữ lửa rồi buông, 7 kéo dây câu, 8 gõ trả đúng nhịp, 9 bơm bong bóng, 10 máy gắp thú. Nói trong lúc đang chơi thì dùng `noiT` và ghi câu đó vào `cauThem` để thu giọng. `D.tren` dời tim và thanh nguy hiểm khi nó che chỗ quan trọng |
| Màn 11 đến 20 (bản mới 27/12/2026) | Mỗi màn một chuyện riêng, năm cách chơi khác nhau: 11 chém tóc, 12 tìm tượng đổi dáng, 13 vẽ đường cho mèo, 14 nhớ món hủ tiếu, 15 xoay núm dò sóng, 16 nhổ răng cho Ông Kẹ, 17 thả đá leo giếng, 18 dỗ em bé, 19 chạy né vật cản, 20 đập tay ma. Nhân vật có khung cử động `d0-d7` (mục `dong` trong `may.js`, hàm `chay` và `dang` trong `do-nghe.js`) |
| Màn 21 đến 30 (bản mới 28/12/2026) | Mỗi màn một chuyện riêng: 21 làm theo lớp ma, 22 ráp xương, 23 chở khách ma, 24 hát karaoke, 25 tìm vớ, 26 nhà gương, 27 kéo dây rối (rối cắt rời tay chân ngay lúc chạy, xem `manh` trong `man27.js`), 28 chụp hình, 29 bắn ná canh dưa, 30 xoay kim đồng hồ. Đồ nghề thêm trong `do-nghe.js`: `vuot` bắt cú vuốt, `quayTay` đo góc xoay tay, `dayThung` vẽ dây. Trạng thái của trò không được đặt tên `q.b` hay `q.t` |
| Màn 31 đến 40 (bản mới 28/12/2026) | Mỗi màn một chuyện riêng: 31 máy số mười ba, 32 đọc tới trang cuối, 33 ống nước biết hát, 34 vali biết thở, 35 bức tranh khó chiều, 36 chợ nửa đêm, 37 bóng tay trên lều, 38 robot hút bụi, 39 ăn cưới nhầm nhà, 40 suất chiếu cuối. Khuôn dùng lại trong `do-nghe.js`: `bayMau` (bẫy mất một tim), `thuaMau` (kết thua), `lanDau` (câu chỉ nói một lần), `dung` (nhân vật phụ), `bongDen` (bóng đen của một hình), `bang` (tấm nền) |
| `public/js/tu-choi.js` | Tự chơi và xuất video MP4 (chế độ dev) |
| `public/js/am.js` | Nhạc, tiếng động, giọng nói |
| `public/js/noi.js`, `noi-bang.js` | Câu nào nằm ở giây nào trong `public/am/noi/m<số>.mp3`. Câu sau luôn chờ câu trước nói xong |
| `public/hinh/m<số>/` | Hình đã cắt của từng màn |
| `cong-cu/hinh/` | Tách nền hồng, phóng nét gấp đôi (waifu2x) và cắt hình. Đường dẫn trong đó là của máy lúc làm, cần sửa lại nếu chạy ở chỗ khác |
| `cong-cu/lam-bia.py` | Làm ảnh bìa dọc, ảnh chia sẻ và biểu tượng |
| `cong-cu/tao-am.py`, `tao-am-2.py`, `tao-am-3.py` | Làm lại nhạc và tiếng động (file thứ hai là tiếng thêm cho màn 11-20, file thứ ba cho màn 21-30) |
| `cong-cu/tao-am-4.py` | Làm lại nhạc nền, nhịp tim, tiếng nền cho hợp loa điện thoại (26/12/2026). Chạy sau ba file trên, nếu không tiếng rè quay lại |
| `cong-cu/thu-choi.py` | Chơi thật bằng chuột mọi màn như người chơi thường |
| `cong-cu/thu-man.py` | Tua nhanh một màn, chụp ảnh ghép mọi cảnh (`thang`, `thua`, `bay`, `nguy`) |
| `cong-cu/thu-giong.py` | Đo câu nói có đè nhau, thiếu giọng hay thiếu tiếng không |
| `cong-cu/thu-tieng.py` | Trộn tiếng cả màn ra file wav |
| `cong-cu/thu-quay.py` | Thử chế độ dev và quay video |

Hình màn 4-10: `cong-cu/hinh/man4-10-moi.py` (mỗi màn 5 ảnh A đến E, nền hồng), ảnh nhỏ: `nho4-10.py`. Hình màn 11-20: `cong-cu/hinh/man11-20.py` (mỗi màn 8 ảnh A đến H: hai nền, dáng nhân vật, khung cử động, đồ vật, cận cảnh, hù, kết), ảnh nhỏ: `nho11-20.py`. Hình màn 21-30: `man21-30.py` (cũng 8 ảnh mỗi màn), ảnh nhỏ: `nho21-30.py`. Hình màn 31-40: `man31-40.py`, ảnh nhỏ: `nho31-40.py`. Hình cũ mà màn 3 còn dùng nằm trong `public/hinh/cu/`.

Tiến độ lưu trong trình duyệt người chơi, mỗi màn một ô `tu_<số>`. Thêm màn mới: chép khuôn của `man1.js`, thêm vào `MAN` trong `cac-man.js`, bỏ dòng tương ứng trong `SAU`, thêm ảnh nhỏ `public/hinh/nho/<số>.webp`. Mỗi màn có số `dem` riêng (21 là màn 1, màn 4-10 mới là 54 đến 60, 11-20 là 61 đến 70, 21-30 là 71 đến 80, 31-40 là 81 đến 90) để số liệu không lẫn với các màn cũ đã xoá.

Hù doạ: người chơi tắt được trong phần âm thanh, lúc đó hình hù mờ đi và tiếng nhỏ lại. Game không có máu me.

Tiếng thật lấy từ kho CC0 (Kenney, SFX Kit by Wyzowl, các gói CC0 khác) có sẵn trong Xưởng Short. Nhạc, nhịp tim, hộp nhạc soạn bằng code. Chữ Sedgwick Ave Display và Be Vietnam Pro (OFL).

## Đếm người chơi

`src/may-chu.js` là máy chủ nhỏ chạy trên Cloudflare (Durable Object, bản miễn phí dùng được). Nhận `/api/dem` (vào, chơi, thắng, thua), trả số liệu ở `/api/so` cho người đã nhập mật khẩu dev. Mỗi trình duyệt có một mã ngẫu nhiên, không lưu tên hay IP. Lượt của dev và lượt tự chơi không bị tính. Đổi mật khẩu dev thì đổi mã SHA-256 ở cả `src/may-chu.js` và `public/js/app.js`.
Thử trên máy: `npx wrangler dev`.

## Giọng nói nhân vật

Thu sẵn bằng bộ giọng Supertonic trong Xưởng Short, mỗi màn một file mp3, chỉ tải khi vào màn đó. Đổi lời thoại thì phải thu lại câu đó. Các bước trong `cong-cu/giong/`: `1-lay-cau.mjs` gom câu, `2-thu.py` chọn giọng và thu (cần mở máy chủ thử của Xưởng Short ở cổng 8123), `3-goi.py` pha giọng rồi gói thành mp3 và `noi-bang.js`.

## Tránh tiếng bị rè

- Loa điện thoại không phát nổi tiếng dưới khoảng 150 Hz, cố phát là rung màng. Nhạc và tiếng nền mới phải dồn lực từ 190 Hz trở lên. `am.js` lọc tiếng trầm trước bộ nén, đừng đổi thứ tự này.
- Không dùng `tanh` để ép tiếng to: nó bẻ cong sóng. Dùng `gioihan` (trong `cong-cu`) hoặc `chanDinh` (trong `giong.js` của Xưởng Short).
- Đo lại sau khi thêm tiếng: `python3 cong-cu/soat-tieng.py 1,2,3`. Phần dưới 170 Hz nên dưới 10% (bản cũ là 34 đến 42%).
