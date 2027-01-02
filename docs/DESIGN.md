# Thiết kế giao diện HowtoVibe

Đọc trước khi sửa `site/index.html`, `site/style.css` hoặc phần vẽ trang trong `site/app.js`. Mỗi dòng: quyết định, rồi lý do.

## Nguyên tắc
- **Mỗi màn hình một việc.** Trang chủ: tả hoặc chọn chủ đề. Chủ đề: chọn một mục. Một mục: hiểu nó, rồi lấy câu cho AI. Bản cũ có ba bộ điều hướng và 195 thẻ cùng lúc nên người xem không biết bắt đầu từ đâu.
- **Bớt trước khi thêm.** Phân chia bằng khoảng trắng và đường kẻ mảnh, không bằng hộp. Nền xám chỉ dành cho hình minh hoạ và câu để sao chép.
- **Chuyển động ở nơi đang nhìn.** Hình nhỏ đứng yên với khung xám, chỉ chạy và lên màu xanh khi được chỉ vào hoặc nhận bàn phím. Hình lớn ở trang một mục thì luôn chạy. Trên điện thoại hình nhỏ đứng yên. Trang chủ có đúng một thứ tự chạy là ví dụ sống, để người lạ hiểu cách dùng mà không phải đọc; nó dừng khi được chỉ vào, khi bấm "Dừng hình động" và khi máy đặt giảm chuyển động.

## Màn hình
| Màn hình | Địa chỉ | Cách bày |
|---|---|---|
| Trang chủ | `/vi/`, `/en/` | Câu hỏi, ô tìm, ví dụ sống ba bước (tả, tên, câu cho AI), rồi hai lối vào xếp chồng, sau đó là 18 ô chủ đề. "Mọi màn hình đều xếp từ sáu lớp" đứng đầu vì đó là điều người làm cần nắm trước tiên. "Xem cả màn hình qua 10 phong cách" đứng sau, cho người đến để tham khảo thiết kế. Mỗi ô ghi số mục và ba tên đầu: thiếu dòng này chủ dự án đã tưởng trang chỉ có 12 mục |
| Kết quả tìm | không có | Kết quả khớp nhất bày lớn, còn lại là hàng: hình, tên, tên thường, định nghĩa. Người xem nhận ra thứ mình cần nhờ lời giải thích, không chỉ nhờ hình |
| Chủ đề | `/vi/bo-cuc/`, `/en/layout/` | Tên, một đoạn dẫn, lưới 3 cột |
| Phong cách giao diện | `/vi/phong-cach/` | Một màn hình lớn đổi theo phong cách được chọn, sáu dạng mỗi dạng một ngành: bán hàng, quản lý (quán cà phê), giới thiệu sản phẩm (học ngoại ngữ), chat với AI, bài viết (tạp chí du lịch), ứng dụng cá nhân (sức khoẻ). Dừng ở sáu, nhiều hơn người xem bị ngợp. Hai hàng nút phải trông khác hẳn nhau: dạng màn hình là một thanh viền bo tròn có biểu tượng, tên phong cách là hàng chữ trơn. Thanh dạng nằm cạnh tên trang, dưới 1160px thành hàng riêng, trên điện thoại thành lưới 3 × 2 để thấy đủ sáu. Tên trang này nhỏ hơn trang khác (36px) để màn hình mẫu lên cao. Nhìn trước, đọc sau: lời dẫn và lưới 10 mục nằm bên dưới. Lý do: người tìm kiểu thiết kế cần thấy tổng thể, không cần tra chữ. Mỗi mục phong cách cũng có màn hình này, nên link của mục là link để gửi cho người khác |
| Mới bắt đầu | `/vi/moi-bat-dau/`, `/en/start-here/` | Chọn công cụ theo nhu cầu, rồi 21 mục có sẵn theo năm chặng: ý tưởng, dựng, sửa, đưa lên mạng, giữ an toàn. Lối vào là một dòng chữ ngay dưới ô tìm, không phải một khối: người mới nhìn chỗ đó đầu tiên, trang chủ không dài thêm, "sáu lớp" vẫn là khối đầu. Không khuyên dùng hãng nào |
| Nó đang hỏng | `/vi/dang-hong/`, `/en/something-broke/` | Danh sách 20 triệu chứng, chỉ chữ, hai cột. Đứng thứ hai ở trang chủ, sau sáu lớp |
| Một triệu chứng | `/vi/trang-trang/`, `/en/blank-page/` | Việc cần làm ngay (nếu có), cách tự xem, nguyên nhân hay gặp dẫn tới các mục, rồi câu cho AI. Câu luôn bảo AI tìm nguyên nhân trước, chưa sửa, vì một triệu chứng có nhiều nguyên nhân. Mọi triệu chứng dùng chung một hình: vẽ riêng thì người xem tưởng hình đó là nguyên nhân |
| Sáu lớp | `#sau-lop` | Danh sách lớp bên trái, màn hình mẫu bên phải |
| Một mục | `/vi/id/`, `/en/id/` | Tên, định nghĩa và hình ở đầu; bên dưới là các phần có nhãn bên trái, chữ bên phải |
| Sai địa chỉ | `404.html` | Nói không có trang, một nút về trang chủ, và tên của chính thứ đang thấy (Error page). Biết ngôn ngữ từ địa chỉ hoặc lựa chọn cũ thì hiện một tiếng, không biết thì hiện cả hai. Không tải từ điển nên mở nhanh |
| So sánh | `/vi/id-vs-id/` hoặc `#id-vs-id` | Hai hình lớn cạnh nhau, mở bằng câu nói rõ chỗ khác. Chỉ ghép chữ đã có trong hai mục, không viết thêm kiến thức ở đây. Hàng "Phân biệt với" dẫn tới trang này, vì người đang phân vân cần thấy cả hai |

