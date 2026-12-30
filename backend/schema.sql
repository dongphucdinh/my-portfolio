-- ============================================================
-- GNOD STORE (dongphucdinh.name.vn) — MySQL Database Schema
-- Tương thích: MySQL 8.0+ / MariaDB 10.4+ (XAMPP, Aiven, Railway, VPS)
-- ============================================================

CREATE DATABASE IF NOT EXISTS gnod_store
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gnod_store;

-- 1. Bảng người dùng (Khách hàng & Quản trị viên)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  avatar_url VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Bảng sản phẩm
CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price INT NOT NULL DEFAULT 0,
  old_price INT DEFAULT NULL,
  badge VARCHAR(50) DEFAULT NULL,
  badge_type VARCHAR(20) DEFAULT 'default',
  colors JSON NOT NULL,
  sizes JSON NOT NULL,
  image_url VARCHAR(600) NOT NULL,
  description TEXT,
  stock INT NOT NULL DEFAULT 100,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_products_category (category),
  INDEX idx_products_active (is_active)
) ENGINE=InnoDB;

-- 3. Bảng đơn hàng
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(32) PRIMARY KEY,
  user_id INT DEFAULT NULL,
  user_email VARCHAR(190) NOT NULL,
  recipient VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  address VARCHAR(500) NOT NULL,
  payment_method VARCHAR(50) NOT NULL DEFAULT 'VietQR',
  subtotal INT NOT NULL DEFAULT 0,
  discount INT NOT NULL DEFAULT 0,
  shipping_fee INT NOT NULL DEFAULT 0,
  total INT NOT NULL DEFAULT 0,
  coupon_code VARCHAR(40) DEFAULT NULL,
  status VARCHAR(60) NOT NULL DEFAULT 'Chờ thanh toán',
  paid_amount INT DEFAULT 0,
  paid_at DATETIME DEFAULT NULL,
  sepay_tx_id VARCHAR(120) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_orders_email (user_email),
  INDEX idx_orders_status (status),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 4. Bảng chi tiết sản phẩm trong từng đơn hàng
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(32) NOT NULL,
  product_id VARCHAR(40) DEFAULT NULL,
  product_name VARCHAR(200) NOT NULL,
  color VARCHAR(60) NOT NULL,
  size VARCHAR(30) NOT NULL,
  qty INT NOT NULL DEFAULT 1,
  unit_price INT NOT NULL DEFAULT 0,
  image_url VARCHAR(600) DEFAULT NULL,
  CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Bảng mã giảm giá
