# Nhật ký phiên làm việc HowtoVibe

Mục mới nhất ở trên cùng.

**Mẫu:** yêu cầu, việc đã làm, quyết định, kết quả kiểm tra, việc còn lại, dòng `Đo:`.

## Mục Lục

- 02/01/2027: Trang "Mới bắt đầu?", giữ thuật ngữ tiếng Anh
- 02/01/2027: Bàn giao, đợt 3 "Mới bắt đầu?"
- 02/01/2027: Trang theo triệu chứng
- 02/01/2027: Sửa câu mẫu để nhờ AI
- 02/01/2027: Trang 404, trang chủ riêng cho mỗi ngôn ngữ
- 02/01/2027: Bàn giao, rà soát trang thật
- 02/01/2027: Đưa "sáu lớp" lên đầu trang chủ
- 02/01/2027: Trang riêng cho chủ đề và cặp so sánh
- 02/01/2027: Thêm năm chủ đề mới, 60 mục
- 02/01/2027: Câu thi tìm kiếm cho 20 mục mới
- 02/01/2027: Bàn giao, câu thi tìm kiếm cho 20 mục mới
- 02/01/2027: Thêm chủ đề Bộ giao diện dựng sẵn
- 02/01/2027: Thêm bốn dạng màn hình mẫu
- 02/01/2027: Bàn giao, thêm bốn dạng màn hình mẫu
- 02/01/2027: Thêm chủ đề Phong cách giao diện
- 02/01/2027: Sửa tên nguồn, kiểm trang trên Safari
- 02/01/2027: Bàn giao sau khi mở công khai
- 31/12/2026: Đồng bộ kit 2.6 (phiên kit)
- 31/12/2026: Link riêng cho từng mục, chuẩn bị Vercel
- 31/12/2026: Nút nền sáng tối, bàn giao sang phiên nối Vercel
- 31/12/2026: Giao diện mới, tối giản hơn
- 31/12/2026: Bàn giao, dựng lại giao diện tối giản hơn
- 31/12/2026: Dựng trang và áp dụng kit 2.5

---

## 02/01/2027: Trang "Mới bắt đầu?", giữ thuật ngữ tiếng Anh

- **Yêu cầu:** làm đợt 3, một lối vào cho người mới. Giữa chừng chủ dự án dặn thêm: luôn giữ thuật ngữ kỹ thuật bằng tiếng Anh trên toàn trang, chỉ dịch khi cần thiết hoặc khi diễn giải bằng lời thường.
- **Trang mới:** `/vi/moi-bat-dau/`, `/en/start-here/`, nội dung ở `site/start.js`. 21 mục có sẵn xếp theo năm chặng, và một đoạn giúp tự chọn công cụ, không khuyên dùng hãng nào. Chủ dự án duyệt lộ trình và chỗ đặt: một dòng ngay dưới ô tìm, nằm trên "sáu lớp".
- **Thuật ngữ:** đổi khoảng 600 chỗ tiếng Việt (máy chủ thành server, tệp thành file, biểu tượng thành icon, nhánh thành branch...). Giữ tiếng Việt ở dòng chú nghĩa dưới tên mục, phần "Giống như", lời tìm kiếm, tên triệu chứng. Quy tắc ghi ở `CLAUDE.md` và `tools/HUONG-DAN.md`.
- **Kiểm chứng:** một phiên khác người viết đọc đoạn chọn công cụ và mở đủ nguồn, nêu 4 điểm và 1 nguồn yếu, đã sửa hết. Nặng nhất: không nói rằng hết tiền thì ứng dụng đang chạy có thể bị dừng, và file ở máy mình vẫn được gửi cho hãng AI. Phần đổi thuật ngữ chỉ thay từ, không đổi ý, nên rà bằng danh sách thay đổi, không kiểm chứng lại.
- **Kiểm tra:** `check.mjs --links` ổn. Trong 4 kết quả đầu 99% (vi), 97% (en); bộ câu kể chuyện hỏng đúng ngay đầu 80% (vi), 90% (en). Đã xem sáng, tối, 1280 và 375px, bản tắt script.
- **Đổi tên mục:** "Dễ nhầm với" thành "Phân biệt với" ("How it differs from"). Chủ dự án xem các trang so sánh thì thấy nhiều cặp chỉ hay đi cùng nhau, không hẳn dễ nhầm. Không dùng "Có thể liên quan đến" vì chữ bên trong đều nói chỗ khác nhau.
- **Hàng "Liên quan":** chủ dự án hỏi có nên khai thác, đồng ý làm bản nhỏ. 174 trên 275 mục có hàng này, lấy từ triệu chứng (44 mục) và mục khác có nhắc tới (159 mục). Không viết thêm kiến thức.
- **Còn để ngỏ:** "Thư viện", "trình duyệt", "tên miền", "mã hoá" vẫn để tiếng Việt vì là từ phổ thông.
- **Đo:** không đo. Giao việc: đọc nguồn 1, Opus kiểm chứng 1.

## 02/01/2027: Bàn giao, đợt 3 "Mới bắt đầu?"

