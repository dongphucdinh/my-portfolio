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

  let auth = null;
  let db = null;
  let unsubscribeOrders = null;
  let unsubscribeCoupons = null;

  const state = {
    orders: [],
    coupons: [],
    filterStatus: "all",
    search: "",
  };

  const $ = (id) => document.getElementById(id);

  function formatVND(amount) {
    return Number(amount || 0).toLocaleString("vi-VN") + "đ";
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

  function renderStats() {
    const total = state.orders.length;
    const pendingVerify = state.orders.filter(
      (o) => o.status === "Chờ xác nhận thanh toán" || o.status === "Chờ thanh toán"
    ).length;
    const paid = state.orders.filter(
      (o) => o.status === "Đã thanh toán" || o.status === "Hoàn thành"
    ).length;
    const revenue = state.orders
      .filter((o) => o.status !== "Đã hủy")
      .reduce((sum, o) => sum + Number(o.total || 0), 0);

    $("statTotalOrders").textContent = total;
    $("statPendingVerify").textContent = pendingVerify;
    $("statPaidOrders").textContent = paid;
    $("statRevenue").textContent = formatVND(revenue);
  }

  function renderOrders() {
    renderStats();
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

        return `
        <article class="admin-order-card" data-order-id="${escapeHTML(o.id)}">
          <div class="admin-order-head">
            <div class="admin-order-id">
              <strong>#${escapeHTML(o.id)}</strong>
              <span class="status-pill ${getStatusClass(o.status)}">${escapeHTML(o.status)}</span>
              ${
                o.payment === "VietQR"
                  ? `<span class="transfer-tag">CK: DINHSTORE ${escapeHTML(o.id)}</span>`
                  : `<span class="transfer-tag">COD</span>`
              }
            </div>
            <span style="font-size:13px;color:var(--text-muted);">${escapeHTML(o.createdAt || "")}</span>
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
        )}. Hãy đảm bảo bạn đã tạo Firestore Database và dán Firestore Rules mới nhất.`;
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
        $("adminGate").classList.remove("hidden");
        $("adminDashboard").classList.add("hidden");
        $("adminUserBox").classList.add("hidden");
        $("adminGateError").classList.add("hidden");
        return;
      }

      const email = (user.email || "").toLowerCase();
      if (!ADMIN_EMAILS.includes(email)) {
        $("adminGate").classList.remove("hidden");
        $("adminDashboard").classList.add("hidden");
        $("adminUserBox").classList.remove("hidden");
        $("adminGateError").textContent = `Tài khoản ${user.email} không có quyền quản trị. Vui lòng đăng xuất và đăng nhập bằng email chủ shop.`;
        $("adminGateError").classList.remove("hidden");
        return;
      }

      $("adminGate").classList.add("hidden");
      $("adminDashboard").classList.remove("hidden");
      $("adminUserBox").classList.remove("hidden");
      startListeningOrders();
      loadStoreSettings();
      startListeningCoupons();
    });

    // Admin Tabs
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.adminTab;
        document.querySelectorAll("[data-admin-tab]").forEach((b) => {
          b.classList.toggle("active", b.dataset.adminTab === tab);
        });
        $("tabOrders").classList.toggle("hidden", tab !== "orders");
        $("tabPromos").classList.toggle("hidden", tab !== "promos");
      });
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

    $("adminLogoutBtn").addEventListener("click", async () => {
      await auth.signOut();
      showToast("Đã đăng xuất.");
    });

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

    $("adminOrdersList").addEventListener("change", (e) => {
      const sel = e.target.closest("[data-status-select]");
      if (sel) {
        updateOrderStatus(sel.dataset.statusSelect, sel.value);
      }
    });

    $("adminOrdersList").addEventListener("click", (e) => {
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
  }

  init();
})();