CREATE TABLE IF NOT EXISTS coupons (
  code VARCHAR(40) PRIMARY KEY,
  type ENUM('percent', 'fixed') NOT NULL DEFAULT 'percent',
  value INT NOT NULL,
  min_order INT NOT NULL DEFAULT 0,
  max_discount INT NOT NULL DEFAULT 0,
  expires_at DATE DEFAULT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 6. Bảng cấu hình ưu đãi toàn shop (1 dòng duy nhất id = 1)
CREATE TABLE IF NOT EXISTS store_settings (
  id TINYINT PRIMARY KEY DEFAULT 1,
  announcement_text VARCHAR(500) NOT NULL,
  show_announcement TINYINT(1) NOT NULL DEFAULT 1,
  free_ship_min INT NOT NULL DEFAULT 500000,
  shipping_fee INT NOT NULL DEFAULT 30000,
  store_discount_percent INT NOT NULL DEFAULT 0,
  store_promo_label VARCHAR(120) DEFAULT '',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 7. Bảng tin nhắn liên hệ từ khách hàng
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  message TEXT NOT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ====== DỮ LIỆU MẪU BAN ĐẦU ======
INSERT IGNORE INTO store_settings (id, announcement_text, show_announcement, free_ship_min, shipping_fee, store_discount_percent, store_promo_label)
VALUES (1, 'Miễn phí vận chuyển cho đơn từ 500.000đ · Nhập mã GIAM10 giảm 10%', 1, 500000, 30000, 0, '');

INSERT IGNORE INTO coupons (code, type, value, min_order, max_discount, expires_at, active)
VALUES ('GIAM10', 'percent', 10, 0, 0, NULL, 1);

INSERT IGNORE INTO products (id, name, category, price, old_price, badge, badge_type, colors, sizes, image_url, description, stock) VALUES
('at-01', 'Áo Thun Basic Cotton 250GSM', 'ao-thun', 249000, 299000, 'Best Seller', 'default', '["Đen","Trắng","Be"]', '["S","M","L","XL"]', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80', 'Chất liệu 100% cotton 2 chiều dày dặn 250GSM, đứng phom, thấm hút mồ hôi tốt và không xù lông sau nhiều lần giặt.', 120),
('at-02', 'Áo Polo Pique Cổ Dệt Tối Giản', 'ao-thun', 349000, 420000, '-17%', 'sale', '["Trắng","Xanh Navy","Xám"]', '["M","L","XL"]', 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80', 'Vải cá sấu pique thoáng khí, cổ bo dệt chắc chắn, phù hợp mặc đi làm lẫn đi chơi cuối tuần.', 85),
('at-03', 'Áo Thun Oversize Wash Vintage', 'ao-thun', 289000, NULL, 'Mới', 'default', '["Xám Than","Nâu Đất"]', '["M","L","XL"]', 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80', 'Phom rộng thoải mái, xử lý wash nhẹ tạo hiệu ứng màu trầm cá tính, dễ phối với quần jeans hoặc quần short.', 90),
('sm-01', 'Áo Sơ Mi Oxford Tay Dài', 'so-mi', 429000, 490000, '-12%', 'sale', '["Trắng","Xanh Nhạt","Be"]', '["S","M","L","XL"]', 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80', 'Sơ mi vải Oxford mềm nhẹ, ít nhăn, đường may tỉ mỉ. Phù hợp mặc công sở hoặc khoác ngoài áo thun.', 70),
('sm-02', 'Áo Sơ Mi Linen Cổ Cuba', 'so-mi', 389000, NULL, 'Mới', 'default', '["Kem","Trắng","Đen"]', '["S","M","L"]', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80', 'Chất vải linen pha cotton mát nhẹ, cổ Cuba phóng khoáng, lý tưởng cho thời tiết nắng ấm và du lịch.', 60),
('sm-03', 'Áo Sơ Mi Flannel Kẻ Sọc', 'so-mi', 449000, 520000, 'Hot', 'sale', '["Đen Trắng","Xanh Rêu"]', '["M","L","XL"]', 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=700&q=80', 'Vải flannel chải bông mềm mịn, giữ ấm vừa phải, dễ phối layer theo phong cách đường phố hiện đại.', 55),
('q-01', 'Quần Jeans Ống Đứng Straight Fit', 'quan', 549000, 650000, '-15%', 'sale', '["Xanh Classic","Đen Wash"]', '["29","30","31","32","34"]', 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80', 'Denim 12oz bền bỉ, phom ống đứng tôn dáng và che khuyết điểm tốt, phù hợp nhiều vóc dáng.', 80),
('q-02', 'Quần Tây Ống Suông Xếp Ly', 'quan', 479000, NULL, 'Best Seller', 'default', '["Đen","Xám Chì","Be"]', '["29","30","31","32"]', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80', 'Vải tuyết mưa cao cấp rủ đẹp, không nhăn nhàu, xếp ly tinh tế mang lại vẻ thanh lịch cho cả ngày dài.', 75),
('q-03', 'Quần Short Kaki Co Giãn', 'quan', 299000, 350000, '-14%', 'sale', '["Be","Xanh Rêu","Đen"]', '["M","L","XL"]', 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80', 'Kaki cotton pha spandex co giãn nhẹ, dài trên gối gọn gàng, thoải mái khi vận động hàng ngày.', 95),
('ak-01', 'Áo Khoác Bomber Dù Chống Gió', 'ao-khoac', 649000, 780000, '-17%', 'sale', '["Đen","Xanh Rêu"]', '["M","L","XL"]', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80', 'Lớp ngoài vải dù trượt nước nhẹ, lót lưới thoáng khí, khóa kéo kim loại chắc chắn và túi trong tiện lợi.', 45),
('ak-02', 'Áo Khoác Hoodie Nỉ Bông Heavyweight', 'ao-khoac', 529000, NULL, 'Mới', 'default', '["Xám Tiêu","Đen","Kem"]', '["M","L","XL"]', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80', 'Nỉ bông 380GSM giữ ấm tốt, mũ 2 lớp đứng phom và bo tay co giãn không bai dão.', 65),
('ak-03', 'Áo Khoác Denim Trucker Jacket', 'ao-khoac', 699000, 790000, 'Hot', 'sale', '["Xanh Indigo","Đen"]', '["S","M","L","XL"]', 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=700&q=80', 'Thiết kế trucker kinh điển với chất denim dày dặn, cúc kim loại dập nổi, mặc quanh năm không lỗi mốt.', 40);