- **Yêu cầu:** chủ dự án bảo bàn giao đợt 3 sang phiên mới. PR 15 tới PR 18 đã merge, trang thật đã khớp. Không có việc dở.
- **Đợt 3:** một lối vào cho người mới, khoảng 20 mục có sẵn xếp theo hành trình: ý tưởng, làm, sửa, đưa lên mạng, giữ an toàn. Lý do: 275 mục và 18 chủ đề làm người mới ngợp, và ô tìm chỉ giúp người đã biết mình cần gì. Câu "nên dùng công cụ nào để bắt đầu" hiện ra Onboarding, lối vào này nên trả lời được.
- **Chủ dự án đã quyết:** "sáu lớp" đứng đầu trang chủ. Push protection và thử trên iPhone đã xong, sitemap để từ từ: không nhắc lại. Lịch rà nội dung, ngày kiểm lần cuối, ảnh xem trước từng mục, tên miền riêng: để sau.
- **Chưa làm, đã nói với chủ dự án:** mốc tìm kiếm 80% cho bộ câu kể chuyện hỏng chưa vào `CLAUDE.md` (bị chặn, chờ chủ dự án bảo). Xin câu thật từ người không biết lập trình. Trang theo tình huống và ví dụ trước/sau thì xem sau đợt 3.
- **Đo:** khởi động ~81k · đỉnh ~417k · compact 0 · cache 98.1% · chi phí quy đổi 2422k · ghi lại cache 0 lần (0 sau nghỉ, 0k) · subagent 18 lần (514k) · effort medium:74 · làm 51 phút · Giao việc: Sonnet 1, Haiku 0, Opus kiểm chứng 2.
- **Lưu ý cho AI tiếp theo:**
  - Reuse the symptom list page: `signsHtml` inside the `/* dùng chung */` block of `app.js` is rendered by both the app and `tools/pages.mjs`. A new view needs: a container in `index.html`, `viewOf`, `pageOf`, `here`, `show`, `DEPTH`, the title in `route`, a `page()` call, a slug per language, and the slug check in `check.mjs`.
  - Code in that block must not touch the DOM. In `pages.mjs` it runs inside its own function, because data files also declare names such as `row`.
  - Home already has three rows above the topics. Adding a fourth makes it long: consider where a newcomer looks first, but keep the six layers on top unless the owner agrees.
  - New text that teaches something needs a source and a checker who did not write it. Plain reordering of existing entries does not.
  - Two fact-checkers running at once overwrote each other's downloads: give each its own temp folder.
  - `git switch -c x origin/main` makes the branch track `main`; add `--no-track`.

## 02/01/2027: Trang theo triệu chứng

- **Yêu cầu:** chủ dự án bảo làm đợt 2. Người không biết lập trình hay nói "nó đang hỏng" hơn là hỏi tên một món, và tìm kiếm trượt ở loại câu này.
- **Đã làm:** 20 triệu chứng ở `site/signs.js`, mỗi cái có trang riêng hai tiếng; trang liệt kê `/vi/dang-hong/`, `/en/something-broke/`; lối vào thứ hai ở trang chủ; kết quả tìm gồm cả triệu chứng. Ví dụ thứ tư ở trang chủ đổi sang Tooltip, vì câu cũ nay ra triệu chứng. Cách viết ở `tools/HUONG-DAN.md`, lý do giao diện ở `docs/DESIGN.md`.
- **Kiểm chứng:** hai phiên khác người viết đọc đủ 20 mục và 40 nguồn, nêu 45 điểm, đã sửa hết. Nặng nhất: khôi phục bản sao lưu ghi đè dữ liệu hiện tại; cách thử lộ dữ liệu khiến người đọc mở đơn khách thật; thu hồi khoá mà không nói tính năng AI sẽ ngừng; lẫn noindex với robots.txt.
- **Tìm kiếm:** thêm `tools/queries-signs.json`, 80 câu do người không xem nội dung viết. Lần đầu đúng ngay đầu 50%; thêm cách nói thường ngày vào `say`, chỉ biết mục nào trượt chứ không đọc câu, nay 80% (vi) và 90% (en). Bài thi cũ trong 4 kết quả đầu: 99% và 97%, trên mốc; đúng ngay đầu tiếng Việt từ 92 xuống 89%. Lấy 80% làm mốc cho bài thi mới.
- **Việc còn lại:** chưa ghi mốc 80% vào `CLAUDE.md` vì chế độ tự động chặn sửa tệp đó. Chưa có câu thật từ người dùng. Chuyển khoản sai nội dung hoặc sai số tiền chưa có trong mục trả tiền, vì chưa có nguồn. Đợt 3 ("Mới bắt đầu?") chưa được bảo làm.
- **Đo:** không đo. Giao việc: Sonnet 1 (viết câu thi), Opus kiểm chứng 2.

## 02/01/2027: Sửa câu mẫu để nhờ AI

- **Yêu cầu:** chủ dự án nhờ một phiên Claude khác thẩm định trang, rồi bảo phân tích lại và cải thiện. Đã chạy lại 12 câu tìm của bài thẩm định: đúng cả 12 kết quả. Chủ dự án duyệt làm đợt 1.
- **Lỗi có thật:** 98 mục khái niệm dùng chung câu "Việc này liên quan đến… Chỉ sửa đúng phần này"; 157 mục thường tự chọn sẵn yêu cầu mà người xem chưa chọn; "AI" bị viết thành "aI" ở 4 mục tiếng Việt, 2 mục tiếng Anh.
- **Đã làm:** hai ô ngữ cảnh ra ngoài; bỏ chọn sẵn; bảy kiểu câu (sửa, thêm, sửa giúp, kiểm tra, làm giúp, dặn AI, giải thích), xếp loại ở `WAYS` trong `kit.js`; ví dụ ở trang chủ có đủ màn hình và hiện trạng. Lý do nằm trong `docs/DESIGN.md`.
- **Kiểm tra:** `check.mjs` nay thử mọi kiểu câu của 275 mục ở hai ngôn ngữ; xem bằng mắt sáng, tối, 1280 và 375px.
- **Kế hoạch đã trình, chưa được bảo làm:**
  - Đợt 2, triệu chứng: 15 đến 20 trang như "Trang trắng", "Bấm không ăn", "Mất dữ liệu", mỗi trang có nguyên nhân hay gặp, cách tự xem và câu nhờ AI tìm nguyên nhân. Cần nguồn và người khác kiểm chứng. Tìm kiếm hiện kém ở loại câu này: trong 16 câu thử thêm, khoảng 9 câu đúng ngay đầu.
  - Đợt 3, lối vào "Mới bắt đầu?": khoảng 20 mục theo thứ tự ý tưởng, làm, sửa, đưa lên mạng, giữ an toàn.
  - Chưa nên làm: ghi lại câu người xem gõ (trái quy tắc không thu thập dữ liệu), thêm mục cho đủ số, chatbot.
