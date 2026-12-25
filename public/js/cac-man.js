// Danh sách màn. Màn làm xong thì thêm vào MAN, màn chưa có thì để trong SAU cho người chơi biết sắp ra: { so, ten, gio }
import { m1 } from './man1.js'; import { m2 } from './man2.js';
export const MAN = [m1, m2];
export const SAU = [
  { so: 3, ten: 'Mẹ về rồi nè', gio: '01:00' }, { so: 4, ten: 'Bảy cái áo', gio: '01:40' }, { so: 5, ten: 'Đừng quay đầu', gio: '02:20' }, { so: 6, ten: 'Hai chị em mua gì?', gio: '03:00' },
  { so: 7, ten: 'Tài xế còn cách 5 phút', gio: '03:40' }, { so: 8, ten: 'Điểm danh', gio: '04:20' }, { so: 9, ten: 'Hai chị Vy', gio: '05:00' }, { so: 10, ten: 'Chỗ sai cuối cùng', gio: '05:45' },
];
