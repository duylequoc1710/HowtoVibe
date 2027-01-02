# HowtoVibe

**Tả bằng lời thường, biết ngay tên đúng.** Từ điển trực quan về giao diện, web và ứng dụng, dành cho người không lập trình đang xây sản phẩm cùng AI.

### [Mở HowtoVibe](https://howtovibe.vercel.app) · [Read in English](README.en.md)

[![Trang chủ HowtoVibe: tả "bảng hiện lên che hết màn hình", nhận tên Modal và câu để đưa cho AI](docs/images/trang-chu.png)](https://howtovibe.vercel.app)

## Vì sao có trang này
Bạn nhìn thấy một thứ trên màn hình, muốn nhờ AI sửa, nhưng không biết nó tên gì. Bạn viết "cái bảng hiện lên ấy" và AI sửa nhầm chỗ khác.

Gọi đúng tên thì AI hiểu đúng ý. HowtoVibe giúp bạn đi từ lời tả đến cái tên, và hiểu thứ đó hoạt động thế nào để lần sau tự nói được.

## Dùng thế nào
1. **Tả thứ bạn thấy** bằng lời thường ngày: "nút bị mờ không bấm được", "ô xám nhấp nháy khi đang tải". Gõ không dấu cũng được.
2. **Nhận tên đúng**, kèm hình động và lời giải thích.
3. **Sao chép câu có sẵn** để đưa cho AI, hoặc chỉnh vài lựa chọn cho đúng ý bạn.

![Kết quả tìm cho câu tả "bảng hiện lên che hết màn hình": khớp nhất là Modal](docs/images/tim-kiem.png)

## Mỗi mục có gì
- **Hình động** khoanh đúng thứ đang được gọi tên.
- **Bản chất:** nó là gì, vì sao tồn tại, hoạt động thế nào, kèm một ví dụ đời thường.
- **Khi nào dùng** và **lỗi hay gặp**.
- **Câu để nói với AI**, chỉnh được theo màn hình của bạn.
- **Nguồn gốc** để bạn tự đối chiếu.

[![Trang của mục Modal: tên, lời giải thích và hình minh hoạ hộp hỏi xoá đơn](docs/images/mot-muc.png)](https://howtovibe.vercel.app/vi/modal/)

## Phân vân giữa hai thứ giống nhau
Đặt cạnh nhau để thấy chỗ khác, ví dụ [Modal hay Popover](https://howtovibe.vercel.app/vi/modal-vs-popover/).

[![Trang so sánh Modal và Popover đặt cạnh nhau](docs/images/so-sanh.png)](https://howtovibe.vercel.app/vi/modal-vs-popover/)

## 275 mục trong 18 chủ đề
| Chủ đề | Số mục | Ví dụ |
|---|---|---|
| Bố cục | 17 | Grid, Padding, Sticky |
| Vẻ ngoài | 19 | Font weight, Contrast, Dark mode |
| Phong cách giao diện | 10 | Flat design, Glassmorphism, Bento grid |
| Bộ giao diện dựng sẵn | 10 | Bootstrap, Tailwind CSS, shadcn/ui |
| Khối nội dung | 16 | Card, Table, Badge |
| Bấm và nhập | 20 | Button, Toggle switch, Date picker |
| Điều hướng | 14 | Navbar, Tabs, Breadcrumb |
| Thứ hiện lên | 12 | Modal, Tooltip, Toast |
| Trạng thái | 14 | Hover, Disabled, Skeleton |
| Chuyển động và cử chỉ | 18 | Fade, Easing, Swipe |
| Ai cũng dùng được | 12 | Alt text, Screen reader, Touch target |
| Luồng thường gặp | 14 | Onboarding, Checkout, Paywall |
| Ứng dụng điện thoại | 12 | Push notification, Deep link, Safe area |
| Phía sau màn hình | 24 | API, Database, Cache |
| An toàn và dữ liệu | 12 | Backup, HTTPS, Leaked secret |
| Cách làm ra sản phẩm | 27 | Commit, Deploy, Bug |
| Làm việc với AI | 12 | AI agent, MCP, Hallucination |
| Được tìm thấy và đo lường | 12 | SEO, Sitemap, Analytics |

## Miễn phí và riêng tư
- Dùng miễn phí, không cần tài khoản, không quảng cáo.
- Trang không thu thập dữ liệu người xem. Chỉ phông chữ được tải từ Google Fonts.
- Có tiếng Việt và tiếng Anh, nền sáng và tối, và nút dừng hình động.

## Độ đúng của nội dung
Nội dung được viết cùng AI, sau đó một AI khác không tham gia viết đối chiếu lại với nguồn. Mỗi mục đều dẫn nguồn. Nếu bạn thấy chỗ nào sai hoặc khó hiểu, hãy [báo cho tác giả](https://github.com/duylequoc1710/HowtoVibe/issues).

## Giấy phép
[MIT](LICENSE): bạn được dùng, sửa và chia sẻ lại cả mã lẫn nội dung, kể cả cho mục đích thương mại, miễn là giữ dòng ghi bản quyền.

---

## Dành cho người phát triển
Trang tĩnh, không thư viện, không bước build. Xem thử trên máy:

```bash
python3 -m http.server 4817 --directory site
```

### Đưa lên website
Vercel theo dõi `main` và tự đưa thư mục `site/` lên tại https://howtovibe.vercel.app (cấu hình ở `vercel.json`). Máy chủ khác thì chép nguyên thư mục `site/` vào gốc tên miền. Đây là trang tĩnh, không cần cài đặt, không cần cơ sở dữ liệu, không thu thập dữ liệu người xem. Chỉ phông chữ được tải từ Google Fonts.

### Thư mục
- `site/data/*.js`: nội dung, mỗi nhóm một tệp. Sửa chữ thì sửa ở đây.
- `site/app.js`, `style.css`: trang. `site/kit.js`, `demo.css`: tìm kiếm và bộ vẽ hình.
- `site/signs.js`: 20 triệu chứng (trang trắng, bấm không ăn…), mỗi cái có nguyên nhân hay gặp và câu cho AI.
- `site/start.js`: trang "Mới bắt đầu?", 21 mục có sẵn xếp theo năm chặng và đoạn chọn công cụ.
- `site/vi/`, `site/en/`, `site/404.html`: trang chủ mỗi ngôn ngữ, trang báo sai địa chỉ và trang riêng của từng mục, ví dụ `/vi/modal/`, để Google và khung xem trước khi gửi link đọc được. Do `node tools/pages.mjs` tạo, không sửa tay.
- `docs/DESIGN.md`: các quyết định thiết kế và lý do, đọc trước khi sửa giao diện.
- `tools/HUONG-DAN.md`: quy cách viết một mục. `tools/KIEM-CHUNG.md`: quy trình kiểm chứng. Đưa hai tệp này cho AI khi muốn thêm mục.
- `tools/privacy.mjs`: chặn thông tin riêng tư trước khi đẩy lên GitHub. Bật bằng `node tools/privacy.mjs --install`.
- `tools/check.mjs`: chạy `node tools/check.mjs --links` trước mỗi lần đưa lên.

### Thêm ngôn ngữ
Thêm mã vào `LANGS` và `ASK` trong `kit.js`, thêm khối cùng tên vào `UI` và `LAYERS` trong `app.js`, mã vùng vào `og:locale` và chữ vào `OG_ALT`, `HOME`, `LOST` trong `tools/pages.mjs`, rồi thêm khối đó vào từng mục và từng nhóm trong `data/`. Chữ trong hình thêm một tham số cho `_()`; chưa dịch thì tự dùng tiếng Anh. `check.mjs` sẽ chỉ ra chỗ còn thiếu.

### Đổi tên trang
Tìm "HowtoVibe" trong `site/index.html`, `site/app.js` và `tools/pages.mjs`, rồi chạy `node tools/pages.mjs`.

### Đổi tên miền
Thay địa chỉ cũ bằng địa chỉ mới trong `site/index.html`, rồi chạy `node tools/pages.mjs`. Lệnh này cũng tạo `sitemap.xml` và `robots.txt`.