- **Đo:** không đo. Giao việc: 0.

## 02/01/2027: Trang 404, trang chủ riêng cho mỗi ngôn ngữ

- **Yêu cầu:** chủ dự án bảo làm hết các chỗ còn hở của lần rà trước. Đây là nhóm lối vào trang. Push protection và thử trên iPhone: chủ dự án đã xong. Gửi `sitemap.xml` để từ từ, không nhắc lại.
- **Đã làm:**
  - `404.html`: lời báo, nút về trang chủ, link tới mục Error page.
  - `/vi/` và `/en/` là trang chủ thật, đọc được khi tắt script, có `hreflang`, nằm trong `sitemap.xml` thay cho `/`. Trang `/` khai `/vi/` là bản chính, để Google không thấy hai trang giống nhau.
  - Tiêu đề trang chủ: "Từ điển trực quan về giao diện, web và ứng dụng". Thêm `favicon.ico`, `apple-touch-icon.png`, vẽ từ biểu tượng cũ.
- **Độ nặng của trang, đã đo, quyết định không tách dữ liệu:** giả lập điện thoại tầm trung, 4G yếu (1,6 Mbps, trễ 150 ms, máy chậm 4 lần).
  - Trang thật trước khi sửa: trang một mục hiện chữ sau khoảng 2,2 giây, dùng được ô tìm sau khoảng 4,4 giây; trang chủ trống tới giây thứ 4 rồi nhảy bố cục (CLS 0,77). Trang chủ mới có sẵn chữ nên hết trống, CLS còn 0,004 khi đo trên máy.
  - Thử trên máy: để phần đọc dài tải sau thì dữ liệu từ 406 còn 258 KB, ô tìm dùng được sớm hơn 1,2 giây, chỉ ở lần mở đầu; thời điểm đọc được chữ không đổi. Gộp 18 tệp thành một: nhanh hơn 0,2 giây. Đổi cách tải phông: không khác. Không đáng so với việc mọi màn hình phải chờ dữ liệu. Xem lại khi dữ liệu vượt khoảng 800 KB đã nén.
  - Sửa một lỗi thấy khi đo: gõ vào ô tìm lúc trang đang tải thì chữ bị xoá. Nay giữ lại và tìm luôn; ô tìm cũng có chữ gợi ý ngay từ đầu.
- **Kiểm tra:** sáng và tối, 1280 và 375px, bản tắt script; đi thử `/`, `/vi/`, `/en/`, `/#modal`, `/#modal-vs-drawer`, `/#sau-lop`, đổi ngôn ngữ, nút quay lại. `check.mjs` đạt 275 mục; tìm kiếm 100% (vi), 98% (en).
- **Lưu ý cho AI tiếp theo:** the dropped files in local screenshots come from the short queue of `python3 -m http.server`; `ThreadingHTTPServer.request_queue_size = 128` in a small script fixes it. Headless Chrome takes no screenshot with scripts turned off, so strip the `<script>` tags from a copy instead.
- **Đo:** không đo. Giao việc: 0.

## 02/01/2027: Bàn giao, rà soát trang thật

- **Yêu cầu:** chủ dự án bảo bàn giao sang phiên mới và xem trang còn việc gì. PR 10 tới PR 14 đã merge, trang thật đã khớp: 275 mục, 18 chủ đề. Không có việc dở.
- **Rà trang thật, những chỗ còn hở, xếp theo mức đáng làm:**
  1. Gõ sai địa chỉ thì gặp trang lỗi trắng của Vercel, không có đường về. `/vi/` và `/en/` cũng báo lỗi 404, nên trang chủ tiếng Anh không có địa chỉ riêng để gửi hay để Google thấy. Trang chủ trống khi tắt script.
  2. Tiêu đề trang chủ trên Google chỉ là "HowtoVibe", chưa nói trang làm gì. Chưa có biểu tượng cho màn hình chính iPhone (`apple-touch-icon`) và chưa có `favicon.ico`.
  3. Mỗi trang tải đủ 18 tệp dữ liệu, khoảng 444 KB đã nén, dù người xem chỉ mở một mục. Mạng điện thoại yếu sẽ thấy chậm. Chưa đo thời gian thật.
  4. Lời giới thiệu repo trên GitHub còn ghi 195 mục.
- **Ý chủ dự án để sau:** ngày "Đã kiểm lần cuối" ở mỗi mục, và lịch rà nội dung (máy gọi thử link nguồn hằng tháng, khoảng 40 mục dễ cũ mỗi 3 tháng, toàn bộ mỗi năm, mỗi đợt một PR). Không làm khi chưa được bảo.
- **Chưa chốt:** ảnh xem trước riêng cho từng mục, tên miền riêng.
- **Chủ dự án tự làm:** bật Push protection (Secret scanning đã bật); gửi `sitemap.xml` cho Google Search Console, nếu định mua tên miền thì mua trước; thử trang trên iPhone thật.
- **Đo:** khởi động ~81k · đỉnh ~339k · compact 0 · cache 96.9% · chi phí quy đổi 2502k · ghi lại cache 1 lần (1 sau nghỉ, 598k) · subagent 111 lần (2434k) · effort medium:88 · làm 34 phút · Giao việc: Sonnet 7, Haiku 0, Opus kiểm chứng 5.
- **Lưu ý cho AI tiếp theo:**
  - Item 1: `tools/pages.mjs` builds every page from `site/index.html` with `page()`; a home view per language and a `404.html` fit there. `here()` and `addr()` in `app.js` map an empty id to `/`, so a real `/vi/` and `/en/` need both changed, plus `hreflang` and the sitemap. `setLang` renders the home before `route`. Keep `/` working.
  - Item 3: search needs `say` of all entries, but drawings (`demo`, `css`) are the heavy part and only the visible ones are needed. Measure first. There is no build step by rule, so any split must come from `tools/pages.mjs` or a plain second file per topic.
  - Auto mode blocked two bundled commands that edited `CLAUDE.md` together with other files. Run edits, checks and pushes as separate commands.
  - The search floor in `CLAUDE.md` (98 vi, 97 en) still holds; the last run gave 100 and 98.

