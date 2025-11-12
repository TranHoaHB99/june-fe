# Contact Management App

Ứng dụng quản lý liên hệ được xây dựng với React.js và Ant Design.

## Tính năng

1. **Đăng ký (Sign Up)**
   - Tên: bắt buộc, chỉ chứa chữ cái
   - Họ: bắt buộc, chỉ chứa chữ cái
   - Email: bắt buộc, định dạng hợp lệ, không được trùng
   - Mật khẩu: 6-10 ký tự, phải có số, chữ hoa, chữ thường, ký tự đặc biệt
   - Hiển thị thông báo lỗi rõ ràng khi dữ liệu không hợp lệ

2. **Đăng nhập (Login)**
   - Đăng nhập thành công với email và mật khẩu đúng
   - Hiển thị thông báo lỗi rõ ràng khi dữ liệu không hợp lệ

3. **Danh sách liên hệ (List Contact)**
   - Xem danh sách tất cả liên hệ
   - Click vào liên hệ để chuyển đến màn hình chỉnh sửa
   - Xóa liên hệ từ danh sách

4. **Thêm/Sửa liên hệ (Add/Edit Contact)**
   - Tên, Họ: bắt buộc, tối đa 20 ký tự
   - Số điện thoại: bắt buộc, chỉ số, 8-15 ký tự
   - Mã bưu điện: tùy chọn, chỉ số, 5-10 ký tự
   - Địa chỉ đường, Quốc gia, Thành phố: tùy chọn, 4-40 ký tự
   - Tỉnh/Thành phố: tùy chọn, 4-40 ký tự
   - Ngày sinh: tùy chọn, định dạng yyyy-MM-dd
   - Email: tùy chọn, định dạng hợp lệ

## Cài đặt

```bash
npm install
```

## Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

## Build

```bash
npm run build
```

## Công nghệ sử dụng

- React 19
- Ant Design 5
- React Router DOM 6
- Vite
- Day.js