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

  const state = {
    orders: [],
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
        )}. Hãy đảm bảo bạn đã tạo Firestore Database và dán Firestore Rules cho phép email admin đọc/ghi collection <code>orders</code>.`;
        alertEl.classList.remove("hidden");
        $("adminOrdersList").innerHTML = "";
      }
    );
  }

  function init() {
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