## 02/01/2027: Đưa "sáu lớp" lên đầu trang chủ

- **Yêu cầu và lý do của chủ dự án:** "Mọi màn hình đều xếp từ sáu lớp" là điều người làm cần nắm trước tiên, nên đặt trên "Xem cả màn hình qua 10 phong cách".
- **Đã làm:** hai lối vào cùng một kiểu hàng, xếp chồng, đứng trước 18 ô chủ đề. Bỏ `.pg-rest`, nên đổi số chủ đề không còn phải sửa bố cục trang chủ.
- **Kiểm tra:** xem bằng mắt ở 1280px và 375px; `check.mjs` đạt.
- **Lưu ý cho AI tiếp theo:** two headless browsers at once make `python3 -m http.server` drop files, so topics go missing in the picture. Shoot one at a time.
- **Đo:** không đo. Giao việc: 0, vì sửa vài dòng.

## 02/01/2027: Trang riêng cho chủ đề và cặp so sánh

- **Yêu cầu:** Google thấy được trang chủ đề và trang so sánh, không chỉ từng mục.
- **Đã làm:** 18 chủ đề và 185 cặp so sánh có địa chỉ thật ở cả hai ngôn ngữ, đọc được khi tắt script, có trong `sitemap.xml` (957 địa chỉ). Trang một mục dẫn tới chủ đề và cặp so sánh bằng địa chỉ thật. Địa chỉ cũ `#g-…` và `#a-vs-b` tự đổi sang địa chỉ mới.
- **Quyết định:**
  - Chỉ cặp mà cả hai mục cùng nhắc nhau ở "dễ nhầm với" mới có trang riêng (185 trên 511). Các cặp khác vẫn xem được bằng `#`. Tạo đủ thì hơn 1.000 trang ghép chữ, dễ bị Google coi là trang loãng.
  - Mỗi cặp một địa chỉ, xếp theo thứ tự trong từ điển; đảo chiều thì tự về địa chỉ đó.
  - Chủ đề có địa chỉ riêng theo ngôn ngữ (`/vi/bo-cuc/`, `/en/layout/`), khai báo bằng `slug`. Đã chia sẻ thì không đổi.
- **Kiểm tra:** địa chỉ cũ, đảo chiều, đổi ngôn ngữ, nút lùi trên trình duyệt; xem bằng mắt bản có script và bản tắt script ở khổ máy tính. `check.mjs` chặn địa chỉ chủ đề trùng nhau hoặc trùng `id` của mục.
- **Chưa kiểm:** iPhone thật; Google có nhận trang hay không phải chờ sau khi gửi sitemap.
- **Việc còn lại:** ảnh xem trước từng mục, tên miền riêng (chưa chốt); Secret scanning với Push protection; gửi `sitemap.xml` cho Google Search Console.
- **Đo:** không đo. Giao việc: 0, vì sửa nhỏ trên ba tệp có liên quan chặt.

## 02/01/2027: Thêm năm chủ đề mới, 60 mục

- **Yêu cầu:** chủ dự án hỏi còn nên bổ sung kiến thức gì, rồi bảo merge các PR đang mở (PR 10 và PR 11, đã merge) và làm các chủ đề được đề xuất.
- **Đã làm:** năm chủ đề, mỗi chủ đề 12 mục: Ai cũng dùng được, Ứng dụng điện thoại, An toàn và dữ liệu, Làm việc với AI, Được tìm thấy và đo lường. Trang có 275 mục, 18 chủ đề.
- **Quyết định:**
  - Chưa thêm phong cách giao diện hay dạng màn hình: 10 phong cách đã đủ phần cốt lõi, sáu dạng màn hình đã chốt dừng. Chỗ thiếu thật là kiến thức làm sản phẩm.
  - Không ghi mức phí của kho ứng dụng, tên phiên bản model hay giới hạn hay đổi, vì người đọc không biết khi nào số đã cũ.
  - "Sáu lớp" ở trang chủ: 18 chủ đề chia 4 cột dư 2 nên nó lấp hai ô cuối; ở 3 và 2 cột nó chiếm một hàng riêng.
  - Ba chủ đề An toàn và dữ liệu, Làm việc với AI, Được tìm thấy và đo lường dùng câu "Việc này liên quan đến…", như Phía sau màn hình.
- **Kiểm tra:** năm AI khác người viết đối chiếu từng mục với nguồn chính thức và sửa các điểm sai. Đáng nhớ: noindex không bảo vệ được trang riêng tư; đổi tên cột có thể làm mất dữ liệu; ví dụ A/B ban đầu dạy kết luận quá sớm.
- **Tìm kiếm, trong 4 kết quả đầu:** 60 mục mới lần đo đầu 95% (vi) và 93% (en), sau khi bổ sung cách nói 100% và 97%. Mục mới làm 215 mục cũ bản tiếng Anh tụt từ 97% xuống 95%; thêm cách nói cho 10 mục cũ thì lên 99%. Cả bài: 100% và 98%. Số sau khi sửa cao hơn thực tế, vì người sửa đã thấy câu trượt.
- **Lưu ý cho AI tiếp theo:**
  - Recheck when they age: `pwa` (install on iPhone), `in-app-purchase` (rules differ by country), `mcp`, `plan-mode`, `rules-file`, `subagent` (sourced from one product).
  - The exam is now partly tuned. For an honest number, have a fresh subagent write a second blind set.
  - New entries crowd old ones in search: after adding entries, rerun the eval on the old ones too.
  - Apple HIG pages are JavaScript-only; their text is at `developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`.
