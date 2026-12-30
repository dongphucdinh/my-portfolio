# GNOD STORE — Node.js (Express) + MySQL Backend

Backend API + MySQL đầy đủ cho **GNOD STORE** (`dongphucdinh.name.vn`).

## Cấu trúc bảng MySQL (`schema.sql`)
- `users`: Tài khoản khách hàng & Admin (mã hóa mật khẩu bằng `bcryptjs`, xác thực `JWT`).
- `products`: Sản phẩm (giá, giá cũ, màu sắc JSON, kích thước JSON, ảnh, tồn kho) — có sẵn 12 sản phẩm mẫu.
- `orders` & `order_items`: Đơn hàng và chi tiết từng món (có khóa ngoại `FOREIGN KEY`).
- `coupons`: Mã giảm giá (`%` hoặc `VNĐ`, đơn tối thiểu, hạn sử dụng).
- `store_settings`: Banner thông báo, phí ship, ngưỡng freeship, giảm giá toàn shop.
- `contact_messages`: Tin nhắn liên hệ từ khách hàng.

## 1. Chạy thử ngay trên máy với XAMPP
1. Mở **XAMPP Control Panel** → bấm **Start** cho **MySQL** (và Apache nếu muốn mở phpMyAdmin).
2. Mở http://localhost/phpmyadmin → tab **Import** → chọn file `backend/schema.sql` → bấm **Import** (tự tạo database `gnod_store` + 7 bảng + 12 sản phẩm mẫu).
3. Copy `backend/.env.example` thành `backend/.env` (mặc định đã khớp sẵn `root` / không mật khẩu của XAMPP).
4. Chạy server:
   ```bash
   cd D:\MyWeb\backend
   npm start
   ```
5. Mở trình duyệt vào **http://localhost:4000** (kiểm tra kết nối DB tại **http://localhost:4000/api/health**).

## 2. Đưa lên mạng (Deploy miễn phí / VPS)
### Cách A: Deploy miễn phí lên Render + MySQL miễn phí (Aiven / TiDB Cloud / Railway)
1. Tạo MySQL miễn phí trên **Aiven** (`aiven.io`) hoặc **TiDB Cloud** (`tidbcloud.com`) → chạy file `backend/schema.sql`.
2. Vào **Render** (`render.com`) → **New Web Service** → chọn repo `dongphucdinh/my-portfolio`:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** Điền `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL=true`, `JWT_SECRET`, `ADMIN_EMAIL`, `SEPAY_API_KEY`.
3. Xong sẽ có link API dạng `https://gnod-store-api.onrender.com` — có thể trỏ luôn Webhook SePay vào `https://gnod-store-api.onrender.com/api/webhook/sepay`.

### Cách B: Deploy lên VPS Linux (Ubuntu + Docker hoặc PM2)
```bash
git clone https://github.com/dongphucdinh/my-portfolio.git
cd my-portfolio/backend
cp .env.example .env && nano .env
npm install --omit=dev
npx pm2 start server.js --name gnod-store
```
