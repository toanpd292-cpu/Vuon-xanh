# Menu Quán Ăn Vườn Xanh

Website HTML/CSS tĩnh, không cần framework, không có backend, không cần cài thư viện.

## Mở và chỉnh sửa bằng Antigravity

1. Giải nén ZIP.
2. Mở thư mục Menu_Vuon_Xanh_Vercel trong Antigravity.
3. Mở public/index.html để chỉnh giao diện. 18 ảnh menu gốc được lưu trong public/images, tên có số thứ tự.
4. Để xem thử, chạy terminal tại thư mục dự án: `python3 -m http.server 8080 --directory public` rồi mở http://localhost:8080. Hoặc mở public/index.html trực tiếp.

## Đưa lên Vercel

- Đẩy toàn bộ thư mục dự án lên một repository Git do bạn quản lý.
- Trong Vercel, nhập repository để tạo project.
- Framework Preset: Other (không dùng framework).
- Root Directory: thư mục dự án, nơi có vercel.json.
- Output Directory: public (đã cấu hình trong vercel.json).
- Không cần lệnh cài đặt hoặc build.
- Deploy và kiểm tra URL production trên điện thoại không đăng nhập.

Nếu đã cài Node.js và có tài khoản Vercel, có thể triển khai bằng CLI từ thư mục dự án: `npx vercel --prod`. Thực hiện các bước đăng nhập và xác nhận project theo CLI.

Vì đây là thực đơn của một cơ sở kinh doanh, hãy chọn gói hosting phù hợp với mục đích thương mại. Vercel Hobby chỉ dành cho mục đích cá nhân hoặc phi thương mại theo điều khoản của Vercel: https://vercel.com/legal/terms

## Mã QR

Mã QR của website cũ dẫn đến website ChatGPT Sites. Sau khi deploy thành công Vercel, hãy tạo một mã QR tĩnh mới từ URL production chính thức (hoặc tên miền riêng). Quét thử trước khi in. Không in QR trỏ vào bản preview.

## Kiểm tra

Bản xuất giữ nguyên toàn bộ HTML/CSS của trang đã tạo và 18 ảnh WebP nguyên gốc, không nén lại, không thay đổi tên món hoặc giá. File cấu hình dành cho Vercel được bổ sung; không chứa mật khẩu, khóa API hay thông tin đăng nhập.

## Chạy web hoàn chỉnh trên máy

Từ thư mục dự án:

```bash
npm install
npm run dev
```

Sau đó mở địa chỉ được Vite hiển thị (thường là `http://localhost:5173`). Để tạo bản production:

```bash
npm run build
npm run preview
```

Khi truy cập qua localhost hoặc HTTPS, trang có thể dùng tính năng chia sẻ, cài đặt PWA (nếu trình duyệt hỗ trợ) và lưu tài nguyên để xem lại khi mạng không ổn định.

## Cấu hình Vercel

- Framework Preset: `Vite`
- Root Directory: `Menu_Vuon_Xanh_Vercel`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