- **Chưa kiểm:** iPhone thật.
- **Việc còn lại:** trang riêng cho chủ đề và cặp so sánh, ảnh xem trước từng mục, tên miền riêng (chưa chốt); Secret scanning với Push protection; gửi `sitemap.xml` cho Google Search Console.
- **Đo:** không đo. Giao việc: Sonnet 6, Haiku 0, Opus kiểm chứng 5.

## 02/01/2027: Câu thi tìm kiếm cho 20 mục mới

- **Yêu cầu:** đo xem người xem tả 20 mục của hai chủ đề Phong cách giao diện và Bộ giao diện dựng sẵn thì có tìm ra không, sửa mục nào khó tìm.
- **Đã làm:** thêm 20 cặp câu thi (Việt, Anh) do một AI khác viết mù, chỉ được cho tên và một dòng mô tả. Bài thi nay phủ đủ 215 mục.
- **Kết quả 20 mục mới, trong 4 kết quả đầu:** trước khi sửa 19/20 (vi) và 19/20 (en); sau khi sửa 20/20 và 20/20. Đúng ngay đầu: 17/20 (vi), 18/20 (en).
- **Cả bài:** 98% (vi), 97% (en). Riêng 195 mục cũ giữ nguyên 97% và 97%.
- **Sửa:** hai mục trượt đều đứng thứ 5, câu hỏi công bằng. Thêm cách nói vào `say` của `radix-ui` (bàn phím, người khiếm thị, không kèm css) và `component-library` (dùng lại một nút cho mọi trang). Không đổi kiến thức, không đổi cách tìm.
- **Lưu ý khi đọc số:** số sau khi sửa không còn mù với hai mục này, vì người sửa đã thấy câu trượt. Con số khách quan là 19/20.
- **Việc còn lại:** chủ dự án chọn ý tiếp theo (trang riêng cho chủ đề và cặp so sánh; ảnh xem trước từng mục; tên miền riêng); Secret scanning với Push protection; gửi `sitemap.xml` cho Google Search Console; thử iPhone thật.
- **Đo:** không đo. Giao việc: Sonnet 1, Haiku 0.

## 02/01/2027: Bàn giao, câu thi tìm kiếm cho 20 mục mới

- **Yêu cầu:** chủ dự án bảo bàn giao và mở phiên mới. PR 8 và PR 9 đã merge, trang thật đã khớp: 215 mục, 13 chủ đề. Không có việc dở.
- **Việc cho phiên mới:** viết câu thi tìm kiếm cho 20 mục của hai chủ đề Phong cách giao diện và Bộ giao diện dựng sẵn. Hiện `search-eval.mjs` mới đo 195 mục, nên chưa biết người xem tả mấy thứ này có tìm ra không.
- **Chủ dự án tự làm:** bật Secret scanning và Push protection trên GitHub; gửi `sitemap.xml` cho Google Search Console (nếu Google đưa mã xác minh thì gắn vào trang giúp); thử trang trên iPhone thật, nhất là Liquid Glass.
- **Ý để sau, chưa chốt, hỏi chủ dự án trước khi làm:** trang riêng cho 13 chủ đề và các cặp so sánh; ảnh xem trước riêng cho từng mục; tên miền riêng.
- **Đo:** khởi động ~82k · đỉnh ~470k · compact 0 · cache 97.7% · chi phí quy đổi 2364k · ghi lại cache 0 lần (0 sau nghỉ, 0k) · subagent 13 lần (426k) · effort medium:58 · làm 37 phút · Giao việc: Sonnet 0, Haiku 0.
- **Lưu ý cho AI tiếp theo:**
  - The exam must stay blind. Whoever writes the 20 new queries gets only names and a one-line neutral description, and must not open `site/data/*`. Whoever improves `say` must not copy a query into it: add natural phrases, then rerun the eval.
  - The old 195 entries must stay at 97% and 97% (top 4). Report the 20 new ones as their own number first, then the total.
  - If a new query fails, decide whether the query is unfair (a real person would never say it) or the entry lacks words. Do not tune `find()` for one query.
  - Kit facts age fast: recheck `bootstrap` when version 6 is stable, `material-ui` when it leaves Material Design 2, `shadcn-ui` and `radix-ui` if the default base changes again.
  - Headless Chrome paints blur edges mirrored (pink smudges on Liquid Glass). That is the capture, not the page: WebKit draws it clean.
  - `.pg-rest` on the home page relies on the topic count leaving remainder 1 at 4, 3 and 2 columns. A 14th topic breaks it.

## 02/01/2027: Thêm chủ đề Bộ giao diện dựng sẵn

- **Yêu cầu:** làm tiếp chủ đề đã để dành sau Phong cách giao diện.
- **Đã làm:** chủ đề thứ 13, 10 mục: Component library, Bootstrap, Tailwind CSS, Material UI, Ant Design, shadcn/ui, Radix UI, Chakra UI, Fluent UI, daisyUI. Trang có 215 mục.
- **Quyết định:**
  - Mở đầu bằng mục Component library để người đọc hiểu khái niệm chung trước khi gặp tên riêng.
  - Câu cho AI có mẫu riêng (`isKit` trong `kit.js`): xem dự án đang dùng bộ nào, không trộn hai bộ, làm thử một màn hình.
  - Không ghi thứ hạng phổ biến: W3Techs đếm trang web, State of CSS hỏi người làm web, hai cách cho kết quả ngược nhau và đổi theo tháng.
  - "Sáu lớp" ở trang chủ chuyển vào phần trống của hàng ô cuối, vì 13 ô để lẻ một ô.
