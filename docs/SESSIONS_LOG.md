# Nhật ký phiên làm việc HowtoVibe

Mục mới nhất ở trên cùng.

**Mẫu:** yêu cầu, việc đã làm, quyết định, kết quả kiểm tra, việc còn lại, dòng `Đo:`.

## Mục Lục

- 31/12/2026: Giao diện mới, tối giản hơn
- 31/12/2026: Bàn giao, dựng lại giao diện tối giản hơn
- 31/12/2026: Dựng trang và áp dụng kit 2.5

---

## 31/12/2026: Giao diện mới, tối giản hơn

- **Yêu cầu:** dựng lại giao diện hiện đại và tối giản hơn, dễ hiểu cho người thường; giữ nguyên nội dung, tìm kiếm và địa chỉ.
- **Đã làm:** trang chủ còn một ô tìm và 12 ô chủ đề; mỗi chủ đề và phần "sáu lớp" có trang riêng (`#sau-lop`); kết quả tìm đưa mục khớp nhất lên lớn; trang một mục mở đầu bằng hình và lời giải thích, phần chỉnh câu gập lại.
- **Quyết định:** ghi trong [DESIGN.md](DESIGN.md).
- **Sửa sau khi chủ dự án xem:** trang chủ không cho thấy còn 195 mục bên trong, nên thêm tổng số ở dòng dẫn, số mục và ba tên đầu dưới mỗi chủ đề, tách "sáu lớp" thành hàng riêng. Sau đó thêm ví dụ sống ba bước ở trang chủ, thay cho hàng câu ví dụ dưới ô tìm.
- **So sánh hai thứ dễ nhầm:** trang `#id-vs-id` cho 516 cặp có sẵn trong trường `not`, mở được hết ở hai ngôn ngữ. Đã qua một vòng rà ảnh. Lớp nền mờ trong hình (`.scrim`) làm đậm hơn ở chế độ tối, đã rà lại hai nhóm có dùng.
- **Kiểm tra:** `check.mjs` đạt 195 mục; tìm kiếm giữ 97% (vi) và 97% (en). 195 mục, 11 chủ đề và trang sáu lớp mở ở hai ngôn ngữ, khổ 375, 768, 1360px: không tràn ngang, không lỗi. Một AI không tham gia dựng đã rà ảnh chụp một vòng, đã sửa theo.
- **Chưa kiểm:** Safari, Firefox, điện thoại thật, trình đọc màn hình.
- **Việc còn lại:** nối Vercel.
- **Đo:** không đo.

---

## 31/12/2026: Bàn giao, dựng lại giao diện tối giản hơn

- **Yêu cầu:** chủ dự án thấy giao diện hiện tại chưa đủ hiện đại và tối giản. Phiên mới dùng `ui-ux-pro-max` dựng lại một phiên bản.
- **Đã làm:** merge PR 1 (trang và kit 2.5) và PR 51 của kit. `main` đúng bản kit, 195 mục đạt.
- **Quyết định:** nội dung, tìm kiếm và địa chỉ `#id` giữ nguyên, chỉ đổi giao diện.
- **Việc còn lại:** giao diện mới (phiên kế tiếp); chủ dự án tạo môi trường cloud `HowtoVibe`; nối Vercel sau khi chốt giao diện.
- **Đo:** khởi động ~73k · đỉnh ~499k · compact 0 · cache 98.2% · chi phí quy đổi 2991k · ghi lại cache 0 lần (0 sau nghỉ, 0k) · subagent 170 lần (9158k) · effort high:77 · làm 49 phút · Giao việc: Sonnet 1, Haiku 0; 8 agent viết và 6 agent kiểm chứng chạy Opus vì làm trước khi có kit.
- **Lưu ý cho AI tiếp theo:**
  - Branch from `claude/ban-giao-giao-dien-moi` while its PR is open, so this log does not conflict.
  - Free to change: `site/index.html`, `site/style.css`, `site/app.js`. Do not touch text in `site/data/`. `site/demo.css` class names and `--d-*` variables are used by 195 drawings: change values only, then review every sheet from `tools/shot.sh`.
  - What feels heavy now: the home page shows an intro, search, examples, a six-layer explorer and all 195 cards at once; three navigations compete (side rail, layer tabs, name chips); every card carries a blue frame; the term page stacks many text sections next to a long form.
  - Traps: `content-visibility` makes jumps to a group land off, so `route()` scrolls twice; page class names must not collide with drawing classes (`check.mjs` enforces it); ids `settings`, `sidebar`, `search`-like hashes are reserved by the artifact host, hence `side-nav` and `settings-page`.
  - Private preview: artifact slug `817622d2-31cb-4b7b-8466-df79fe72b225`, live version `1798714020-ee21`, title HowtoVibe, owner only.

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
