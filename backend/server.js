require("dotenv").config();

const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");

const app = express();
const PORT = Number(process.env.PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET || "gnod_store_dev_secret_change_me";
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "dinhphucdong2006@gmail.com").toLowerCase();

// ====== UPLOADS DIR ======
const UPLOADS_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || ".jpg").toLowerCase();
    const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext) ? ext : ".jpg";
    cb(null, `prod_${Date.now()}_${Math.random().toString(36).slice(2, 7)}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// ====== MYSQL POOL ======
const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "gnod_store",
  waitForConnections: true,
  connectionLimit: 10,
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined,
});

// ====== MIDDLEWARES ======
const allowedOrigins = (process.env.CORS_ORIGIN || "*")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return cb(null, true);
      }
      return cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use("/uploads", express.static(UPLOADS_DIR));

// Serve static storefront (parent folder) when deployed as a fullstack app
const FRONTEND_DIR = path.join(__dirname, "..");
app.use(express.static(FRONTEND_DIR));

// ====== AUTH HELPERS ======
function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: "30d" }
  );
}

function authOptional(req, _res, next) {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) {
    try {
      req.user = jwt.verify(header.slice(7), JWT_SECRET);
    } catch {
      req.user = null;
    }
  }
  next();
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Vui lòng đăng nhập." });
  }
  try {
    req.user = jwt.verify(header.slice(7), JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ error: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn." });
  }
}

function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.user.role !== "admin" && (req.user.email || "").toLowerCase() !== ADMIN_EMAIL) {
      return res.status(403).json({ error: "Bạn không có quyền quản trị viên." });
    }
    return next();
  });
}

function parseJsonSafe(val, fallback) {
  if (Array.isArray(val) || (val && typeof val === "object")) return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

// ============================================================
// 1. HEALTH CHECK
// ============================================================
app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, database: "connected", service: "GNOD STORE API" });
  } catch (err) {
    res.status(500).json({ ok: false, database: "error", message: err.message });
  }
});

// ============================================================
// 2. AUTH (REGISTER / LOGIN / ME)
// ============================================================
app.post("/api/auth/register", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (name.length < 2) return res.status(400).json({ error: "Họ tên không hợp lệ." });
    if (!/\S+@\S+\.\S+/.test(email)) return res.status(400).json({ error: "Email không hợp lệ." });
    if (password.length < 6) return res.status(400).json({ error: "Mật khẩu tối thiểu 6 ký tự." });

    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: "Email này đã được đăng ký." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const role = email === ADMIN_EMAIL ? "admin" : "customer";
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
      [name, email, passwordHash, role]
    );

    const user = { id: result.insertId, name, email, role };
    const token = signToken(user);
    res.status(201).json({ user, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "Email hoặc mật khẩu không đúng." });
    }

    const row = rows[0];
    const match = await bcrypt.compare(password, row.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Email hoặc mật khẩu không đúng." });
    }

    const user = { id: row.id, name: row.name, email: row.email, role: row.role, avatarUrl: row.avatar_url };
    const token = signToken(user);
    res.json({ user, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// ============================================================
// 3. PRODUCTS & IMAGE UPLOAD
// ============================================================
app.get("/api/products", async (req, res) => {
  try {
    const includeInactive = req.query.all === "1";
    const sql = includeInactive
      ? "SELECT * FROM products ORDER BY created_at DESC"
      : "SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC";
    const [rows] = await pool.query(sql);
    const products = rows.map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category,
      price: r.price,
      oldPrice: r.old_price,
      badge: r.badge,
      badgeType: r.badge_type,
      colors: parseJsonSafe(r.colors, ["Đen"]),
      sizes: parseJsonSafe(r.sizes, ["M", "L"]),
      image: r.image_url,
      description: r.description,
      stock: r.stock,
      isActive: Boolean(r.is_active),
    }));
    res.json({ products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/upload", requireAdmin, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Chưa chọn file ảnh." });
  }
  const url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.status(201).json({ url, filename: req.file.filename });
});

app.post("/api/products", requireAdmin, async (req, res) => {
  try {
    const {
      id,
      name,
      category,
      price,
      oldPrice = null,
      badge = null,
      badgeType = "default",
      colors = ["Đen", "Trắng"],
      sizes = ["S", "M", "L", "XL"],
      image,
      description = "",
      stock = 100,
    } = req.body;

    if (!name || !category || !image) {
      return res.status(400).json({ error: "Thiếu tên sản phẩm, danh mục hoặc ảnh." });
    }

    const prodId = (id || `sp-${Date.now().toString(36)}`).slice(0, 40);
    await pool.query(
      `INSERT INTO products (id, name, category, price, old_price, badge, badge_type, colors, sizes, image_url, description, stock)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        prodId,
        name.trim(),
        category,
        Number(price) || 0,
        oldPrice ? Number(oldPrice) : null,
        badge || null,
        badgeType || "default",
        JSON.stringify(Array.isArray(colors) ? colors : String(colors).split(",").map((s) => s.trim()).filter(Boolean)),
        JSON.stringify(Array.isArray(sizes) ? sizes : String(sizes).split(",").map((s) => s.trim()).filter(Boolean)),
        image.trim(),
        description,
        Number(stock) || 0,
      ]
    );
    res.status(201).json({ id: prodId, message: "Đã thêm sản phẩm mới." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/products/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, oldPrice, badge, badgeType, colors, sizes, image, description, stock, isActive } =
      req.body;
    await pool.query(
      `UPDATE products
       SET name = ?, category = ?, price = ?, old_price = ?, badge = ?, badge_type = ?,
           colors = ?, sizes = ?, image_url = ?, description = ?, stock = ?, is_active = ?
       WHERE id = ?`,
      [
        name,
        category,
        Number(price) || 0,
        oldPrice ? Number(oldPrice) : null,
        badge || null,
        badgeType || "default",
        JSON.stringify(colors || ["Đen"]),
        JSON.stringify(sizes || ["M", "L"]),
        image,
        description || "",
        Number(stock) || 0,
        isActive === false ? 0 : 1,
        id,
      ]
    );
    res.json({ id, message: "Đã cập nhật sản phẩm." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/products/:id", requireAdmin, async (req, res) => {
  try {
    await pool.query("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// 4. ORDERS (CREATE / LIST / UPDATE STATUS / DELETE)
// ============================================================
app.post("/api/orders", authOptional, async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const {
      id,
      userEmail,
      recipient,
      phone,
      address,
      payment = "VietQR",
      items = [],
      subtotal = 0,
      discount = 0,
      shippingFee = 0,
      total = 0,
      couponCode = null,
    } = req.body;

    if (!recipient || !phone || !address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Thông tin đơn hàng chưa đầy đủ." });
    }

    const orderId = id || "DH" + String(Date.now()).slice(-6);
    const status = payment === "VietQR" ? "Chờ thanh toán" : "Đã xác nhận";
    const email = (req.user?.email || userEmail || "").toLowerCase();

    await conn.beginTransaction();
    await conn.query(
      `INSERT INTO orders
        (id, user_id, user_email, recipient, phone, address, payment_method, subtotal, discount, shipping_fee, total, coupon_code, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderId,
        req.user?.id || null,
        email,
        recipient.trim(),
        phone.trim(),
        address.trim(),
        payment,
        Number(subtotal) || 0,
        Number(discount) || 0,
        Number(shippingFee) || 0,
        Number(total) || 0,
        couponCode || null,
        status,
      ]
    );

    for (const item of items) {
      await conn.query(
        `INSERT INTO order_items (order_id, product_id, product_name, color, size, qty, unit_price, image_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          item.id || null,
          item.name || "",
          item.color || "",
          item.size || "",
          Number(item.qty) || 1,
          Number(item.price) || 0,
          item.image || null,
        ]
      );
    }

    await conn.commit();
    res.status(201).json({ id: orderId, status });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

async function hydrateOrders(orderRows) {
  if (!orderRows.length) return [];
  const ids = orderRows.map((o) => o.id);
  const [itemRows] = await pool.query("SELECT * FROM order_items WHERE order_id IN (?)", [ids]);
  const byOrder = new Map();
  itemRows.forEach((it) => {
    if (!byOrder.has(it.order_id)) byOrder.set(it.order_id, []);
    byOrder.get(it.order_id).push({
      id: it.product_id,
      name: it.product_name,
      color: it.color,
      size: it.size,
      qty: it.qty,
      price: it.unit_price,
      image: it.image_url,
    });
  });

  return orderRows.map((o) => ({
    id: o.id,
    userEmail: o.user_email,
    recipient: o.recipient,
    phone: o.phone,
    address: o.address,
    payment: o.payment_method,
    total: o.total,
    status: o.status,
    paidAmount: o.paid_amount,
    createdAt: new Date(o.created_at).toLocaleString("vi-VN"),
    createdAtMs: new Date(o.created_at).getTime(),
    items: byOrder.get(o.id) || [],
  }));
}

app.get("/api/orders/my", requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM orders WHERE user_email = ? ORDER BY created_at DESC",
      [req.user.email]
    );
    const orders = await hydrateOrders(rows);
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/orders", requireAdmin, async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM orders ORDER BY created_at DESC");
    const orders = await hydrateOrders(rows);
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/api/orders/:id/status", requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    await pool.query("UPDATE orders SET status = ? WHERE id = ?", [status, req.params.id]);
    res.json({ ok: true, id: req.params.id, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/orders/:id", requireAdmin, async (req, res) => {
  try {
    await pool.query("DELETE FROM orders WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// 5. SEPAY WEBHOOK (TỰ ĐỘNG XÁC NHẬN CHUYỂN KHOẢN VÀO MYSQL)
// ============================================================
app.post("/api/webhook/sepay", async (req, res) => {
  try {
    if (process.env.SEPAY_API_KEY) {
      const authHeader = (req.headers.authorization || "").trim();
      if (authHeader !== `Apikey ${process.env.SEPAY_API_KEY}`) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }
    }

    const payload = req.body || {};
    if (payload.transferType && payload.transferType !== "in") {
      return res.json({ success: true, ignored: "not incoming" });
    }

    const amount = Number(payload.transferAmount || 0);
    const content = `${payload.content || ""} ${payload.description || ""}`.toUpperCase();
    const match = content.match(/DH\d{6}/);
    if (!match) return res.json({ success: true, ignored: "no order code" });

    const orderId = match[0];
    const [rows] = await pool.query("SELECT total FROM orders WHERE id = ?", [orderId]);
    if (!rows.length) return res.json({ success: true, ignored: "order not found" });

    const orderTotal = Number(rows[0].total || 0);
    const newStatus = amount >= orderTotal ? "Đã thanh toán" : "Chờ xác nhận thanh toán";
    await pool.query(
      "UPDATE orders SET status = ?, paid_amount = ?, paid_at = NOW(), sepay_tx_id = ? WHERE id = ?",
      [newStatus, Math.round(amount), String(payload.id || payload.referenceCode || ""), orderId]
    );
    res.json({ success: true, orderId, amount, status: newStatus });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// 6. SETTINGS, COUPONS & CONTACT MESSAGES
// ============================================================
app.get("/api/settings", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM store_settings WHERE id = 1");
    const r = rows[0] || {};
    res.json({
      announcementText: r.announcement_text || "",
      showAnnouncement: r.show_announcement !== 0,
      freeShipMin: r.free_ship_min ?? 500000,
      shippingFee: r.shipping_fee ?? 30000,
      storeDiscountPercent: r.store_discount_percent ?? 0,
      storePromoLabel: r.store_promo_label || "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/settings", requireAdmin, async (req, res) => {
  try {
    const { announcementText, showAnnouncement, freeShipMin, shippingFee, storeDiscountPercent, storePromoLabel } =
      req.body;
    await pool.query(
      `INSERT INTO store_settings (id, announcement_text, show_announcement, free_ship_min, shipping_fee, store_discount_percent, store_promo_label)
       VALUES (1, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         announcement_text = VALUES(announcement_text),
         show_announcement = VALUES(show_announcement),
         free_ship_min = VALUES(free_ship_min),
         shipping_fee = VALUES(shipping_fee),
         store_discount_percent = VALUES(store_discount_percent),
         store_promo_label = VALUES(store_promo_label)`,
      [
        announcementText || "",
        showAnnouncement === false ? 0 : 1,
        Number(freeShipMin) || 0,
        Number(shippingFee) || 0,
        Number(storeDiscountPercent) || 0,
        storePromoLabel || "",
      ]
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/coupons", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM coupons ORDER BY created_at DESC");
    res.json({
      coupons: rows.map((c) => ({
        code: c.code,
        type: c.type,
        value: c.value,
        minOrder: c.min_order,
        maxDiscount: c.max_discount,
        expiresAt: c.expires_at ? new Date(c.expires_at).toISOString().slice(0, 10) : "",
        active: Boolean(c.active),
      })),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/coupons", requireAdmin, async (req, res) => {
  try {
    const code = String(req.body.code || "").trim().toUpperCase();
    const { type = "percent", value, minOrder = 0, maxDiscount = 0, expiresAt = null } = req.body;
    if (!code || !value) return res.status(400).json({ error: "Thiếu mã hoặc giá trị giảm." });

    await pool.query(
      `INSERT INTO coupons (code, type, value, min_order, max_discount, expires_at, active)
       VALUES (?, ?, ?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE
         type = VALUES(type), value = VALUES(value), min_order = VALUES(min_order),
         max_discount = VALUES(max_discount), expires_at = VALUES(expires_at), active = 1`,
      [code, type, Number(value), Number(minOrder) || 0, Number(maxDiscount) || 0, expiresAt || null]
    );
    res.status(201).json({ ok: true, code });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/api/coupons/:code", requireAdmin, async (req, res) => {
  try {
    await pool.query("UPDATE coupons SET active = ? WHERE code = ?", [req.body.active ? 1 : 0, req.params.code]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/coupons/:code", requireAdmin, async (req, res) => {
  try {
    await pool.query("DELETE FROM coupons WHERE code = ?", [req.params.code]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/messages", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ error: "Thiếu thông tin liên hệ." });
    await pool.query("INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)", [
      name.trim(),
      email.trim(),
      message.trim(),
    ]);
    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/messages", requireAdmin, async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 100");
    res.json({ messages: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ====== START ======
app.listen(PORT, () => {
  console.log(`GNOD STORE API + MySQL running at http://localhost:${PORT}`);
});