- **Kiểm tra:** một AI khác đối chiếu cả 10 mục với tài liệu chính thức, sửa 5 điểm, thay 2 nguồn. Đáng nhớ: từ tháng 7/2026 shadcn/ui mặc định dùng Base UI, không còn là Radix.
- **Xem lại khi:** Bootstrap 6 ra bản chính thức (nay đang alpha), Material UI chuyển khỏi Material Design 2.
- **Chưa làm:** câu thi tìm kiếm cho 20 mục của hai chủ đề mới (người viết nội dung không được viết); iPhone thật.
- **Việc còn lại:** Secret scanning với Push protection; gửi `sitemap.xml` cho Google Search Console.
- **Đo:** không đo.

## 02/01/2027: Thêm bốn dạng màn hình mẫu

- **Yêu cầu:** trang Phong cách giao diện có 6 dạng màn hình × 10 phong cách, cả hai ngôn ngữ, máy tính và điện thoại.
- **Đã làm:** thêm giới thiệu sản phẩm (học ngoại ngữ), chat với AI, bài viết (tạp chí du lịch), ứng dụng cá nhân (sức khoẻ). Thanh chọn dạng làm lại cho sáu lựa chọn, có biểu tượng.
- **Quyết định:**
  - Tên trang này thu còn 36px để thanh chọn nằm cùng hàng, màn hình mẫu lên cao hơn.
  - Trên điện thoại, sáu dạng xếp lưới 3 × 2 thay vì cuộn ngang: thấy đủ ngay, và khác hẳn hàng tên phong cách.
  - Tên phong cách ở khổ vừa vẫn xuống hai hàng: cuộn ngang thì người dùng chuột khó tới các tên cuối.
- **Kiểm tra:** 240 tổ hợp (6 dạng, 10 phong cách, 2 ngôn ngữ, 2 khổ) đo bằng máy, không chữ nào tràn khung. Xem bằng mắt trên Chrome và nhân Safari: 1280, 1210, 900, 390px, sáng và tối. Một AI khác soi ảnh như người dùng khó tính, 19 ý, sửa các ý đúng. `check.mjs` đạt 205 mục, tìm kiếm giữ 97% và 97%.
- **Còn yếu:** Neumorphism tương phản thấp, nút chính và nút phụ gần giống nhau; đó là nhược điểm thật của phong cách này.
- **Chưa kiểm:** iPhone thật.
- **Việc còn lại:** chủ đề "Bộ giao diện dựng sẵn"; Secret scanning với Push protection; gửi `sitemap.xml` cho Google Search Console.
- **Đo:** không đo.

## 02/01/2027: Bàn giao, thêm bốn dạng màn hình mẫu

- **Yêu cầu:** chủ dự án hỏi vì sao chỉ có mẫu bán hàng và quản lý, rồi chốt làm thêm bốn dạng, mỗi dạng một ngành. PR 6 đã merge, trang thật đã khớp.
- **Việc cho phiên mới:** thêm vào `SCREENS` bốn mẫu, để có 6 dạng × 10 phong cách:
  - Trang giới thiệu sản phẩm: ứng dụng học ngoại ngữ (phần mở đầu, tính năng, bảng giá).
  - Trò chuyện với AI: trợ lý AI (khung chat, ô nhập, lịch sử).
  - Bài viết, blog: tạp chí du lịch (chữ dài, ảnh, mục lục).
  - Ứng dụng cá nhân: theo dõi sức khoẻ (thẻ số liệu, mục tiêu, lịch).
- **Quyết định:** dừng ở 6 dạng, nhiều hơn thì người xem bị ngợp. Giữ hai mẫu quán cà phê.
- **Việc còn lại khác:** chủ đề "Bộ giao diện dựng sẵn"; thử trên iPhone thật; hai việc chỉ chủ dự án bấm được (Secret scanning, Search Console); các ý để sau ở mục bàn giao trước.
- **Đo:** khởi động ~81k · đỉnh ~503k · compact 0 · cache 98.0% · chi phí quy đổi 2678k · ghi lại cache 0 lần (0 sau nghỉ, 0k) · subagent 10 lần (419k) · effort medium:80 · làm 49 phút · Giao việc: Sonnet 0, Haiku 0.
- **Lưu ý cho AI tiếp theo:**
  - Layout HTML is in `site/screens.js`, skins in `site/screens.css`. A skin is mostly `--x-*` variables, so a new screen built from the shared parts (`.sx-c`, `.sx-b`, `.sx-g`, `.sx-f`, `.sx-th`, `.sx-p`, `.sx-nav`, `.sx-side`) gets most of the look for free. Bento, Minimalism and Liquid Glass need their own layout rules per screen.
  - Liquid Glass: glass only on bars and floating buttons, never on content cards (Apple HIG). Put something recognisable behind the glass or it reads as a plain gradient.
  - `.pg-kinds` is a two-button switch. Six kinds will not fit beside the title or on a phone: redesign it, and keep it visibly different from the row of style names.
  - `tools/screens.sh <kinds> [styles|all] [wide|phone] [vi|en]` prints one picture of every style. A skin rule that hits the wrong screen shows up there at once.
  - Pseudo-elements inside `:is()` are ignored by browsers; write them outside.
  - In WebKit, `takeSnapshot` does not draw `backdrop-filter`; capture the real window instead. Python's plain `http.server` drops files when four browsers load at once.

---

## 02/01/2027: Thêm chủ đề Phong cách giao diện

- **Yêu cầu:** thêm nội dung về giao diện phổ biến suốt 10 năm qua. Chủ dự án chọn làm phong cách trước, bộ giao diện dựng sẵn sau.
- **Đã làm:** chủ đề thứ 12, 10 mục: Skeuomorphism, Minimalism, Flat design, Material Design, Flat 2.0, Neumorphism, Glassmorphism, Bento grid, Neobrutalism, Liquid Glass. Trang có 205 mục.
- **Quyết định:**
  - Không gọi là "top 10 năm": không ai đếm phong cách. Chỉ nêu thời điểm khi có nguồn.
  - Hình vẽ cùng một thẻ gọi cà phê đổi áo theo từng phong cách, để chỉ còn khác ở vẻ ngoài. Chủ đề này được dùng màu riêng trong hình; ô ở trang chủ lấy Neumorphism vì gần đơn sắc.
  - Câu cho AI có mẫu riêng (`isStyle` trong `kit.js`): đổi cả vẻ ngoài, giữ nội dung, làm thử một màn hình trước.