- Mỗi mục có địa chỉ thật vì máy chủ và Google không thấy phần sau dấu `#`. Địa chỉ cũ `#id` tự đổi sang địa chỉ thật. Link nói rõ ngôn ngữ thì mở đúng ngôn ngữ đó, không ghi đè lựa chọn người xem đã bấm.
- Chủ đề có trang riêng; `slug` trong tệp dữ liệu là địa chỉ đã chia sẻ, không đổi. Tiếng Việt không khai báo thì lấy `id` bỏ `g-`.
- Cặp so sánh chỉ có trang riêng khi cả hai mục cùng nhắc nhau ở `not` (185 trên 511 cặp), xếp theo thứ tự trong từ điển nên đảo chiều vẫn về một địa chỉ. Các cặp khác và sáu lớp dùng `#`: chữ ở đó chỉ ghép lại, tạo cả nghìn trang giống nhau thì không giúp người tìm. Bỏ một chiều `not` là mất trang của cặp đó.
- `/` vẫn mở được, rồi đổi sang `/vi/` hoặc `/en/` theo lựa chọn đã nhớ, chưa có thì tiếng Việt. `/#modal`, `/#tat-ca` vẫn chạy như cũ.
- Trang chủ, trang Mới bắt đầu và trang triệu chứng chỉ có một nơi vẽ: đoạn giữa hai dấu `/* dùng chung */` trong `app.js`, `tools/pages.mjs` chạy lại đúng đoạn đó.
- Chữ trang một mục, chủ đề và so sánh có hai nơi vẽ: `renderTerm`, `renderTopic`, `renderPair` trong `app.js` và `tools/pages.mjs` (bản đọc khi tắt script). Đổi phần nào thì xem cả hai.
- Ô tìm là một phần tử duy nhất: lớn ở trang chủ, thu vào thanh trên cùng ở các trang khác, nên đang gõ không mất con trỏ.
- Phần "Nói với AI" cho sẵn câu dùng được ngay. Hai ô "Ở màn hình nào?" và "Hiện đang thế nào?" nằm ngay trên câu, vì thiếu hai điều đó thì AI phải đoán; chưa điền thì câu tự bảo AI hỏi lại. Các lựa chọn khác nằm sau "Chọn thêm yêu cầu" để người mới không gặp biểu mẫu dài.
- Không chọn sẵn yêu cầu nào: người ta chép ngay mà không đọc, AI sẽ sửa cả thứ đang ổn. Ngoại lệ: "Dặn AI" (nội dung chính là các lựa chọn) và khoá bí mật bị lộ (phải thu hồi trước).
- Mỗi mục có vài kiểu câu, kiểu đầu hiện sẵn: món trên màn hình thì sửa hoặc thêm; chuyện hỏng thì sửa giúp; thứ của dự án thì kiểm tra hoặc làm giúp; cách làm việc thì dặn AI. Khái niệm nào cũng có "Giải thích". Xếp loại ở `WAYS` trong `kit.js`. Câu cho khái niệm luôn bảo AI nói trước, chờ đồng ý rồi mới sửa.
- Hàng "Liên quan" gần cuối trang một mục chỉ có tên để bấm, tối đa 6, triệu chứng đứng trước. Lấy từ liên kết đã có (`related` trong `kit.js`), không soạn tay: danh sách dài và lỏng lẻo làm người mới ngợp. Không có liên kết thì không hiện hàng.
- Hình đại diện của mỗi chủ đề khai báo ở `COVER` trong `app.js`.

