# HowtoVibe

Từ điển trực quan song ngữ (Việt, Anh) về giao diện, web và ứng dụng, dành cho người không lập trình đang xây sản phẩm cùng AI.

## Đưa lên website
Chép nguyên thư mục `site/` lên máy chủ. Đây là trang tĩnh, không cần cài đặt, không cần cơ sở dữ liệu, không thu thập dữ liệu người xem. Chỉ phông chữ được tải từ Google Fonts.

## Thư mục
- `site/data/*.js`: nội dung, mỗi nhóm một tệp. Sửa chữ thì sửa ở đây.
- `site/app.js`, `style.css`: trang. `site/kit.js`, `demo.css`: tìm kiếm và bộ vẽ hình.
- `docs/DESIGN.md`: các quyết định thiết kế và lý do, đọc trước khi sửa giao diện.
- `tools/HUONG-DAN.md`: quy cách viết một mục. `tools/KIEM-CHUNG.md`: quy trình kiểm chứng. Đưa hai tệp này cho AI khi muốn thêm mục.
- `tools/check.mjs`: chạy `node tools/check.mjs --links` trước mỗi lần đưa lên.

## Thêm ngôn ngữ
Thêm mã vào `LANGS` và `ASK` trong `kit.js`, thêm khối cùng tên vào `UI` và `LAYERS` trong `app.js`, rồi thêm khối đó vào từng mục và từng nhóm trong `data/`. Chữ trong hình thêm một tham số cho `_()`; chưa dịch thì tự dùng tiếng Anh. `check.mjs` sẽ chỉ ra chỗ còn thiếu.

## Đổi tên trang
Tìm "HowtoVibe" trong `site/index.html` và `site/app.js`.