- **Thêm theo góp ý của chủ dự án:** giao diện là thứ tổng thể, người tham khảo thiết kế cần được nhìn. Chủ đề mở bằng một màn hình lớn đổi theo 10 phong cách, hai mẫu (bán hàng, quản lý), có bản điện thoại; mỗi mục phong cách và trang chủ đều có lối vào.
- **Kiểm tra:** `check.mjs` đạt 205 mục; một AI khác kiểm chứng, mở đủ 14 nguồn, sửa 7 điểm. Tìm kiếm giữ 97% và 97%. Xem bằng nhân Safari, 390px và 1280px, sáng và tối.
- **Chưa làm:** câu thi tìm kiếm cho 10 mục mới (người viết nội dung không được viết).
- **Việc còn lại:** chủ đề "Bộ giao diện dựng sẵn": Bootstrap, Tailwind CSS, Material UI, Ant Design, shadcn/ui, Radix, Chakra UI, Fluent UI, daisyUI. Số liệu phổ biến phải ghi nguồn và ngày đo (W3Techs đếm trang web, State of CSS hỏi người làm web, hai cách cho kết quả ngược nhau).
- **Đo:** không đo.

---

## 02/01/2027: Sửa tên nguồn, kiểm trang trên Safari

- **Yêu cầu:** sửa tên nguồn bị mất chữ trong dấu `<>`, kiểm trang thật trên Safari.
- **Đã làm:**
  - Tên nguồn hiện đủ "MDN: `<hr>` element" ở cả hai ngôn ngữ, bật hay tắt script. Hàm `esc` chuyển sang `kit.js`, trang và `tools/pages.mjs` dùng chung.
  - Sửa lỗi chỉ có trên Safari: chữ trong hình nhỏ phình ra và bị cắt (rõ nhất ở Banner, Toast trên điện thoại). Hình thu nhỏ bằng `transform` thay cho `zoom`; Chrome không đổi.
- **Kiểm tra:** `check.mjs` đạt 195 mục. Chạy bằng WebKit của macOS (nhân của Safari), khổ 390px và 1280px, sáng và tối: trang chủ, tìm kiếm, chủ đề, mục vi và en, so sánh, sáu lớp, nút nền, đổi ngôn ngữ, lùi và tiến đúng chỗ cuộn, sao chép câu. Không lỗi script, không tràn ngang.
- **Chưa kiểm:** iPhone thật hoặc iPhone giả lập (máy chưa có Xcode): bàn phím ảo, thanh địa chỉ co giãn, chạm tay. Khung xem trước trên Messenger, Zalo.
- **Việc còn lại:** như mục bàn giao bên dưới, trừ lỗi tên nguồn.
- **Đo:** không đo.
- **Lưu ý cho AI tiếp theo:**
  - WebKit check without Xcode: a small Swift program with `WKWebView` works. Turn off window occlusion detection, otherwise the page counts as hidden, entry animations stay at 0 and screens look blank.
  - `.scr` (six layers) still uses `zoom`; its text stays above 9px at the sizes checked.

---

## 02/01/2027: Bàn giao sau khi mở công khai

- **Yêu cầu:** bàn giao sang phiên mới. Phiên này đã nối Vercel, làm link riêng cho từng mục, trang giới thiệu, khung xem trước link, giấy phép MIT, chốt chặn riêng tư và mở công khai repo.
- **Hiện trạng:** trang chạy tại https://howtovibe.vercel.app, tự cập nhật từ `main`. Repo công khai, không có PR hay việc dở dang. Chi tiết ở hai mục bên dưới.
- **Việc còn lại:**
  - Sửa lỗi nhỏ: tên nguồn có ký hiệu mã, như "MDN: `<hr>` element", hiện thiếu chữ `<hr>` khi bật script.
  - Kiểm trên Safari và điện thoại thật; khung xem trước trên Messenger, Zalo.
  - Chủ dự án tự bấm: bật Secret scanning và Push protection của GitHub (02/01/2027 còn tắt); gửi `sitemap.xml` cho Google Search Console.
  - Ý để sau, chưa chốt: trang riêng cho 11 chủ đề và các cặp so sánh; ảnh xem trước riêng cho từng mục; tên miền riêng.
- **Đo:** khởi động ~82k · đỉnh ~420k · compact 0 · cache 98.0% · chi phí quy đổi 3995k · ghi lại cache 1 lần (1 sau nghỉ, 750k) · subagent 2 lần (2k) · effort medium:129 · làm 85 phút · Giao việc: Sonnet 0, Haiku 0.
- **Lưu ý cho AI tiếp theo:**
  - `<hr>` bug: `renderTerm` in `site/app.js` puts `t.src` names into HTML unescaped; `tools/pages.mjs` already escapes them. Escape there, do not touch the data.
  - Vercel does not report to GitHub for this repo (commit status is off in its settings). No status on a PR is normal; check the live page instead.
  - Testing back and forward in headless Chrome: use real mouse events. Scripted clicks get dropped from a full history (50 entries) and look like a bug in `route()`.
  - After merging, `git push` runs the privacy hook; the list of private names is only in `.git/private-names` on the Mac.

---

## 31/12/2026: Đồng bộ kit 2.6 (phiên kit)

