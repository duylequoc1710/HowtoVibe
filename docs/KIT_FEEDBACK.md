# Phản hồi cho kit

- **31/12/2026 · Token:** dự án bắt đầu ở thư mục nháp, chưa có kit. 14 agent viết và kiểm chứng nội dung đều thừa kế Opus, chi phí quy đổi của subagent 9158k, gấp 3 lần phiên chính (2991k). Nguyên nhân: không có quy tắc chọn model khi chưa vào kit. Đề xuất: viết nội dung theo mẫu có `check.mjs` chấm thì giao Sonnet, chỉ kiểm chứng bảo mật và kiến thức mới dùng Opus; chưa đo.
- **31/12/2026 · PO non-tech:** PO tự nhận lỗi vì quên gọi kit lúc đầu. Đề xuất: khi mở phiên không có thư mục và việc là dựng sản phẩm mới, nhắc một dòng "dùng /kitnew không?".
- **31/12/2026 · Công cụ:** phiên Mac không có `create_environment`, nên `/kitnew` phải nhờ PO tự tạo môi trường cloud (một việc tay thêm).
