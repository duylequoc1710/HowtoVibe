# Nhật ký phiên làm việc HowtoVibe

Mục mới nhất ở trên cùng.

**Mẫu:** yêu cầu, việc đã làm, quyết định, kết quả kiểm tra, việc còn lại, dòng `Đo:`.

## Mục Lục

- 31/12/2026: Dựng trang và áp dụng kit 2.5

---

## 31/12/2026: Dựng trang và áp dụng kit 2.5

- **Yêu cầu:** một trang giúp người không lập trình gọi đúng tên thứ họ thấy, có hình động, dạy từ bản chất, tiếng Việt và tiếng Anh, để tra cứu và chia sẻ miễn phí. Sau đó đặt tên HowtoVibe và đưa vào quy trình của kit.
- **Đã làm:** 195 mục trong 11 nhóm, mỗi mục có hình động, bản chất, lỗi hay gặp, thứ dễ nhầm, nguồn và câu để nói với AI; phần "sáu lớp" trên trang chủ; tìm bằng lời tả, có dấu hoặc không dấu.
- **Quyết định (chủ dự án chốt):**
  - Tên HowtoVibe. Tên tạm trước đó: Gọi Là Gì.
  - Song ngữ từ đầu, thêm tiếng khác khi đã ổn định.
  - Repo riêng tư `duylequoc1710/HowtoVibe`. Làm việc Mac + cloud. Trang chạy trên Vercel, tên miền gắn sau.
  - Plugin `ponytail`, `ui-ux-pro-max`; không `graphify`; không MCP riêng; phiên Claude Code thường.
  - Giữ người kiểm chứng riêng khi thêm hoặc sửa kiến thức.
- **Kiểm tra:** mọi mục đã qua một vòng kiểm chứng của AI khác người viết. `check.mjs --links` đạt. 195 trang ở hai ngôn ngữ mở được ở khổ 375px, không tràn ngang. Tìm kiếm: 97% ra đúng trong 4 kết quả đầu ở cả hai ngôn ngữ, với câu tả do AI viết mù; thuật toán tiếng Anh đã chỉnh sau khi thấy kết quả lần đầu, nên con số tiếng Anh có thể hơi đẹp.
- **Chưa làm, chưa kiểm:** chưa có người trong nghề đọc lại, nhất là nhóm "Phía sau màn hình" và "Cách làm ra sản phẩm". Chưa thử trên máy thật, Safari, Firefox. Chưa kiểm tên miền và thương hiệu của tên HowtoVibe.
- **Việc tiếp theo:** nối Vercel; cân nhắc trang riêng cho từng mục để Google tìm thấy ("modal là gì"), vì hiện mọi mục dùng chung một địa chỉ.