- **Yêu cầu:** giao bản kit 2.6 xuống dự án (`/kitsync`).
- **Đã làm:** `.claude/WORKFLOW.md` 2.5 → 2.6, thêm hướng dẫn `.claude/workflow/public.md` và máy soi `.claude/privacy_check.py`; hai hướng dẫn mà dự án đã tự sửa trở về đúng bản kit, vì kit cũng đã bỏ ví dụ mang tên riêng. Không đổi trang web.
- **Hai lớp chặn, giữ cả hai:** `tools/privacy.mjs` chạy ở `git push` trên máy đã bật, soi được cả tên dự án riêng. Hook mới trong `.claude/settings.json` chạy ở mọi phiên Claude mà không cần bật, soi thêm nội dung lệnh `gh`.
- **Lưu ý cho AI tiếp theo:** something the owner agrees to publish must be allowed in both places: `.claude/privacy-allow.txt` and the rules in `tools/privacy.mjs`.

---

## 31/12/2026: Link riêng cho từng mục, chuẩn bị Vercel

- **Yêu cầu:** nối Vercel và cho mỗi mục một link thật.
- **Đã làm:** `tools/pages.mjs` tạo 390 trang (195 mục, hai ngôn ngữ) có tiêu đề, mô tả, thẻ xem trước và nội dung đọc được khi tắt script; `app.js` dùng địa chỉ thật; `check.mjs` báo lỗi khi trang cũ hơn nội dung; `vercel.json`.
- **Quyết định:** trang tạo sẵn và lưu trong repo để giữ quy tắc "không bước build". Trang riêng cho so sánh và chủ đề để sau.
- **Kiểm tra:** `check.mjs` đạt 195 mục; tìm kiếm giữ 97% và 97%. Chrome mở 390 trang ở khổ 375px, tắt và bật script: đúng chữ, không tràn ngang, không lỗi. Link cũ, lùi và tiến, vị trí cuộn, đổi ngôn ngữ, 516 cặp so sánh đều đạt. Repo không có khoá, email thật, đường dẫn máy.
- **Chưa kiểm:** Safari, Firefox, điện thoại thật; khung xem trước trên Zalo, Facebook; Google lập chỉ mục.
- **Nối Vercel:** chủ dự án đã Deploy, trang công khai tại https://howtovibe.vercel.app. Đã so 406 tệp trên trang thật với repo: khớp hết. Đã điền `SITE`.
- **Việc còn lại:** gửi sitemap cho Google Search Console (chủ dự án tự đăng nhập).
- **Mở công khai:** chủ dự án chọn giấy phép MIT và chỉ dùng một repo này. Lịch sử đã lọc tên dự án riêng; số PR trong nhật ký trước mục này là của repo gốc, đã xoá ngày 31/12/2026. `tools/privacy.mjs` quét mọi lần đẩy.
- **Đo:** không đo.
- **Lưu ý cho AI tiếp theo:**
  - This repo is meant to be public: never write names of the owner's private projects, here or in commit messages and PRs. The pre-push hook (`tools/privacy.mjs --install`) blocks known leaks, but it cannot read pictures, PR text or comments.
  - The domain lives in `site/index.html` (canonical, `og:url`, `og:image`); `tools/pages.mjs` reads it from the canonical tag for every other page, sitemap and robots.
  - Link previews use `site/og-vi.png` and `site/og-en.png`, one picture per language for all entries.
  - Source names are inserted raw in `renderTerm`: "MDN: <hr> element" loses its tag name. Not fixed here.

---

## 31/12/2026: Nút nền sáng tối, bàn giao sang phiên nối Vercel

- **Yêu cầu:** có nút đổi nền sáng và tối; chân trang ghi "From Duyle1710 with love"; bàn giao phiên mới để nối Vercel và làm phần link trang.
- **Đã làm:** nút đổi nền trên thanh đầu (chưa chọn thì theo máy, đã chọn thì nhớ trên trình duyệt); dòng tác giả ở chân trang. Trước đó PR 3, 4, 5 đã merge: giao diện mới, ví dụ sống, trang so sánh.
- **Quyết định:** lý do thiết kế ở [DESIGN.md](DESIGN.md). Chủ dự án chọn làm link trang cùng lúc nối Vercel.
- **Kiểm tra:** `check.mjs` đạt 195 mục; đổi nền, nhớ lựa chọn, theo máy đều đúng trong Chrome; thanh đầu không chồng nhau từ 320 đến 1360px, hai ngôn ngữ.
- **Chưa kiểm:** Safari, Firefox, điện thoại thật, trình đọc màn hình; chưa có người thật dùng thử ô tìm.
- **Việc còn lại:** nối Vercel (thư mục `site/`); trang riêng cho từng mục; sau đó sửa mục "Triển khai" trong `CLAUDE.md`.
- **Đo:** khởi động ~81k · đỉnh ~379k · compact 0 · cache 97.0% · chi phí quy đổi 2588k · ghi lại cache 1 lần (1 sau nghỉ, 488k) · subagent 5 lần (285k) · effort medium:70 · làm 45 phút · Giao việc: Sonnet 0, Haiku 0; 2 lần rà ảnh chạy Opus.
- **Lưu ý cho AI tiếp theo:**
  - Branch from `claude/nen-sang-toi` while its PR is open.
  - Why per-entry pages: everything lives behind `#id`, which servers and Google never see, so a shared link previews as the generic home page and "modal là gì" cannot find an entry. `#id`, `#g-…`, `#a-vs-b` and `#sau-lop` addresses must keep working.
  - Conflict to settle first: the project rule is "no build step", yet 195 entries × 2 languages need real HTML files. Smallest fit: a script in `tools/` that writes committed files, with `check.mjs` failing when they are stale. Canonical links and a sitemap need the final domain, which is not chosen.
  - Going live makes the content public, so it needs the owner's explicit yes. Connecting GitHub to Vercel is a click only the owner can do.
  - `route()` in `site/app.js` owns navigation. DOM ids must not equal an entry id. A script that walks more than about 200 hash changes in one page hangs in Chrome: split it.
  - Private preview: artifact slug `817622d2-31cb-4b7b-8466-df79fe72b225`, live version `1798722517-3613`, owner only. Clean paths do not work inside the artifact, only `#` addresses.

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