## Chữ
- Be Vietnam Pro, 400, 500 và 600: vẽ cho tiếng Việt nên dấu không dính vào chữ. Một phông cho cả trang.
- Trang chủ 36 đến 72px, tên trang 34 đến 48px, đoạn dẫn 18 đến 19px, chữ thường 17px (điện thoại 16px), chữ phụ nhỏ nhất 14px.

## Màu
Biến ở đầu `style.css`, mỗi biến có giá trị sáng và tối.
- Nền sáng hay tối theo cài đặt của máy cho đến khi người xem bấm nút trên thanh đầu; lựa chọn nhớ trên trình duyệt đó. Lý do có nút: chủ dự án dùng máy nền tối đã tưởng trang chỉ có màu đen.
- `--ink` chữ chính, `--soft` chữ phụ (đều đạt tương phản 4,5:1), `--wash` nền hình, `--rule` đường kẻ, `--edge` viền ô nhập (đạt 3:1).
- `--sel` màu xanh: khung quanh thứ đang được gọi tên, viền khi dùng bàn phím, lựa chọn đang bật. Không dùng để trang trí. "Cái này" ở trang chủ có khung xanh vì đó chính là thứ đang hỏi tên.

## Khoảng cách và khổ màn hình
- Nội dung rộng tối đa 1120px. Trang một mục có một trục dọc: cột trái 340px, mọi thứ bên phải thẳng mép với hình.
- Mốc: 1220 (các nút trên thanh đầu thu thành nút tròn), 1080, 860 và 700px. Dưới 700px lưới còn 2 cột, nhãn nằm trên chữ, ô tìm bám mép trên.
- Vùng bấm của nút cao ít nhất 44px. Hình bo 16px, nút chính và ô tìm bo tròn hẳn.

## Bẫy
- Lớp của trang mang tiền tố `pg-` vì hình minh hoạ dùng tên lớp ngắn; `check.mjs` chặn trùng.
- Khung xám của hình nhỏ có thêm viền mảnh màu nền, nếu bỏ thì khung chìm mất trên nền tối của Modal, Drawer.
- `id` trong trang không được trùng `id` của mục (đã gặp với `hero` và `tabs`), nếu không trình duyệt tự cuộn tới đó.
- Chrome bỏ qua lệnh đổi `#` sau khoảng 200 lần liên tiếp: kịch bản quét cả 275 mục phải chia đôi.
- Hình thu nhỏ bằng `transform: scale`, không bằng `zoom`: Safari không vẽ chữ dưới `zoom` nhỏ hơn 9px, nên chữ trong hình nhỏ phình ra và bị cắt.
- Sáu màn hình mẫu: HTML ở `site/screens.js`, mười bộ áo ở `site/screens.css`. Bố cục dùng chung, mỗi phong cách đổi biến `--x-*` và thêm vài nét riêng. Bento, Tối giản và Kính lỏng có bố cục riêng cho từng màn hình. Ảnh phong cảnh là SVG dùng năm màu `--v0` tới `--v4`, mỗi phong cách đặt lại. Luật riêng của một phong cách thắng luật `.narrow` cùng độ dài, nên sửa khổ máy tính xong phải xem lại khổ điện thoại. Thêm phong cách thì thêm một khối `.s-<id>`, chụp đủ các mẫu bằng `tools/screens.sh`, cả khổ máy tính và điện thoại. `drawLook` phải chạy sau khi trang đã hiện ra, vì cần đo bề rộng.
- Hình của chủ đề Phong cách giao diện được dùng màu riêng, vì màu là một phần của phong cách. Ô đại diện ở trang chủ vẫn phải gần đơn sắc.
