@.claude/WORKFLOW.md

# HowtoVibe

Từ điển trực quan song ngữ (Việt, Anh) về giao diện, web và ứng dụng. Người dùng là người không lập trình đang xây sản phẩm cùng AI: thấy một thứ trên màn hình, không biết tên, tả bằng lời thường thì ra tên đúng, hình động, bản chất và câu để nói với AI. Chia sẻ miễn phí cho cộng đồng.

Đọc khi cần: [README.md](README.md) (cấu trúc, thêm ngôn ngữ), [tools/HUONG-DAN.md](tools/HUONG-DAN.md) (viết một mục), [tools/KIEM-CHUNG.md](tools/KIEM-CHUNG.md) (kiểm chứng), [docs/DESIGN.md](docs/DESIGN.md) (thiết kế, đọc trước khi sửa giao diện), [docs/SESSIONS_LOG.md](docs/SESSIONS_LOG.md) (quyết định).

## Quy tắc riêng, phải giữ
- **Dạy từ gốc, không phải kho prompt.** Mỗi mục nói thứ đó là gì, vì sao tồn tại, hoạt động thế nào. Không so sánh hay bắt chước nội dung của trang khác.
- **Người đọc không tự phát hiện được lỗi, nên độ đúng là ưu tiên số một.** Mọi mục có nguồn chính thống đã mở ra đọc. Con số không có nguồn phải viết là gợi ý.
- **Hai ngôn ngữ luôn đi cùng nhau.** Thêm hoặc sửa nội dung thì làm cả `vi` và `en`. Tiếng Việt viết tự nhiên, không dịch từng chữ. Thuật ngữ kỹ thuật giữ nguyên tiếng Anh (server, file, icon, branch), chỉ dịch khi cần thiết hoặc khi diễn giải bằng lời thường.
- **Giao diện tối giản, đơn sắc.** Màu `--sel` chỉ dành cho khung chọn quanh thứ đang được gọi tên, liên kết và mục đang chọn. Màu lấy từ biến trong `style.css` và `demo.css`; kiểm cả sáng lẫn tối.
- **Hình minh hoạ** phải tự giải thích được khi tắt chuyển động. Tên lớp trong hình không trùng `style.css` (`check.mjs` chặn).
- Trang tĩnh, không thư viện, không bước build. Không thu thập dữ liệu người xem.
- `id` của mục là địa chỉ chia sẻ (`#modal`): không đổi, không dùng lại.
- **Repo và trang đều công khai:** không đưa khoá, email, đường dẫn máy, tên dự án riêng của chủ vào tệp, lời nhắn commit, tên nhánh hay PR. Ví dụ dùng `example.com`.
  - Mỗi máy bật chốt chặn một lần: `node tools/privacy.mjs --install`. Từ đó mọi lần `git push` tự quét; bị chặn thì sửa chính commit đó, không dùng `--no-verify`.
  - Nội dung PR, bình luận: quét bản nháp bằng `node tools/privacy.mjs <tệp>` trước khi gửi. Ảnh: mở ra xem, máy không đọc được chữ trong ảnh.

## Nơi làm việc: Mac + cloud
- **Việc chỉ làm trên Mac:** `tools/shot.sh` (chụp hình minh hoạ, cần Chrome trên Mac) và rà giao diện bằng mắt. Phiên cloud sửa hình thì dừng ở nhánh, ghi rõ "chưa rà hình", rồi bàn giao về Mac.
- Không lên git: ảnh chụp (`$TMPDIR/howtovibe-shots`, chụp lại khi cần).

## Triển khai: loại A, Vercel
- **Trang thật: https://howtovibe.vercel.app.** Vercel theo dõi `main`: merge xong vài phút là trang tự cập nhật. Thư mục xuất bản là `site/`, không có lệnh build (`vercel.json`).
- Gắn tên miền riêng thì thay địa chỉ trong `site/index.html`, chạy `node tools/pages.mjs` và sửa địa chỉ ở mục này.

## Chạy và kiểm tra
```bash
node tools/check.mjs
```
Đạt khi in `Ổn: … mục`. Sửa `site/data/`, `site/index.html`, `kit.js` hoặc chữ trong `app.js` thì chạy `node tools/pages.mjs` trước để tạo lại `site/vi/` và `site/en/` (không sửa tay hai thư mục này). Thêm `--links` để gọi thử mọi nguồn trước khi đưa lên. Đổi tìm kiếm hoặc trường `say` thì chạy `node tools/search-eval.mjs`; mốc 02/01/2027 (215 mục): trong 4 kết quả đầu đạt 98% (vi) và 97% (en), không được thấp hơn. `tools/queries.json` là bài thi mù: không cho người viết nội dung đọc, không chép câu trong đó vào `say`.

Xem trang: `python3 -m http.server 4817 --directory site`.

## Công cụ
- Plugin: `ponytail`, `ui-ux-pro-max`. Không dùng `graphify` (mã nguồn nhỏ).
- MCP cần dùng: không có MCP riêng của dự án.

## Khác WORKFLOW
- **Luôn kiểm chứng nội dung bằng người khác người viết** (kit: không kiểm thêm khi chưa được yêu cầu). Áp dụng khi thêm mục hoặc sửa kiến thức, theo `tools/KIEM-CHUNG.md`; không áp dụng cho sửa giao diện hay lỗi chính tả. Lý do: chủ dự án và người đọc không thẩm định được; vòng đầu đã bắt nhiều lỗi thật.
