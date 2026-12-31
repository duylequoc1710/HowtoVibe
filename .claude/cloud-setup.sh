#!/bin/bash
# Dựng môi trường cloud của dự án. File này của dự án: sửa được, kit không ghi đè.
# Chạy từ thư mục gốc repo, trước khi Claude khởi động. Lỗi ở đây không được làm phiên hỏng.

# 1. Phần riêng của dự án: chỉ cần Node để chạy tools/check.mjs, máy cloud có sẵn. Không có cơ sở dữ liệu hay thư viện.
node --version
node tools/privacy.mjs --install # chốt chặn riêng tư trước khi đẩy

# 2. Công cụ của kit, đúng bản đã thẩm định. Chỉ ghi món dự án dùng.
bash .claude/kit-cloud.sh ponytail ui-ux-pro-max
