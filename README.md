# Website giới thiệu đơn vị – Xuân Đắc

Website tĩnh dành cho GitHub Pages, gồm:
- Trang giới thiệu đơn vị
- Tin tức và tìm kiếm nội dung trên các tin mẫu
- Thư viện ảnh có chế độ xem lớn
- Khu vực video mẫu
- Lịch công tác mẫu
- Giao diện quản trị dạng thông báo hướng dẫn (chưa có xác thực thực sự)

## Triển khai GitHub Pages

1. Đăng nhập GitHub bằng tài khoản `xuandac`.
2. Tạo repository mới có tên **`xuandac.github.io`**.
3. Chọn **Public**, sau đó tạo repository.
4. Tải các tệp `index.html`, `styles.css`, `script.js`, `README.md` lên thư mục gốc của repository:
   - Chọn **Add file → Upload files**
   - Kéo thả các tệp vào
   - Chọn **Commit changes**
5. Mở **Settings → Pages**.
6. Trong **Build and deployment**, chọn **Deploy from a branch**.
7. Chọn branch **main**, folder **/(root)**, nhấn **Save**.
8. Chờ GitHub triển khai, sau đó mở: https://xuandac.github.io

## Chỉnh sửa nội dung

- Nội dung giới thiệu, tin mẫu, lịch công tác và ảnh nằm trong `index.html`.
- Màu sắc, bố cục nằm trong `styles.css`.
- Tìm kiếm, menu, xem ảnh và hộp quản trị nằm trong `script.js`.
- Có thể thay ảnh mẫu bằng ảnh của đơn vị đã được phép công bố.
- Có thể thay video mẫu bằng video YouTube đã được duyệt: thêm iframe embed vào khu vực `.video-placeholder`.

## Lưu ý bảo mật và công bố thông tin

GitHub Pages chỉ phục vụ website tĩnh. Hộp “Quản trị” hiện chỉ là giao diện hướng dẫn, không xác thực người dùng và không lưu dữ liệu. Không đặt mật khẩu, khóa API bí mật hoặc thông tin nội bộ trong các tệp HTML/JS công khai.

Nếu cần đăng nhập quản trị thật, cần tích hợp dịch vụ xác thực và cơ sở dữ liệu (ví dụ Supabase/Firebase) hoặc xây dựng backend riêng. Trước khi công bố, hãy rà soát và xin phép đối với hình ảnh, video, lịch công tác, thông tin cá nhân và mọi nội dung liên quan đến đơn vị; không đăng tải thông tin thuộc phạm vi bí mật nhà nước, bí mật quân sự hoặc nội dung chưa được phép công bố.
