(() => {
  "use strict";

  const APP_CONFIG = window.DINHSTORE_CONFIG || {};
  const ADMIN_EMAILS = (APP_CONFIG.adminEmails || []).map((e) => e.toLowerCase());
  const STATUS_OPTIONS = [
    "Chờ thanh toán",
    "Chờ xác nhận thanh toán",
    "Đã xác nhận",
    "Đã thanh toán",
    "Đang giao",
    "Hoàn thành",
    "Đã hủy",
  ];
  const TAB_TITLES = {
    overview: "Tổng quan",
    orders: "Quản lý đơn hàng",
    products: "Quản lý sản phẩm (Database)",
    promos: "Ưu đãi & Mã giảm giá",
    customers: "Khách hàng",
    messages: "Tin nhắn liên hệ",
  };

  const DEFAULT_SEED_PRODUCTS = [
    { id: "at-01", name: "Áo Thun Basic Cotton 250GSM", category: "ao-thun", price: 249000, oldPrice: 299000, badge: "Best Seller", badgeType: "default", colors: ["Đen", "Trắng", "Be"], sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80", description: "Chất liệu 100% cotton 2 chiều dày dặn 250GSM, đứng phom, thấm hút mồ hôi tốt." },
    { id: "at-02", name: "Áo Polo Pique Cổ Dệt Tối Giản", category: "ao-thun", price: 349000, oldPrice: 420000, badge: "-17%", badgeType: "sale", colors: ["Trắng", "Xanh Navy", "Xám"], sizes: ["M", "L", "XL"], image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80", description: "Vải cá sấu pique thoáng khí, cổ bo dệt chắc chắn." },
    { id: "at-03", name: "Áo Thun Oversize Wash Vintage", category: "ao-thun", price: 289000, oldPrice: null, badge: "Mới", badgeType: "default", colors: ["Xám Than", "Nâu Đất"], sizes: ["M", "L", "XL"], image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80", description: "Phom rộng thoải mái, xử lý wash nhẹ tạo hiệu ứng màu trầm cá tính." },
    { id: "sm-01", name: "Áo Sơ Mi Oxford Tay Dài", category: "so-mi", price: 429000, oldPrice: 490000, badge: "-12%", badgeType: "sale", colors: ["Trắng", "Xanh Nhạt", "Be"], sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80", description: "Sơ mi vải Oxford mềm nhẹ, ít nhăn, đường may tỉ mỉ." },
    { id: "sm-02", name: "Áo Sơ Mi Linen Cổ Cuba", category: "so-mi", price: 389000, oldPrice: null, badge: "Mới", badgeType: "default", colors: ["Kem", "Trắng", "Đen"], sizes: ["S", "M", "L"], image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80", description: "Chất vải linen pha cotton mát nhẹ, cổ Cuba phóng khoáng." },
    { id: "sm-03", name: "Áo Sơ Mi Flannel Kẻ Sọc", category: "so-mi", price: 449000, oldPrice: 520000, badge: "Hot", badgeType: "sale", colors: ["Đen Trắng", "Xanh Rêu"], sizes: ["M", "L", "XL"], image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=700&q=80", description: "Vải flannel chải bông mềm mịn, dễ phối layer hiện đại." },
    { id: "q-01", name: "Quần Jeans Ống Đứng Straight Fit", category: "quan", price: 549000, oldPrice: 650000, badge: "-15%", badgeType: "sale", colors: ["Xanh Classic", "Đen Wash"], sizes: ["29", "30", "31", "32", "34"], image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80", description: "Denim 12oz bền bỉ, phom ống đứng tôn dáng." },
    { id: "q-02", name: "Quần Tây Ống Suông Xếp Ly", category: "quan", price: 479000, oldPrice: null, badge: "Best Seller", badgeType: "default", colors: ["Đen", "Xám Chì", "Be"], sizes: ["29", "30", "31", "32"], image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80", description: "Vải tuyết mưa cao cấp rủ đẹp, không nhăn nhàu." },
    { id: "q-03", name: "Quần Short Kaki Co Giãn", category: "quan", price: 299000, oldPrice: 350000, badge: "-14%", badgeType: "sale", colors: ["Be", "Xanh Rêu", "Đen"], sizes: ["M", "L", "XL"], image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80", description: "Kaki cotton pha spandex co giãn nhẹ, thoải mái vận động." },
    { id: "ak-01", name: "Áo Khoác Bomber Dù Chống Gió", category: "ao-khoac", price: 649000, oldPrice: 780000, badge: "-17%", badgeType: "sale", colors: ["Đen", "Xanh Rêu"], sizes: ["M", "L", "XL"], image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80", description: "Vải dù trượt nước nhẹ, lót lưới thoáng khí, khóa kéo kim loại." },
    { id: "ak-02", name: "Áo Khoác Hoodie Nỉ Bông Heavyweight", category: "ao-khoac", price: 529000, oldPrice: null, badge: "Mới", badgeType: "default", colors: ["Xám Tiêu", "Đen", "Kem"], sizes: ["M", "L", "XL"], image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80", description: "Nỉ bông 380GSM giữ ấm tốt, mũ 2 lớp đứng phom." },
    { id: "ak-03", name: "Áo Khoác Denim Trucker Jacket", category: "ao-khoac", price: 699000, oldPrice: 790000, badge: "Hot", badgeType: "sale", colors: ["Xanh Indigo", "Đen"], sizes: ["S", "M", "L", "XL"], image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=700&q=80", description: "Thiết kế trucker kinh điển, chất denim dày dặn." },
  ];

  let auth = null;
  let db = null;
  let unsubscribeOrders = null;
  let unsubscribeCoupons = null;
  let unsubscribeProducts = null;
  let unsubscribeMessages = null;
  let unsubscribeUsers = null;

  const state = {
    activeTab: "overview",
    orders: [],
    products: [],
    coupons: [],
    messages: [],
    users: [],
    filterStatus: "all",
    search: "",
    customerSearch: "",
  };

  const $ = (id) => document.getElementById(id);

  function formatVND(amount) {
    return Number(amount || 0).toLocaleString("vi-VN") + "đ";
  }

  function formatShortVND(amount) {
    const n = Number(amount || 0);
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "tr";
    if (n >= 1000) return Math.round(n / 1000) + "k";
    return String(n);
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const container = $("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function getStatusClass(status) {
    if (status === "Chờ thanh toán" || status === "Chờ xác nhận thanh toán") return "warn";
    if (status === "Đã thanh toán" || status === "Hoàn thành" || status === "Đã xác nhận") return "ok";
    if (status === "Đang giao") return "blue";
    if (status === "Đã hủy") return "cancel";
    return "";
  }

  // ====== TAB NAVIGATION & MOBILE SIDEBAR ======
  function switchTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === tab);
    });
    $("tabOverview").classList.toggle("hidden", tab !== "overview");
    $("tabOrders").classList.toggle("hidden", tab !== "orders");
    $("tabProducts")?.classList.toggle("hidden", tab !== "products");
    $("tabPromos").classList.toggle("hidden", tab !== "promos");
    $("tabCustomers").classList.toggle("hidden", tab !== "customers");
    $("tabMessages")?.classList.toggle("hidden", tab !== "messages");
    if ($("topbarTitle")) $("topbarTitle").textContent = TAB_TITLES[tab] || "Quản trị";
    closeMobileSidebar();
  }

  function openMobileSidebar() {
    $("adminSidebar")?.classList.add("open");
    $("sidebarBackdrop")?.classList.remove("hidden");
  }

  function closeMobileSidebar() {
    $("adminSidebar")?.classList.remove("open");
    $("sidebarBackdrop")?.classList.add("hidden");
  }

  // ====== KPI, CHARTS & OVERVIEW ======
  function renderOverview() {
    const orders = state.orders;
    const total = orders.length;
    const pendingVerify = orders.filter(
      (o) => o.status === "Chờ xác nhận thanh toán" || o.status === "Chờ thanh toán"
    ).length;
    const paid = orders.filter(
      (o) => o.status === "Đã thanh toán" || o.status === "Hoàn thành"
    ).length;
    const shipping = orders.filter((o) => o.status === "Đang giao").length;
    const cancelled = orders.filter((o) => o.status === "Đã hủy").length;
    const validOrders = orders.filter((o) => o.status !== "Đã hủy");
    const revenue = validOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const avgOrder = validOrders.length > 0 ? Math.round(revenue / validOrders.length) : 0;
    const paidRate = total > 0 ? Math.round((paid / total) * 100) : 0;

    $("statTotalOrders").textContent = total;
    $("statPendingVerify").textContent = pendingVerify;
    $("statPaidOrders").textContent = paid;
    $("statRevenue").textContent = formatVND(revenue);
    $("statAvgOrder").textContent = `TB: ${formatVND(avgOrder)} / đơn`;
    $("statPaidRate").textContent = `Tỷ lệ hoàn tất: ${paidRate}%`;
    $("navPendingBadge").textContent = pendingVerify;
    $("breakdownTotalLabel").textContent = `${total} đơn`;

    // 7-day Revenue Bar Chart
    const chartEl = $("revenueChart");
    if (chartEl) {
      const days = [];
      const now = new Date();
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const label = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
        days.push({ key, label, amount: 0 });
      }
      validOrders.forEach((o) => {
        if (!o.createdAtMs) return;
        const key = new Date(o.createdAtMs).toISOString().slice(0, 10);
        const bucket = days.find((d) => d.key === key);
        if (bucket) bucket.amount += Number(o.total || 0);
      });
      const maxVal = Math.max(1, ...days.map((d) => d.amount));
      chartEl.innerHTML = days
        .map((d) => {
          const pct = Math.max(4, Math.round((d.amount / maxVal) * 100));
          return `
            <div class="chart-col" title="${d.label}: ${formatVND(d.amount)}">
              <span class="chart-val">${d.amount > 0 ? formatShortVND(d.amount) : "0"}</span>
              <div class="chart-bar-wrap">
                <div class="chart-bar" style="height:${d.amount > 0 ? pct : 3}%;"></div>
              </div>
              <span class="chart-day">${d.label}</span>
            </div>
          `;
        })
        .join("");
    }

    // Status Breakdown
    const bdEl = $("statusBreakdown");
    if (bdEl) {
      const rows = [
        { label: "Đã thanh toán / Hoàn thành", count: paid, cls: "ok" },
        { label: "Chờ thanh toán / Xác nhận CK", count: pendingVerify, cls: "warn" },
        { label: "Đang giao hàng", count: shipping, cls: "blue" },
        { label: "Đã hủy", count: cancelled, cls: "cancel" },
      ];
      bdEl.innerHTML = rows
        .map((r) => {
          const pct = total > 0 ? Math.round((r.count / total) * 100) : 0;
          return `
            <div class="breakdown-row">
              <div class="breakdown-meta">
                <span>${r.label}</span>
                <strong>${r.count} (${pct}%)</strong>
              </div>
              <div class="breakdown-track">
                <div class="breakdown-fill ${r.cls}" style="width:${pct}%;"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Recent Orders Mini Table
    const recentBody = $("recentOrdersBody");
    if (recentBody) {
      const recent = orders.slice(0, 6);
      if (recent.length === 0) {
        recentBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:28px;">Chưa có đơn hàng nào.</td></tr>`;
      } else {
        recentBody.innerHTML = recent
          .map(
            (o) => `
          <tr>
            <td><strong>#${escapeHTML(o.id)}</strong></td>
            <td>
              <strong>${escapeHTML(o.recipient || "Khách")}</strong>
              <div style="font-size:12px;color:var(--text-subtle);">${escapeHTML(o.phone || "")}</div>
            </td>
            <td>${escapeHTML(o.payment || "COD")}</td>
            <td><strong style="font-variant-numeric:tabular-nums;">${formatVND(o.total)}</strong></td>
            <td><span class="status-pill ${getStatusClass(o.status)}">${escapeHTML(o.status)}</span></td>
            <td style="color:var(--text-subtle);font-size:12.5px;">${escapeHTML(o.createdAt || "")}</td>
          </tr>
        `
          )
          .join("");
      }
    }
  }

  // ====== ORDERS LIST ======
  function renderOrders() {
    renderOverview();
    renderCustomers();

    const listEl = $("adminOrdersList");
    const q = state.search.trim().toLowerCase();

    const filtered = state.orders.filter((o) => {
      const matchStatus = state.filterStatus === "all" || o.status === state.filterStatus;
      const matchSearch =
        !q ||
        (o.id || "").toLowerCase().includes(q) ||
        (o.recipient || "").toLowerCase().includes(q) ||
        (o.phone || "").toLowerCase().includes(q) ||
        (o.userEmail || "").toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state"><p>Chưa có đơn hàng nào khớp bộ lọc.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((o) => {
        const needsConfirmPaid =
          o.payment === "VietQR" &&
          (o.status === "Chờ thanh toán" || o.status === "Chờ xác nhận thanh toán");
        const ckCode = `DINHSTORE ${o.id}`;

        return `
        <article class="admin-order-card" data-order-id="${escapeHTML(o.id)}">
          <div class="admin-order-head">
            <div class="admin-order-id">
              <strong>#${escapeHTML(o.id)}</strong>
              <span class="status-pill ${getStatusClass(o.status)}">${escapeHTML(o.status)}</span>
              ${
                o.payment === "VietQR"
                  ? `<button type="button" class="transfer-tag" data-copy-ck="${escapeHTML(ckCode)}" title="Bấm để sao chép nội dung CK">CK: ${escapeHTML(ckCode)}</button>`
                  : `<span class="transfer-tag">COD</span>`
              }
            </div>
            <span style="font-size:13px;color:var(--text-subtle);">${escapeHTML(o.createdAt || "")}</span>
          </div>

          <div class="admin-order-body">
            <div class="admin-col">
              <h4>Khách hàng</h4>
              <p><strong>${escapeHTML(o.recipient || "")}</strong></p>
              <p>SĐT: <strong>${escapeHTML(o.phone || "")}</strong></p>
              <p>Email: ${escapeHTML(o.userEmail || "")}</p>
              <p>Địa chỉ: ${escapeHTML(o.address || "")}</p>
            </div>

            <div class="admin-col">
              <h4>Sản phẩm (${(o.items || []).reduce((s, i) => s + (i.qty || 0), 0)})</h4>
              ${(o.items || [])
                .map(
                  (i) => `
                <div class="admin-item-line">
                  <strong>${escapeHTML(i.name)}</strong><br />
                  <span style="color:var(--text-muted);font-size:12.5px;">
                    Màu: ${escapeHTML(i.color)} · Size: ${escapeHTML(i.size)} · SL: ${i.qty} · ${formatVND(
                      i.price * i.qty
                    )}
                  </span>
                </div>
              `
                )
                .join("")}
              <p style="margin-top:8px;font-size:15px;">
                Tổng tiền: <strong style="color:var(--accent);">${formatVND(o.total)}</strong>
              </p>
            </div>

            <div class="admin-col">
              <h4>Xử lý đơn hàng</h4>
              <div class="admin-status-controls">
                <select data-status-select="${escapeHTML(o.id)}">
                  ${STATUS_OPTIONS.map(
                    (st) =>
                      `<option value="${escapeHTML(st)}" ${st === o.status ? "selected" : ""}>${escapeHTML(
                        st
                      )}</option>`
                  ).join("")}
                </select>
                ${
                  needsConfirmPaid
                    ? `<button type="button" class="btn btn-primary btn-sm" data-confirm-paid="${escapeHTML(
                        o.id
                      )}">✓ Xác nhận đã nhận tiền</button>`
                    : ""
                }
                <button type="button" class="btn btn-outline btn-sm" data-delete-order="${escapeHTML(
                  o.id
                )}" style="color:var(--danger);">Xóa đơn</button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  // ====== CUSTOMERS ANALYTICS (USERS + ORDERS MERGED) ======
  function renderCustomers() {
    const map = new Map();

    // 1. Add all registered Firebase users (Google + Email/Password)
    state.users.forEach((u) => {
      const key = (u.email || u.uid || "").toLowerCase();
      if (!key) return;
      map.set(key, {
        name: u.name || "Thành viên",
        email: u.email || "—",
        phone: "—",
        provider: u.provider === "google" ? "Google" : "Email",
        ordersCount: 0,
        totalSpent: 0,
        lastActiveAt: u.lastLoginAt || "—",
        lastActiveMs: u.lastLoginMs || 0,
      });
    });

    // 2. Merge order history for each customer
    state.orders.forEach((o) => {
      const key = (o.userEmail || o.phone || o.recipient || "unknown").toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          name: o.recipient || "Khách hàng",
          email: o.userEmail || "—",
          phone: o.phone || "—",
          provider: "Khách",
          ordersCount: 0,
          totalSpent: 0,
          lastActiveAt: o.createdAt || "—",
          lastActiveMs: o.createdAtMs || 0,
        });
      }
      const c = map.get(key);
      c.ordersCount += 1;
      if (o.status !== "Đã hủy") c.totalSpent += Number(o.total || 0);
      if (o.phone && c.phone === "—") c.phone = o.phone;
      if ((o.createdAtMs || 0) > c.lastActiveMs) {
        c.lastActiveMs = o.createdAtMs || 0;
        c.lastActiveAt = o.createdAt || c.lastActiveAt;
        if (o.recipient) c.name = o.recipient;
        if (o.phone) c.phone = o.phone;
      }
    });

    const customers = Array.from(map.values()).sort(
      (a, b) => b.totalSpent - a.totalSpent || b.lastActiveMs - a.lastActiveMs
    );
    $("navCustomersBadge").textContent = customers.length;

    const q = state.customerSearch.trim().toLowerCase();
    const filtered = customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
    );

    const tbody = $("customersTableBody");
    if (!tbody) return;
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:28px;">Chưa có tài khoản khách hàng nào.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(
        (c) => `
      <tr>
        <td>
          <strong>${escapeHTML(c.name)}</strong>
          <span class="status-pill ${c.provider === "Google" ? "blue" : ""}" style="margin-left:6px;font-size:10.5px;padding:2px 8px;">${escapeHTML(
            c.provider
          )}</span>
        </td>
        <td>${escapeHTML(c.email)}</td>
        <td>${escapeHTML(c.phone)}</td>
        <td><span class="status-pill">${c.ordersCount} đơn</span></td>
        <td><strong style="color:var(--accent);font-variant-numeric:tabular-nums;">${formatVND(c.totalSpent)}</strong></td>
        <td style="color:var(--text-subtle);font-size:12.5px;">${escapeHTML(c.lastActiveAt)}</td>
      </tr>
    `
      )
      .join("");
  }

  function startListeningUsers() {
    if (unsubscribeUsers) unsubscribeUsers();
    unsubscribeUsers = db.collection("users").onSnapshot(
      (snap) => {
        state.users = snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
        renderCustomers();
      },
      (err) => {
        console.warn("Users listen error:", err);
      }
    );
  }

  // ====== CSV EXPORT ======
  function exportOrdersCsv() {
    if (!state.orders.length) {
      showToast("Chưa có đơn hàng nào để xuất.");
      return;
    }
    const headers = ["MaDon", "NgayDat", "KhachHang", "Email", "SDT", "DiaChi", "ThanhToan", "TongTien", "TrangThai"];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [
      headers.join(","),
      ...state.orders.map((o) =>
        [o.id, o.createdAt, o.recipient, o.userEmail, o.phone, o.address, o.payment, o.total, o.status]
          .map(esc)
          .join(",")
      ),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gnodstore-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file CSV đơn hàng!");
  }

  // ====== FIRESTORE ACTIONS ======
  async function updateOrderStatus(orderId, newStatus) {
    try {
      await db.collection("orders").doc(orderId).update({ status: newStatus });
      showToast(`Đã cập nhật đơn #${orderId} → "${newStatus}"`);
    } catch (err) {
      showToast("Lỗi cập nhật trạng thái: " + err.message);
    }
  }

  async function deleteOrder(orderId) {
    if (!confirm(`Bạn có chắc muốn xóa đơn #${orderId}?`)) return;
    try {
      await db.collection("orders").doc(orderId).delete();
      showToast(`Đã xóa đơn #${orderId}`);
    } catch (err) {
      showToast("Lỗi xóa đơn: " + err.message);
    }
  }

  function startListeningOrders() {
    if (unsubscribeOrders) unsubscribeOrders();
    const alertEl = $("firestoreAlert");
    alertEl.classList.add("hidden");

    unsubscribeOrders = db.collection("orders").onSnapshot(
      (snapshot) => {
        state.orders = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        renderOrders();
      },
      (err) => {
        console.error("Firestore listen error:", err);
        alertEl.innerHTML = `<strong>Chưa đọc được dữ liệu Firestore:</strong> ${escapeHTML(
          err.message
        )}. Hãy đảm bảo bạn đã dán Firestore Rules mới nhất.`;
        alertEl.classList.remove("hidden");
        $("adminOrdersList").innerHTML = "";
      }
    );
  }

  // ====== PROMO SETTINGS & COUPONS ======
  async function loadStoreSettings() {
    try {
      const doc = await db.collection("settings").doc("store").get();
      const data = doc.exists ? doc.data() : {};
      $("setAnnouncement").value =
        data.announcementText ??
        "Miễn phí vận chuyển cho đơn từ 500.000đ · Nhập mã GIAM10 giảm 10%";
      $("setShowAnnouncement").checked = data.showAnnouncement !== false;
      $("setFreeShipMin").value = data.freeShipMin ?? 500000;
      $("setShippingFee").value = data.shippingFee ?? 30000;
      $("setStoreDiscount").value = data.storeDiscountPercent ?? 0;
      $("setPromoLabel").value = data.storePromoLabel || "";
    } catch (err) {
      console.warn("Load store settings warning:", err);
    }
  }

  function renderCoupons() {
    $("navCouponsBadge").textContent = state.coupons.filter((c) => c.active).length;
    const listEl = $("adminCouponsList");
    if (state.coupons.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:28px 16px;">
          <p>Chưa có mã giảm giá nào trên hệ thống.</p>
          <button type="button" class="btn btn-outline btn-sm" id="seedGiam10Btn">+ Tạo nhanh mã mẫu GIAM10 (-10%)</button>
        </div>
      `;
      $("seedGiam10Btn")?.addEventListener("click", async () => {
        try {
          await db.collection("coupons").doc("GIAM10").set({
            code: "GIAM10",
            type: "percent",
            value: 10,
            minOrder: 0,
            maxDiscount: 0,
            expiresAt: "",
            active: true,
            createdAtMs: Date.now(),
          });
          showToast("Đã tạo mã mẫu GIAM10!");
        } catch (err) {
          showToast("Lỗi tạo mã: " + err.message);
        }
      });
      return;
    }

    listEl.innerHTML = state.coupons
      .map((c) => {
        const discountText =
          c.type === "fixed"
            ? `Giảm ${formatVND(c.value)}`
            : `Giảm ${c.value}%${c.maxDiscount > 0 ? ` (tối đa ${formatVND(c.maxDiscount)})` : ""}`;
        const minText = c.minOrder > 0 ? ` · Đơn từ ${formatVND(c.minOrder)}` : "";
        const expText = c.expiresAt ? ` · HSD: ${escapeHTML(c.expiresAt)}` : "";

        return `
        <div class="coupon-card">
          <div>
            <span class="coupon-code-badge">${escapeHTML(c.code)}</span>
            <span class="status-pill ${c.active ? "ok" : "cancel"}" style="margin-left:8px;">
              ${c.active ? "Đang bật" : "Đã tắt"}
            </span>
            <div class="coupon-meta">${discountText}${minText}${expText}</div>
          </div>
          <div class="coupon-actions">
            <button type="button" class="btn btn-outline btn-sm" data-toggle-coupon="${escapeHTML(
              c.code
            )}" data-next-active="${c.active ? "false" : "true"}">
              ${c.active ? "Tắt" : "Bật"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-delete-coupon="${escapeHTML(
              c.code
            )}" style="color:var(--danger);">
              Xóa
            </button>
          </div>
        </div>
      `;
      })
      .join("");
  }

  function startListeningCoupons() {
    if (unsubscribeCoupons) unsubscribeCoupons();
    unsubscribeCoupons = db.collection("coupons").onSnapshot(
      (snapshot) => {
        state.coupons = snapshot.docs
          .map((doc) => ({ code: doc.id, ...doc.data() }))
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        renderCoupons();
      },
      (err) => {
        console.warn("Coupons listen error:", err);
        $("adminCouponsList").innerHTML = `<div class="admin-alert">Chưa đọc được collection <code>coupons</code>: ${escapeHTML(
          err.message
        )}. Hãy cập nhật Firestore Rules mới nhất.</div>`;
      }
    );
  }

  // ====== PRODUCTS CRUD (FIRESTORE) ======
  function compressImageToDataURL(file, maxWidth = 720, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const ratio = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * ratio);
          canvas.height = Math.round(img.height * ratio);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function renderAdminProducts() {
    if ($("navProductsBadge")) $("navProductsBadge").textContent = state.products.length;
    const listEl = $("adminProductsList");
    if (!listEl) return;

    if (state.products.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:28px 16px;"><p>Chưa có sản phẩm nào trên Firestore. Bấm <strong>+ Nạp 12 SP mẫu</strong> ở góc trên để tạo nhanh hoặc thêm sản phẩm mới bên trái.</p></div>`;
      return;
    }

    listEl.innerHTML = state.products
      .map(
        (p) => `
      <div class="coupon-card" style="align-items:center;">
        <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;">
          <img src="${escapeHTML(p.image)}" alt="" style="width:52px;height:62px;object-fit:cover;border-radius:10px;background:var(--surface-soft);flex-shrink:0;" />
          <div style="min-width:0;">
            <strong style="display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(p.name)}</strong>
            <div class="coupon-meta" style="margin-top:3px;">
              <strong style="color:var(--accent);">${formatVND(p.price)}</strong>
              ${p.oldPrice ? ` · <s>${formatVND(p.oldPrice)}</s>` : ""}
              · ${escapeHTML(p.category)}
            </div>
          </div>
        </div>
        <div class="coupon-actions">
          <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${escapeHTML(p.id)}">Sửa</button>
          <button type="button" class="btn btn-outline btn-sm" data-del-prod="${escapeHTML(p.id)}" style="color:var(--danger);">Xóa</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  function startListeningProducts() {
    if (unsubscribeProducts) unsubscribeProducts();
    unsubscribeProducts = db.collection("products").onSnapshot(
      (snap) => {
        state.products = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        renderAdminProducts();
      },
      (err) => {
        console.warn("Products listen error:", err);
        if ($("adminProductsList")) {
          $("adminProductsList").innerHTML = `<div class="admin-alert">Chưa đọc được collection <code>products</code>: ${escapeHTML(
            err.message
          )}. Hãy cập nhật Firestore Rules cho <code>products</code> và <code>messages</code>.</div>`;
        }
      }
    );
  }

  // ====== CONTACT MESSAGES INBOX ======
  function renderMessages() {
    if ($("navMessagesBadge")) $("navMessagesBadge").textContent = state.messages.length;
    const listEl = $("adminMessagesList");
    if (!listEl) return;

    if (state.messages.length === 0) {
      listEl.innerHTML = `<div class="empty-state"><p>Chưa có tin nhắn liên hệ nào từ khách hàng.</p></div>`;
      return;
    }

    listEl.innerHTML = state.messages
      .map(
        (m) => `
      <article class="admin-order-card">
        <div class="admin-order-head">
          <div class="admin-order-id">
            <strong>${escapeHTML(m.name || "Khách")}</strong>
            <span class="transfer-tag">${escapeHTML(m.email || "")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:12.5px;color:var(--text-subtle);">${escapeHTML(m.createdAt || "")}</span>
            <button type="button" class="btn btn-outline btn-sm" data-del-msg="${escapeHTML(m.id)}" style="color:var(--danger);">Xóa</button>
          </div>
        </div>
        <p style="margin:0;font-size:14px;line-height:1.6;">${escapeHTML(m.message || "")}</p>
      </article>
    `
      )
      .join("");
  }

  function startListeningMessages() {
    if (unsubscribeMessages) unsubscribeMessages();
    unsubscribeMessages = db.collection("messages").onSnapshot(
      (snap) => {
        state.messages = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        renderMessages();
      },
      (err) => {
        console.warn("Messages listen error:", err);
      }
    );
  }

  // ====== THEME TOGGLE (CIRCULAR REVEAL) ======
  function initAdminTheme() {
    const btn = $("adminThemeToggle");
    const root = document.documentElement;
    const saved = localStorage.getItem("dinhstore_theme_v1");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
    const sync = () => {
      if (!btn) return;
      const isDark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
    };
    sync();
    if (!btn) return;
    btn.addEventListener("click", () => {
      const rect = btn.getBoundingClientRect();
      root.style.setProperty("--theme-x", `${Math.round(rect.left + rect.width / 2)}px`);
      root.style.setProperty("--theme-y", `${Math.round(rect.top + rect.height / 2)}px`);
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      const apply = () => {
        root.setAttribute("data-theme", next);
        localStorage.setItem("dinhstore_theme_v1", next);
        sync();
      };
      if (typeof document.startViewTransition === "function") {
        document.startViewTransition(apply);
      } else {
        apply();
      }
    });
  }

  // ====== INIT ======
  function init() {
    initAdminTheme();
    if (!APP_CONFIG.firebase || !window.firebase) {
      $("adminGateError").textContent = "Chưa nạp được cấu hình Firebase trong config.js.";
      $("adminGateError").classList.remove("hidden");
      return;
    }

    if (!window.firebase.apps.length) {
      window.firebase.initializeApp(APP_CONFIG.firebase);
    }
    auth = window.firebase.auth();
    db = window.firebase.firestore();

    auth.onAuthStateChanged((user) => {
      if (!user) {
        if (unsubscribeOrders) unsubscribeOrders();
        if (unsubscribeCoupons) unsubscribeCoupons();
        if (unsubscribeProducts) unsubscribeProducts();
        if (unsubscribeMessages) unsubscribeMessages();
        if (unsubscribeUsers) unsubscribeUsers();
        $("adminGate").classList.remove("hidden");
        $("adminDashboard").classList.add("hidden");
        $("gateLogoutWrap").classList.add("hidden");
        $("adminGateError").classList.add("hidden");
        return;
      }

      const email = (user.email || "").toLowerCase();
      if (!ADMIN_EMAILS.includes(email)) {
        $("adminGate").classList.remove("hidden");
        $("adminDashboard").classList.add("hidden");
        $("gateLogoutWrap").classList.remove("hidden");
        $("adminGateError").textContent = `Tài khoản ${user.email} không có quyền quản trị. Vui lòng đăng xuất và đăng nhập bằng email chủ shop.`;
        $("adminGateError").classList.remove("hidden");
        return;
      }

      // Render admin profile in sidebar
      $("adminProfileName").textContent = user.displayName || "Chủ shop";
      $("adminProfileEmail").textContent = user.email || "";
      $("adminProfileAv").innerHTML = user.photoURL
        ? `<img src="${escapeHTML(user.photoURL)}" alt="" referrerpolicy="no-referrer" />`
        : escapeHTML((user.displayName || "AD").slice(0, 2).toUpperCase());

      $("adminGate").classList.add("hidden");
      $("adminDashboard").classList.remove("hidden");
      startListeningOrders();
      startListeningProducts();
      startListeningMessages();
      startListeningUsers();
      loadStoreSettings();
      startListeningCoupons();
    });

    // Sidebar Tabs
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.adminTab));
    });

    $("jumpOrdersBtn")?.addEventListener("click", () => switchTab("orders"));
    $("mobileMenuBtn")?.addEventListener("click", openMobileSidebar);
    $("sidebarBackdrop")?.addEventListener("click", closeMobileSidebar);

    // Auth Actions
    $("adminGoogleLoginBtn").addEventListener("click", async () => {
      $("adminGateError").classList.add("hidden");
      try {
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        await auth.signInWithPopup(provider);
      } catch (err) {
        $("adminGateError").textContent = "Đăng nhập thất bại: " + (err?.message || "");
        $("adminGateError").classList.remove("hidden");
      }
    });

    const handleLogout = async () => {
      await auth.signOut();
      showToast("Đã đăng xuất.");
    };
    $("adminLogoutBtn").addEventListener("click", handleLogout);
    $("gateLogoutBtn")?.addEventListener("click", handleLogout);

    // Orders Filters, Search, Export
    $("statusFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      state.filterStatus = btn.dataset.status;
      document.querySelectorAll("#statusFilters .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.status === state.filterStatus);
      });
      renderOrders();
    });

    $("adminSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderOrders();
    });

    $("customerSearchInput")?.addEventListener("input", (e) => {
      state.customerSearch = e.target.value;
      renderCustomers();
    });

    $("exportCsvBtn")?.addEventListener("click", exportOrdersCsv);

    $("adminOrdersList").addEventListener("change", (e) => {
      const sel = e.target.closest("[data-status-select]");
      if (sel) updateOrderStatus(sel.dataset.statusSelect, sel.value);
    });

    $("adminOrdersList").addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy-ck]");
      if (copyBtn) {
        navigator.clipboard?.writeText(copyBtn.dataset.copyCk);
        showToast(`Đã sao chép "${copyBtn.dataset.copyCk}"`);
        return;
      }
      const confirmBtn = e.target.closest("[data-confirm-paid]");
      if (confirmBtn) {
        updateOrderStatus(confirmBtn.dataset.confirmPaid, "Đã thanh toán");
        return;
      }
      const delBtn = e.target.closest("[data-delete-order]");
      if (delBtn) {
        deleteOrder(delBtn.dataset.deleteOrder);
      }
    });

    // ====== PRODUCTS FORM & ACTIONS ======
    const resetProdForm = () => {
      $("productForm")?.reset();
      if ($("prodEditId")) $("prodEditId").value = "";
      if ($("prodColors")) $("prodColors").value = "Đen, Trắng, Be";
      if ($("prodSizes")) $("prodSizes").value = "S, M, L, XL";
      if ($("productFormTitle")) $("productFormTitle").textContent = "Thêm sản phẩm mới";
      if ($("saveProdBtn")) $("saveProdBtn").textContent = "+ Lưu sản phẩm lên Database";
      $("cancelEditProdBtn")?.classList.add("hidden");
    };

    $("cancelEditProdBtn")?.addEventListener("click", resetProdForm);

    $("prodImageFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        showToast("Đang nén ảnh để lưu lên Database...");
        const dataUrl = await compressImageToDataURL(file);
        $("prodImage").value = dataUrl;
        showToast("Đã tải ảnh xong! Bấm Lưu sản phẩm để đăng lên web.");
      } catch (err) {
        showToast("Lỗi đọc ảnh: " + err.message);
      }
    });

    $("productForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = $("prodEditId").value.trim();
      const id = editId || "sp-" + Date.now().toString(36);
      const badge = $("prodBadge").value.trim() || null;
      const oldPriceRaw = Number($("prodOldPrice").value);
      const payload = {
        id,
        name: $("prodName").value.trim(),
        category: $("prodCategory").value,
        price: Math.max(0, Number($("prodPrice").value) || 0),
        oldPrice: oldPriceRaw > 0 ? oldPriceRaw : null,
        badge,
        badgeType: badge && (badge.includes("%") || badge.toLowerCase().includes("hot")) ? "sale" : "default",
        colors: $("prodColors").value.split(",").map((s) => s.trim()).filter(Boolean),
        sizes: $("prodSizes").value.split(",").map((s) => s.trim()).filter(Boolean),
        image: $("prodImage").value.trim(),
        description: $("prodDesc").value.trim(),
        createdAtMs: editId ? (state.products.find((x) => x.id === editId)?.createdAtMs || Date.now()) : Date.now(),
      };

      try {
        await db.collection("products").doc(id).set(payload);
        showToast(editId ? `Đã cập nhật "${payload.name}"!` : `Đã đăng "${payload.name}" lên trang chủ!`);
        resetProdForm();
      } catch (err) {
        showToast("Lỗi lưu sản phẩm (kiểm tra Firestore Rules): " + err.message);
      }
    });

    $("seedDefaultProductsBtn")?.addEventListener("click", async () => {
      try {
        const batch = db.batch();
        const now = Date.now();
        DEFAULT_SEED_PRODUCTS.forEach((p, idx) => {
          batch.set(db.collection("products").doc(p.id), { ...p, createdAtMs: now - idx * 1000 });
        });
        await batch.commit();
        showToast("Đã nạp 12 sản phẩm mẫu lên Firestore Database!");
      } catch (err) {
        showToast("Lỗi nạp sản phẩm mẫu: " + err.message);
      }
    });

    $("adminProductsList")?.addEventListener("click", async (e) => {
      const editBtn = e.target.closest("[data-edit-prod]");
      if (editBtn) {
        const p = state.products.find((x) => x.id === editBtn.dataset.editProd);
        if (!p) return;
        $("prodEditId").value = p.id;
        $("prodName").value = p.name || "";
        $("prodCategory").value = p.category || "ao-thun";
        $("prodPrice").value = p.price ?? 0;
        $("prodOldPrice").value = p.oldPrice ?? "";
        $("prodBadge").value = p.badge || "";
        $("prodColors").value = (p.colors || []).join(", ");
        $("prodSizes").value = (p.sizes || []).join(", ");
        $("prodImage").value = p.image || "";
        $("prodDesc").value = p.description || "";
        $("productFormTitle").textContent = `Đang sửa: ${p.name}`;
        $("saveProdBtn").textContent = "Lưu thay đổi sản phẩm";
        $("cancelEditProdBtn").classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const delBtn = e.target.closest("[data-del-prod]");
      if (delBtn) {
        const id = delBtn.dataset.delProd;
        if (!confirm("Bạn có chắc muốn xóa sản phẩm này khỏi trang chủ?")) return;
        try {
          await db.collection("products").doc(id).delete();
          showToast("Đã xóa sản phẩm.");
        } catch (err) {
          showToast("Lỗi xóa sản phẩm: " + err.message);
        }
      }
    });

    $("adminMessagesList")?.addEventListener("click", async (e) => {
      const delBtn = e.target.closest("[data-del-msg]");
      if (!delBtn) return;
      try {
        await db.collection("messages").doc(delBtn.dataset.delMsg).delete();
        showToast("Đã xóa tin nhắn.");
      } catch (err) {
        showToast("Lỗi xóa tin nhắn: " + err.message);
      }
    });

    // Save Store Settings
    $("storeSettingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        announcementText: $("setAnnouncement").value.trim(),
        showAnnouncement: $("setShowAnnouncement").checked,
        freeShipMin: Math.max(0, Number($("setFreeShipMin").value) || 0),
        shippingFee: Math.max(0, Number($("setShippingFee").value) || 0),
        storeDiscountPercent: Math.min(90, Math.max(0, Number($("setStoreDiscount").value) || 0)),
        storePromoLabel: $("setPromoLabel").value.trim(),
        updatedAtMs: Date.now(),
      };
      try {
        await db.collection("settings").doc("store").set(payload, { merge: true });
        showToast("Đã lưu cài đặt ưu đãi toàn shop!");
      } catch (err) {
        showToast("Lỗi lưu cài đặt: " + err.message);
      }
    });

    // Create / Update Coupon
    $("couponForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = $("couponCode").value.trim().toUpperCase().replace(/\s+/g, "");
      const type = $("couponType").value;
      const value = Number($("couponValue").value);
      const minOrder = Math.max(0, Number($("couponMinOrder").value) || 0);
      const maxDiscount = Math.max(0, Number($("couponMaxDiscount").value) || 0);
      const expiresAt = $("couponExpires").value || "";

      if (!code || code.length < 2) {
        showToast("Mã giảm giá cần ít nhất 2 ký tự.");
        return;
      }
      if (type === "percent" && (value < 1 || value > 95)) {
        showToast("Phần trăm giảm phải từ 1% đến 95%.");
        return;
      }
      if (value <= 0) {
        showToast("Giá trị giảm phải lớn hơn 0.");
        return;
      }

      try {
        await db.collection("coupons").doc(code).set({
          code,
          type,
          value,
          minOrder,
          maxDiscount: type === "percent" ? maxDiscount : 0,
          expiresAt,
          active: true,
          createdAtMs: Date.now(),
        });
        $("couponForm").reset();
        $("couponMinOrder").value = "0";
        $("couponMaxDiscount").value = "0";
        showToast(`Đã lưu mã giảm giá "${code}"!`);
      } catch (err) {
        showToast("Lỗi tạo mã giảm giá: " + err.message);
      }
    });

    // Toggle / Delete Coupon
    $("adminCouponsList").addEventListener("click", async (e) => {
      const toggleBtn = e.target.closest("[data-toggle-coupon]");
      if (toggleBtn) {
        const code = toggleBtn.dataset.toggleCoupon;
        const nextActive = toggleBtn.dataset.nextActive === "true";
        try {
          await db.collection("coupons").doc(code).update({ active: nextActive });
          showToast(`Đã ${nextActive ? "bật" : "tắt"} mã ${code}.`);
        } catch (err) {
          showToast("Lỗi cập nhật mã: " + err.message);
        }
        return;
      }
      const delBtn = e.target.closest("[data-delete-coupon]");
      if (delBtn) {
        const code = delBtn.dataset.deleteCoupon;
        if (!confirm(`Bạn có chắc muốn xóa mã giảm giá "${code}"?`)) return;
        try {
          await db.collection("coupons").doc(code).delete();
          showToast(`Đã xóa mã ${code}.`);
        } catch (err) {
          showToast("Lỗi xóa mã: " + err.message);
        }
      }
    });
  }

  init();
})();
