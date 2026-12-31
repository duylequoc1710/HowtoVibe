# HowtoVibe

Từ điển trực quan song ngữ (Việt, Anh) về giao diện, web và ứng dụng, dành cho người không lập trình đang xây sản phẩm cùng AI.

## Đưa lên website
Vercel theo dõi `main` và tự đưa thư mục `site/` lên tại https://howtovibe.vercel.app (cấu hình ở `vercel.json`). Máy chủ khác thì chép nguyên thư mục `site/` vào gốc tên miền. Đây là trang tĩnh, không cần cài đặt, không cần cơ sở dữ liệu, không thu thập dữ liệu người xem. Chỉ phông chữ được tải từ Google Fonts.

## Thư mục
- `site/data/*.js`: nội dung, mỗi nhóm một tệp. Sửa chữ thì sửa ở đây.
- `site/app.js`, `style.css`: trang. `site/kit.js`, `demo.css`: tìm kiếm và bộ vẽ hình.
- `site/vi/`, `site/en/`: trang riêng của từng mục, ví dụ `/vi/modal/`, để Google và khung xem trước khi gửi link đọc được. Do `node tools/pages.mjs` tạo, không sửa tay.
- `docs/DESIGN.md`: các quyết định thiết kế và lý do, đọc trước khi sửa giao diện.
- `tools/HUONG-DAN.md`: quy cách viết một mục. `tools/KIEM-CHUNG.md`: quy trình kiểm chứng. Đưa hai tệp này cho AI khi muốn thêm mục.
- `tools/check.mjs`: chạy `node tools/check.mjs --links` trước mỗi lần đưa lên.

## Thêm ngôn ngữ
Thêm mã vào `LANGS` và `ASK` trong `kit.js`, thêm khối cùng tên vào `UI` và `LAYERS` trong `app.js`, mã vùng vào `og:locale` trong `tools/pages.mjs`, rồi thêm khối đó vào từng mục và từng nhóm trong `data/`. Chữ trong hình thêm một tham số cho `_()`; chưa dịch thì tự dùng tiếng Anh. `check.mjs` sẽ chỉ ra chỗ còn thiếu.

## Đổi tên trang
Tìm "HowtoVibe" trong `site/index.html`, `site/app.js` và `tools/pages.mjs`, rồi chạy `node tools/pages.mjs`.

## Đổi tên miền
Sửa một dòng `SITE` ở đầu `tools/pages.mjs`, rồi chạy `node tools/pages.mjs`. Lệnh này cũng tạo `sitemap.xml` và `robots.txt`.
