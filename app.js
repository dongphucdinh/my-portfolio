(() => {
  "use strict";

  // ====== STORAGE KEYS ======
  const STORAGE_KEYS = {
    USERS: "dinhstore_users_v1",
    SESSION: "dinhstore_session_v1",
    CART: "dinhstore_cart_v1",
    ORDERS: "dinhstore_orders_v1",
    WISHLIST: "dinhstore_wishlist_v1",
  };

  // ====== PRODUCT CATALOG ======
  const CATEGORY_LABELS = {
    all: "Tất cả sản phẩm",
    "ao-thun": "Áo thun",
    "so-mi": "Áo sơ mi",
    quan: "Quần",
    "ao-khoac": "Áo khoác",
  };

  let PRODUCTS = [
    {
      id: "at-01",
      name: "Áo Thun Basic Cotton 250GSM",
      category: "ao-thun",
      price: 2000,
      oldPrice: 299000,
      badge: "Best Seller",
      badgeType: "default",
      colors: ["Đen", "Trắng", "Be"],
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
      description:
        "Chất liệu 100% cotton 2 chiều dày dặn 250GSM, đứng phom, thấm hút mồ hôi tốt và không xù lông sau nhiều lần giặt.",
    },
    {
      id: "at-02",
      name: "Áo Polo Pique Cổ Dệt Tối Giản",
      category: "ao-thun",
      price: 2222,
      oldPrice: 420000,
      badge: "-17%",
      badgeType: "sale",
      colors: ["Trắng", "Xanh Navy", "Xám"],
      sizes: ["M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=700&q=80",
      description:
        "Vải cá sấu pique thoáng khí, cổ bo dệt chắc chắn, phù hợp mặc đi làm lẫn đi chơi cuối tuần.",
    },
    {
      id: "at-03",
      name: "Áo Thun Oversize Wash Vintage",
      category: "ao-thun",
      price: 2121,
      oldPrice: null,
      badge: "Mới",
      badgeType: "default",
      colors: ["Xám Than", "Nâu Đất"],
      sizes: ["M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
      description:
        "Phom rộng thoải mái, xử lý wash nhẹ tạo hiệu ứng màu trầm cá tính, dễ phối với quần jeans hoặc quần short.",
    },
    {
      id: "sm-01",
      name: "Áo Sơ Mi Oxford Tay Dài",
      category: "so-mi",
      price: 429000,
      oldPrice: 490000,
      badge: "-12%",
      badgeType: "sale",
      colors: ["Trắng", "Xanh Nhạt", "Be"],
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80",
      description:
        "Sơ mi vải Oxford mềm nhẹ, ít nhăn, đường may tỉ mỉ. Phù hợp mặc công sở hoặc khoác ngoài áo thun.",
    },
    {
      id: "sm-02",
      name: "Áo Sơ Mi Linen Cổ Cuba",
      category: "so-mi",
      price: 389000,
      oldPrice: null,
      badge: "Mới",
      badgeType: "default",
      colors: ["Kem", "Trắng", "Đen"],
      sizes: ["S", "M", "L"],
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
      description:
        "Chất vải linen pha cotton mát nhẹ, cổ Cuba phóng khoáng, lý tưởng cho thời tiết nắng ấm và du lịch.",
    },
    {
      id: "sm-03",
      name: "Áo Sơ Mi Flannel Kẻ Sọc",
      category: "so-mi",
      price: 449000,
      oldPrice: 520000,
      badge: "Hot",
      badgeType: "sale",
      colors: ["Đen Trắng", "Xanh Rêu"],
      sizes: ["M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=700&q=80",
      description:
        "Vải flannel chải bông mềm mịn, giữ ấm vừa phải, dễ phối layer theo phong cách đường phố hiện đại.",
    },
    {
      id: "q-01",
      name: "Quần Jeans Ống Đứng Straight Fit",
      category: "quan",
      price: 549000,
      oldPrice: 650000,
      badge: "-15%",
      badgeType: "sale",
      colors: ["Xanh Classic", "Đen Wash"],
      sizes: ["29", "30", "31", "32", "34"],
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
      description:
        "Denim 12oz bền bỉ, phom ống đứng tôn dáng và che khuyết điểm tốt, phù hợp nhiều vóc dáng.",
    },
    {
      id: "q-02",
      name: "Quần Tây Ống Suông Xếp Ly",
      category: "quan",
      price: 479000,
      oldPrice: null,
      badge: "Best Seller",
      badgeType: "default",
      colors: ["Đen", "Xám Chì", "Be"],
      sizes: ["29", "30", "31", "32"],
      image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80",
      description:
        "Vải tuyết mưa cao cấp rủ đẹp, không nhăn nhàu, xếp ly tinh tế mang lại vẻ thanh lịch cho cả ngày dài.",
    },
    {
      id: "q-03",
      name: "Quần Short Kaki Co Giãn",
      category: "quan",
      price: 299000,
      oldPrice: 350000,
      badge: "-14%",
      badgeType: "sale",
      colors: ["Be", "Xanh Rêu", "Đen"],
      sizes: ["M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=80",
      description:
        "Kaki cotton pha spandex co giãn nhẹ, dài trên gối gọn gàng, thoải mái khi vận động hàng ngày.",
    },
    {
      id: "ak-01",
      name: "Áo Khoác Bomber Dù Chống Gió",
      category: "ao-khoac",
      price: 649000,
      oldPrice: 780000,
      badge: "-17%",
      badgeType: "sale",
      colors: ["Đen", "Xanh Rêu"],
      sizes: ["M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
      description:
        "Lớp ngoài vải dù trượt nước nhẹ, lót lưới thoáng khí, khóa kéo kim loại chắc chắn và túi trong tiện lợi.",
    },
    {
      id: "ak-02",
      name: "Áo Khoác Hoodie Nỉ Bông Heavyweight",
      category: "ao-khoac",
      price: 529000,
      oldPrice: null,
      badge: "Mới",
      badgeType: "default",
      colors: ["Xám Tiêu", "Đen", "Kem"],
      sizes: ["M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
      description:
        "Nỉ bông 380GSM giữ ấm tốt, mũ 2 lớp đứng phom và bo tay co giãn không bai dão.",
    },
    {
      id: "ak-03",
      name: "Áo Khoác Denim Trucker Jacket",
      category: "ao-khoac",
      price: 699000,
      oldPrice: 790000,
      badge: "Hot",
      badgeType: "sale",
      colors: ["Xanh Indigo", "Đen"],
      sizes: ["S", "M", "L", "XL"],
      image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=700&q=80",
      description:
        "Thiết kế trucker kinh điển với chất denim dày dặn, cúc kim loại dập nổi, mặc quanh năm không lỗi mốt.",
    },
  ];

  // ====== STATE ======
  const APP_CONFIG = window.DINHSTORE_CONFIG || {};
  let firebaseAuth = null;
  let firebaseDb = null;
  let unsubscribeQrOrder = null;

  const state = {
    category: "all",
    search: "",
    sort: "featured",
    promoCode: null,
    appliedCoupon: null,
    storeSettings: {
      announcementText: "Miễn phí vận chuyển cho đơn từ 500.000đ · Nhập mã GIAM10 giảm 10%",
      showAnnouncement: true,
      freeShipMin: 500000,
      shippingFee: 30000,
      storeDiscountPercent: 0,
      storePromoLabel: "",
    },
    couponsMap: {
      GIAM10: {
        code: "GIAM10",
        type: "percent",
        value: 10,
        minOrder: 0,
        maxDiscount: 0,
        expiresAt: "",
        active: true,
      },
    },
    cart: [],
    wishlist: [],
    selectedColors: {},
    user: null,
    pendingCheckoutAfterLogin: false,
    activeQrOrderId: null,
    modalProduct: null,
    modalColor: "",
    modalSize: "",
    modalQty: 1,
  };

  // ====== LOAD STORE PROMOS & COUPONS FROM FIRESTORE ======
  function applyStoreAnnouncement() {
    const bar = $("announcementBar");
    const txt = $("announcementText");
    if (!bar || !txt) return;
    if (state.storeSettings.showAnnouncement === false || !state.storeSettings.announcementText) {
      bar.classList.add("hidden");
    } else {
      bar.classList.remove("hidden");
      txt.textContent = state.storeSettings.announcementText;
    }
  }

  async function loadStorePromosFromCloud() {
    if (!firebaseDb) return;
    try {
      const settingsDoc = await firebaseDb.collection("settings").doc("store").get();
      if (settingsDoc.exists) {
        state.storeSettings = { ...state.storeSettings, ...settingsDoc.data() };
        applyStoreAnnouncement();
        renderCart();
      }
    } catch (err) {
      console.warn("Load store settings warning:", err);
    }

    try {
      const prodSnap = await firebaseDb.collection("products").get();
      if (!prodSnap.empty) {
        const cloudProducts = prodSnap.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        if (cloudProducts.length > 0) {
          PRODUCTS = cloudProducts;
          renderShopcoShowcases();
          renderProducts();
        }
      }
    } catch (err) {
      console.warn("Load products warning:", err);
    }

    try {
      const couponsSnap = await firebaseDb.collection("coupons").get();
      if (!couponsSnap.empty) {
        const map = {};
        couponsSnap.docs.forEach((doc) => {
          map[doc.id.toUpperCase()] = { code: doc.id.toUpperCase(), ...doc.data() };
        });
        state.couponsMap = map;
        syncTearVoucherData();
        if (state.promoCode) {
          state.appliedCoupon = state.couponsMap[state.promoCode] || null;
          if (!state.appliedCoupon || !state.appliedCoupon.active) {
            state.promoCode = null;
            state.appliedCoupon = null;
          }
          renderCart();
        }
      }
    } catch (err) {
      console.warn("Load coupons warning:", err);
    }
  }

  // ====== FIREBASE GOOGLE AUTH ======
  function isFirebaseConfigured() {
    const fb = APP_CONFIG.firebase;
    return Boolean(
      fb &&
        fb.apiKey &&
        !fb.apiKey.includes("YOUR_FIREBASE") &&
        fb.authDomain &&
        !fb.authDomain.includes("YOUR_PROJECT")
    );
  }

  async function syncUserProfileToCloud(fbUser, providerLabel, fallbackName = "") {
    if (!firebaseDb || !fbUser) return;
    try {
      const name = fbUser.displayName || fallbackName || fbUser.email?.split("@")[0] || "Thành viên";
      const nowStr = new Date().toLocaleString("vi-VN");
      await firebaseDb
        .collection("users")
        .doc(fbUser.uid)
        .set(
          {
            uid: fbUser.uid,
            name,
            email: (fbUser.email || "").toLowerCase(),
            photoURL: fbUser.photoURL || "",
            provider: providerLabel || "email",
            lastLoginAt: nowStr,
            lastLoginMs: Date.now(),
          },
          { merge: true }
        );
    } catch (err) {
      console.warn("Sync user profile warning:", err);
    }
  }

  function initFirebaseAuth() {
    if (!isFirebaseConfigured() || typeof window.firebase === "undefined") {
      return;
    }
    try {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(APP_CONFIG.firebase);
      }
      firebaseAuth = window.firebase.auth();
      if (typeof window.firebase.firestore === "function") {
        firebaseDb = window.firebase.firestore();
      }
      firebaseAuth.onAuthStateChanged((fbUser) => {
        if (fbUser) {
          const isGoogle = (fbUser.providerData || []).some((p) => p.providerId === "google.com");
          const prov = isGoogle ? "google" : "email";
          saveSession({
            id: fbUser.uid,
            name: fbUser.displayName || fbUser.email?.split("@")[0] || "Thành viên",
            email: fbUser.email || "",
            photoURL: fbUser.photoURL || "",
            provider: prov,
          });
          syncUserProfileToCloud(fbUser, prov);
          renderAuthArea();
        } else if (state.user && (state.user.provider === "google" || state.user.provider === "email")) {
          saveSession(null);
          renderAuthArea();
        }
      });
    } catch (err) {
      console.error("Firebase init error:", err);
    }
  }

  async function handleGoogleLogin() {
    const errEl = $("googleError");
    errEl.classList.add("hidden");

    if (!isFirebaseConfigured()) {
      errEl.innerHTML =
        "Chưa cấu hình Firebase. Hãy dán <code>apiKey</code>, <code>authDomain</code>, <code>projectId</code>, <code>appId</code> vào file <code>config.js</code> và bật Google Sign-In trên Firebase Console.";
      errEl.classList.remove("hidden");
      return;
    }

    if (!firebaseAuth) {
      initFirebaseAuth();
    }
    if (!firebaseAuth) {
      errEl.textContent = "Không thể khởi tạo Firebase Auth. Vui lòng tải lại trang.";
      errEl.classList.remove("hidden");
      return;
    }

    const btn = $("googleLoginBtn");
    const lb = $("googleBtnLabel");
    if (btn.classList.contains("is-busy") || btn.classList.contains("is-ok")) return;

    const spans = lb ? lb.querySelectorAll("span") : [];
    const fitLabel = (k) => {
      if (!lb || !spans[k]) return;
      const w = spans[k].offsetWidth;
      lb.style.width = w ? `${w}px` : "";
    };

    fitLabel(0);
    if (lb) void lb.offsetWidth;
    btn.classList.add("is-busy");
    btn.setAttribute("aria-busy", "true");
    fitLabel(1);

    try {
      const provider = new window.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await firebaseAuth.signInWithPopup(provider);
      const fbUser = result.user;

      saveSession({
        id: fbUser.uid,
        name: fbUser.displayName || fbUser.email?.split("@")[0] || "Thành viên Google",
        email: fbUser.email || "",
        photoURL: fbUser.photoURL || "",
        provider: "google",
      });
      renderAuthArea();

      btn.classList.remove("is-busy");
      btn.removeAttribute("aria-busy");
      btn.classList.add("is-ok");
      fitLabel(2);
      setHuddleMood("happy");
      showToast(`Đăng nhập Google thành công! Xin chào ${state.user.name}.`);

      setTimeout(() => {
        btn.classList.remove("is-ok");
        fitLabel(0);
        if (lb) lb.style.width = "";
        if (state.pendingCheckoutAfterLogin) {
          state.pendingCheckoutAfterLogin = false;
          openCheckoutModal();
        } else {
          closeAllOverlays();
        }
      }, 900);
    } catch (err) {
      btn.classList.remove("is-busy", "is-ok");
      btn.removeAttribute("aria-busy");
      fitLabel(0);
      if (lb) lb.style.width = "";

      if (err?.code === "auth/popup-closed-by-user") {
        errEl.textContent = "Bạn đã đóng cửa sổ đăng nhập Google.";
      } else if (err?.code === "auth/unauthorized-domain") {
        errEl.textContent =
          "Tên miền này chưa được cấp phép trong Firebase. Hãy thêm dongphucdinh.name.vn vào Authentication -> Settings -> Authorized domains.";
      } else {
        errEl.textContent = "Đăng nhập Google thất bại: " + (err?.message || "Lỗi không xác định");
      }
      errEl.classList.remove("hidden");
    }
  }

  // ====== HELPERS ======
  const $ = (id) => document.getElementById(id);

  function formatVND(amount) {
    return amount.toLocaleString("vi-VN") + "đ";
  }

  function escapeHTML(str) {
    return String(str)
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
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  // ====== LOCALSTORAGE DATA ======
  function getUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USERS);
      const users = raw ? JSON.parse(raw) : [];
      return users.filter((u) => u.email !== "demo@dongphucdinh.name.vn");
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
      state.user = raw ? JSON.parse(raw) : null;
    } catch {
      state.user = null;
    }
  }

  function saveSession(user) {
    state.user = user;
    if (user) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CART);
      state.cart = raw ? JSON.parse(raw) : [];
    } catch {
      state.cart = [];
    }
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  }

  function loadWishlist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      state.wishlist = raw ? JSON.parse(raw) : [];
    } catch {
      state.wishlist = [];
    }
  }

  function saveWishlist() {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  }

  function getOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }

  // ====== RENDER AUTH AREA ======
  function renderAuthArea() {
    const authArea = $("authArea");
    const heroLoginBtn = $("heroLoginBtn");

    if (!state.user) {
      authArea.innerHTML = `
        <button class="btn-icon-text" id="openAuthBtn" type="button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>Đăng nhập</span>
        </button>
      `;
      $("openAuthBtn").addEventListener("click", () => openAuthModal("login"));
      if (heroLoginBtn) {
        heroLoginBtn.textContent = "Đăng nhập thành viên";
      }
      return;
    }

    const initials = state.user.name
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");

    const avatarContent = state.user.photoURL
      ? `<img src="${escapeHTML(state.user.photoURL)}" alt="${escapeHTML(state.user.name)}" referrerpolicy="no-referrer" />`
      : escapeHTML(initials || "U");

    const isAdmin =
      state.user.provider === "google" &&
      Array.isArray(APP_CONFIG.adminEmails) &&
      APP_CONFIG.adminEmails.includes((state.user.email || "").toLowerCase());

    authArea.innerHTML = `
      <div class="u408" id="userMenuRoot">
        <button type="button" class="u408-av" id="userMenuToggle" aria-label="Mở menu tài khoản" aria-haspopup="menu" aria-expanded="false">
          ${avatarContent}
        </button>
        <span class="u408-dot" aria-hidden="true"></span>
        <div class="u408-m" id="userDropdown" role="menu" aria-label="Menu tài khoản">
          <div class="u408-hd" style="--i:0">
            <b>${escapeHTML(state.user.name)}</b>
            <span>${escapeHTML(state.user.email)}</span>
          </div>
          ${
            isAdmin
              ? `<a class="u408-it is-admin" href="admin.html" role="menuitem" style="--i:1">
                  <svg viewBox="0 0 18 18" aria-hidden="true"><rect x="2.5" y="3" width="13" height="12" rx="2"/><path d="M6 7h6M6 10.5h4"/></svg>
                  <span>Quản lý đơn hàng (Admin)</span>
                </a>`
              : ""
          }
          <button type="button" class="u408-it" id="openOrdersBtn" role="menuitem" style="--i:${isAdmin ? 2 : 1}">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 3.5h9l1 11h-11z"/><path d="M7 3.5V3a2 2 0 0 1 4 0v.5"/></svg>
            <span>Đơn hàng của tôi</span>
          </button>
          <a class="u408-it" href="#contact" id="menuHelpLink" role="menuitem" style="--i:${isAdmin ? 3 : 2}">
            <svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M7 7a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.4"/><path d="M9 12.8v.1"/></svg>
            <span>Hỗ trợ &amp; Liên hệ</span>
          </a>
          <div class="u408-hr" role="separator" style="--i:${isAdmin ? 4 : 3}"></div>
          <button type="button" class="u408-it is-out" id="logoutBtn" role="menuitem" style="--i:${isAdmin ? 5 : 4}">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7"/><path d="M11.5 12.5 15 9l-3.5-3.5M15 9H7.5"/></svg>
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    `;

    if (heroLoginBtn) {
      heroLoginBtn.textContent = "Xem đơn hàng của tôi";
    }

    const menuRoot = $("userMenuRoot");
    const toggleBtn = $("userMenuToggle");

    const closeMenu = () => {
      menuRoot.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !menuRoot.classList.contains("is-open");
      menuRoot.classList.toggle("is-open", willOpen);
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
    });

    $("openOrdersBtn").addEventListener("click", () => {
      closeMenu();
      openOrdersModal();
    });

    $("menuHelpLink")?.addEventListener("click", closeMenu);

    $("logoutBtn").addEventListener("click", async () => {
      closeMenu();
      if (firebaseAuth) {
        try {
          await firebaseAuth.signOut();
        } catch (err) {
          console.error("Sign out error:", err);
        }
      }
      saveSession(null);
      renderAuthArea();
      showToast("Đã đăng xuất tài khoản.");
    });
  }

  // ====== RENDER PRODUCTS ======
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = state.category === "all" || p.category === state.category;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        CATEGORY_LABELS[p.category].toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }
    return list;
  }

  const COLOR_HEX = {
    "Đen": "#1c1917",
    "Trắng": "#fafaf9",
    "Be": "#d8cab8",
    "Kem": "#efe7d6",
    "Xanh Navy": "#1e3a5f",
    "Xám": "#8c8984",
    "Xám Than": "#434242",
    "Xám Chì": "#5c5b59",
    "Xám Tiêu": "#9a9894",
    "Nâu Đất": "#7a543e",
    "Xanh Nhạt": "#a7c4dc",
    "Đen Trắng": "#2b2b2b",
    "Xanh Rêu": "#4b5e4a",
    "Xanh Classic": "#395c85",
    "Đen Wash": "#383635",
    "Xanh Indigo": "#283c63",
  };

  function renderProductCardHTML(p, idx) {
    const activeColor = state.selectedColors[p.id] || p.colors[0];
    const isWished = state.wishlist.includes(p.id);
    const discountPct =
      p.oldPrice && p.oldPrice > p.price
        ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
        : 0;
    const ratingVal = (4.5 + ((idx * 7) % 5) * 0.1).toFixed(1);

    return `
      <article class="product-card" data-id="${p.id}" style="animation-delay:${Math.min(idx * 35, 280)}ms;">
        <div class="product-thumb" data-action="detail" data-id="${p.id}">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" />
          ${
            p.badge
              ? `<span class="product-badge ${p.badgeType === "sale" ? "sale" : ""}">${escapeHTML(
                  p.badge
                )}</span>`
              : ""
          }
          <button
            type="button"
            class="wl-btn"
            data-action="wishlist"
            data-id="${p.id}"
            aria-pressed="${isWished ? "true" : "false"}"
            aria-label="Yêu thích ${escapeHTML(p.name)}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>
            </svg>
            <i></i>
            <b style="--a:0deg"></b>
            <b style="--a:60deg;--c:var(--warn)"></b>
            <b style="--a:120deg"></b>
            <b style="--a:180deg;--c:var(--warn)"></b>
            <b style="--a:240deg"></b>
            <b style="--a:300deg;--c:var(--warn)"></b>
          </button>
        </div>

        <div class="product-body">
          <span class="product-cat">${escapeHTML(CATEGORY_LABELS[p.category])}</span>
          <h3 class="product-name" data-action="detail" data-id="${p.id}">
            ${escapeHTML(p.name)} <span data-color-label="${p.id}">· ${escapeHTML(activeColor)}</span>
          </h3>
          <div class="product-rating" aria-label="Đánh giá ${ratingVal} trên 5">
            <span class="stars" aria-hidden="true">★★★★★</span>
            <span>${ratingVal}/5</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">${formatVND(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatVND(p.oldPrice)}</span>` : ""}
            ${discountPct > 0 ? `<span class="price-dc-pill">-${discountPct}%</span>` : ""}
          </div>

          <div class="card-action-row">
            <div class="card-sws" role="radiogroup" aria-label="Chọn màu">
              ${p.colors
                .map(
                  (c) => `
                <button
                  type="button"
                  class="card-sw"
                  role="radio"
                  data-action="swatch"
                  data-id="${p.id}"
                  data-color="${escapeHTML(c)}"
                  aria-checked="${c === activeColor ? "true" : "false"}"
                  aria-label="${escapeHTML(c)}"
                  title="${escapeHTML(c)}"
                  style="--c:${COLOR_HEX[c] || "#6a57f2"}"
                ></button>
              `
                )
                .join("")}
            </div>

            <button type="button" class="card-add-btn" data-action="quick-add" data-id="${p.id}">
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>
                Thêm
              </span>
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
                Đã thêm
              </span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderShopcoShowcases() {
    const newGrid = $("newArrivalsGrid");
    const topGrid = $("topSellingGrid");
    if (newGrid) {
      const newItems = PRODUCTS.slice(0, 4);
      newGrid.innerHTML = newItems.map((p, idx) => renderProductCardHTML(p, idx)).join("");
    }
    if (topGrid) {
      const topItems = [PRODUCTS[3], PRODUCTS[6], PRODUCTS[9], PRODUCTS[11]].filter(Boolean);
      topGrid.innerHTML = topItems.map((p, idx) => renderProductCardHTML(p, idx)).join("");
    }
  }

  function renderProducts() {
    const grid = $("productGrid");
    const emptyState = $("emptyState");
    const list = getFilteredProducts();

    $("catalogTitle").textContent = CATEGORY_LABELS[state.category] || "Sản phẩm";
    $("catalogCount").textContent = `Hiển thị ${list.length} sản phẩm`;

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    grid.innerHTML = list.map((p, idx) => renderProductCardHTML(p, idx)).join("");
  }

  // ====== CART LOGIC ======
  function computeCouponDiscount(coupon, baseAmount) {
    if (!coupon || !coupon.active || baseAmount <= 0) return 0;
    if (coupon.minOrder > 0 && baseAmount < coupon.minOrder) return 0;
    if (coupon.expiresAt) {
      const today = new Date().toISOString().slice(0, 10);
      if (today > coupon.expiresAt) return 0;
    }
    if (coupon.type === "fixed") {
      return Math.min(baseAmount, Math.max(0, Number(coupon.value) || 0));
    }
    let disc = Math.round(baseAmount * ((Number(coupon.value) || 0) / 100));
    if (coupon.maxDiscount > 0) {
      disc = Math.min(disc, coupon.maxDiscount);
    }
    return Math.min(baseAmount, disc);
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const storePct = Math.max(0, Number(state.storeSettings.storeDiscountPercent) || 0);
    const storeDiscount = storePct > 0 ? Math.round(subtotal * (storePct / 100)) : 0;
    const afterStorePromo = Math.max(0, subtotal - storeDiscount);
    const couponDiscount = computeCouponDiscount(state.appliedCoupon, afterStorePromo);
    const afterDiscount = Math.max(0, afterStorePromo - couponDiscount);
    const freeShipMin = Math.max(0, Number(state.storeSettings.freeShipMin ?? 500000));
    const shippingFee = Math.max(0, Number(state.storeSettings.shippingFee ?? 30000));
    const shipping = afterDiscount === 0 || afterDiscount >= freeShipMin ? 0 : shippingFee;
    const total = afterDiscount + shipping;
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return {
      subtotal,
      storeDiscount,
      storePct,
      discount: couponDiscount,
      afterDiscount,
      freeShipMin,
      shipping,
      total,
      count,
    };
  }

  function bumpCartButton() {
    const btn = $("openCartBtn");
    if (!btn) return;
    btn.classList.remove("is-hit");
    void btn.offsetWidth;
    btn.classList.add("is-hit");
  }

  // ====== LUCIAN #442: PARABOLIC FLY-TO-CART ANIMATION ======
  function flyToCart(sourceEl, imageUrl) {
    const cartBtn = $("openCartBtn");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm || !sourceEl || !cartBtn || !Element.prototype.animate) {
      bumpCartButton();
      return;
    }

    const sr = sourceEl.getBoundingClientRect();
    const er = cartBtn.getBoundingClientRect();
    const sx = sr.left + sr.width / 2 - 28;
    const sy = sr.top + sr.height / 2 - 28;
    const ex = er.left + er.width / 2 - 28;
    const ey = er.top + er.height / 2 - 28;
    const cx = (sx + ex) / 2 - 30;
    const cy = Math.min(sy, ey) - 110;

    const fly = document.createElement("div");
    fly.className = "u442-fly-img";
    fly.setAttribute("aria-hidden", "true");
    fly.innerHTML = `<img src="${escapeHTML(imageUrl)}" alt="" />`;
    document.body.appendChild(fly);

    const frames = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const u = 1 - t;
      const x = u * u * sx + 2 * u * t * cx + t * t * ex;
      const y = u * u * sy + 2 * u * t * cy + t * t * ey;
      frames.push({
        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(1 - t * 0.68).toFixed(3)}) rotate(${(
          t * 24
        ).toFixed(1)}deg)`,
        opacity: t > 0.92 ? 0 : 1,
        offset: t,
      });
    }

    const anim = fly.animate(frames, {
      duration: 680,
      easing: "cubic-bezier(.45,0,.55,1)",
      fill: "forwards",
    });
    anim.onfinish = () => {
      fly.remove();
      bumpCartButton();
    };
  }

  function addToCart(product, color, size, qty = 1, sourceEl = null) {
    const key = `${product.id}__${color}__${size}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color,
        size,
        qty,
      });
    }
    saveCart();
    renderCart();
    if (sourceEl) {
      flyToCart(sourceEl, product.image);
    } else {
      bumpCartButton();
    }
    showToast(`Đã thêm "${product.name}" (${size}) vào giỏ hàng.`);
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const {
      subtotal,
      storeDiscount,
      storePct,
      discount,
      afterDiscount,
      freeShipMin,
      shipping,
      total,
      count,
    } = getCartTotals();
    $("cartBadge").textContent = count;
    $("drawerCartCount").textContent = count;

    const listEl = $("cartItems");
    const footerEl = $("cartFooter");
    const shipBox = $("shipProgressBox");

    if (state.cart.length === 0) {
      if (shipBox) shipBox.classList.add("hidden");
      listEl.innerHTML = `
        <div class="cart-empty">
          <p>Giỏ hàng của bạn đang trống.</p>
          <button type="button" class="btn btn-outline btn-sm" id="continueShopBtn">Tiếp tục mua sắm</button>
        </div>
      `;
      footerEl.classList.add("hidden");
      $("continueShopBtn")?.addEventListener("click", closeAllOverlays);
      return;
    }

    if (shipBox && freeShipMin > 0) {
      shipBox.classList.remove("hidden");
      const pct = Math.min(100, Math.round((afterDiscount / freeShipMin) * 100));
      const remaining = Math.max(0, freeShipMin - afterDiscount);
      const textEl = $("shipProgressText");
      const fillEl = $("shipProgressFill");
      fillEl.style.width = `${pct}%`;
      if (remaining === 0) {
        textEl.className = "ship-progress-text done";
        textEl.innerHTML = "✓ Chúc mừng! Đơn hàng được <strong>Miễn phí vận chuyển</strong>";
        fillEl.classList.add("done");
      } else {
        textEl.className = "ship-progress-text";
        textEl.innerHTML = `Mua thêm <strong>${formatVND(remaining)}</strong> để được <strong>Miễn phí vận chuyển</strong>`;
        fillEl.classList.remove("done");
      }
    } else if (shipBox) {
      shipBox.classList.add("hidden");
    }

    footerEl.classList.remove("hidden");
    listEl.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${escapeHTML(item.name)}" />
        <div>
          <h4 class="cart-item-title">${escapeHTML(item.name)}</h4>
          <div class="cart-item-meta">Màu: ${escapeHTML(item.color)} · Size: ${escapeHTML(item.size)}</div>
          <div class="cart-item-meta"><strong>${formatVND(item.price)}</strong></div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" data-cart-dec="${escapeHTML(item.key)}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${escapeHTML(item.key)}">+</button>
            </div>
            <button type="button" class="remove-btn" data-cart-del="${escapeHTML(item.key)}">Xóa</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    $("cartSubtotal").textContent = formatVND(subtotal);
    $("cartShipping").textContent = shipping === 0 ? "Miễn phí" : formatVND(shipping);
    $("cartTotal").textContent = formatVND(total);

    // Update Lucian #445 Coupon Ticket in Cart Drawer
    const couponWidget = $("couponWidget");
    const oldTotalEl = $("cartOldTotal");
    const featuredCoupon =
      state.appliedCoupon ||
      Object.values(state.couponsMap).find((c) => c && c.active) ||
      null;

    if (couponWidget && featuredCoupon) {
      couponWidget.classList.remove("hidden");
      $("ticketBadgeVal").textContent =
        featuredCoupon.type === "fixed"
          ? `${Math.round(featuredCoupon.value / 1000)}K`
          : `${featuredCoupon.value}%`;
      $("ticketTitle").textContent = state.appliedCoupon ? "Mã ưu đãi đang áp dụng" : "Mã giảm giá hiện có";
      const minDesc =
        featuredCoupon.minOrder > 0 ? `Đơn từ ${formatVND(featuredCoupon.minOrder)}` : "Áp dụng mọi đơn hàng";
      const expDesc = featuredCoupon.expiresAt ? ` · HSD ${featuredCoupon.expiresAt}` : "";
      $("ticketDesc").textContent = `${minDesc}${expDesc}`;
      $("ticketCode").textContent = featuredCoupon.code;
      couponWidget.classList.toggle("is-on", Boolean(state.appliedCoupon && discount > 0));
      $("applyPromoBtn").textContent = state.appliedCoupon ? "Gỡ mã" : "Áp dụng";
    }

    if (oldTotalEl) {
      const preDiscountTotal = subtotal + shipping;
      if (discount > 0 || storeDiscount > 0) {
        oldTotalEl.textContent = formatVND(preDiscountTotal);
        oldTotalEl.classList.remove("hidden");
      } else {
        oldTotalEl.classList.add("hidden");
      }
    }

    const storePromoRow = $("storePromoRow");
    if (storePromoRow) {
      if (storeDiscount > 0) {
        storePromoRow.classList.remove("hidden");
        const label = state.storeSettings.storePromoLabel
          ? `${state.storeSettings.storePromoLabel} (-${storePct}%)`
          : `Ưu đãi toàn shop (-${storePct}%)`;
        $("storePromoLabelText").textContent = label;
        $("cartStoreDiscount").textContent = `-${formatVND(storeDiscount)}`;
      } else {
        storePromoRow.classList.add("hidden");
      }
    }

    const discountRow = $("discountRow");
    if (discount > 0 && state.promoCode) {
      discountRow.classList.remove("hidden");
      $("discountCodeLabel").textContent = state.promoCode;
      $("cartDiscount").textContent = `-${formatVND(discount)}`;
    } else {
      discountRow.classList.add("hidden");
    }
  }

  // ====== OVERLAYS / MODALS ======
  function stopQrOrderListener() {
    if (unsubscribeQrOrder) {
      unsubscribeQrOrder();
      unsubscribeQrOrder = null;
    }
  }

  function closeAllOverlays() {
    stopQrOrderListener();
    $("backdrop").classList.add("hidden");
    $("cartDrawer").classList.add("hidden");
    $("productModal").classList.add("hidden");
    $("authModal").classList.add("hidden");
    $("checkoutModal").classList.add("hidden");
    $("ordersModal").classList.add("hidden");
    $("vietqrModal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openCartDrawer() {
    closeAllOverlays();
    $("backdrop").classList.remove("hidden");
    $("cartDrawer").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.modalProduct = product;
    state.modalColor = product.colors[0];
    state.modalSize = product.sizes[0];
    state.modalQty = 1;

    $("modalProductImg").src = product.image;
    $("modalProductImg").alt = product.name;
    $("modalProductCat").textContent = CATEGORY_LABELS[product.category];
    $("modalProductName").textContent = product.name;
    $("modalProductPrice").textContent = formatVND(product.price);
    $("modalProductOldPrice").textContent = product.oldPrice ? formatVND(product.oldPrice) : "";
    $("modalProductDesc").textContent = product.description;
    $("modalQtyVal").textContent = "1";

    renderModalOptions();

    closeAllOverlays();
    $("backdrop").classList.remove("hidden");
    $("productModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function renderModalOptions() {
    const p = state.modalProduct;
    if (!p) return;

    $("selectedColorLabel").textContent = state.modalColor;
    $("selectedSizeLabel").textContent = state.modalSize;

    $("modalColorOptions").innerHTML = p.colors
      .map(
        (c) =>
          `<button type="button" class="pill-btn ${
            c === state.modalColor ? "active" : ""
          }" data-pick-color="${escapeHTML(c)}">${escapeHTML(c)}</button>`
      )
      .join("");

    $("modalSizeOptions").innerHTML = p.sizes
      .map(
        (s) =>
          `<button type="button" class="pill-btn ${
            s === state.modalSize ? "active" : ""
          }" data-pick-size="${escapeHTML(s)}">${escapeHTML(s)}</button>`
      )
      .join("");
  }

  function openAuthModal(tab = "login") {
    closeAllOverlays();
    switchAuthTab(tab);
    setHuddleMood("idle");
    const loginErr = $("loginError");
    if (loginErr) {
      loginErr.textContent = "";
      loginErr.classList.remove("is-on");
    }
    $("loginEmailField")?.classList.remove("is-err", "is-shake");
    $("loginPassField")?.classList.remove("is-err", "is-shake");
    $("registerError").classList.add("hidden");
    $("googleError").classList.add("hidden");
    $("backdrop").classList.remove("hidden");
    $("authModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function switchAuthTab(tab) {
    document.querySelectorAll(".auth-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.authTab === tab);
    });
    if (tab === "login") {
      $("loginForm").classList.remove("hidden");
      $("registerForm").classList.add("hidden");
      $("authModalTitle").textContent = "Chào mừng trở lại";
      $("authModalSubtitle").textContent = "Đăng nhập để đặt hàng và theo dõi đơn hàng của bạn.";
    } else {
      $("loginForm").classList.add("hidden");
      $("registerForm").classList.remove("hidden");
      $("authModalTitle").textContent = "Tạo tài khoản mới";
      $("authModalSubtitle").textContent = "Đăng ký nhanh trong 10 giây để mua sắm tiện lợi hơn.";
    }
  }

  // ====== LUCIAN #444: CHECKOUT STEPS RENDERER ======
  function renderCheckoutStepper(containerId, activeIndex) {
    const wrap = $(containerId);
    if (!wrap) return;
    const STEPS = ["Giỏ hàng", "Giao hàng", "Thanh toán", "Hoàn tất"];
    const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4 4 9-9.5"/></svg>';
    const segW = 100 / STEPS.length;

    let html = '<ol class="u444-st" aria-label="Tiến trình đặt hàng">';
    STEPS.forEach((label, i) => {
      if (i > 0) {
        const isOn = i <= activeIndex;
        const leftPct = segW * (i - 1) + segW / 2;
        html += `<li class="u444-ln ${isOn ? "is-on" : ""}" aria-hidden="true" style="left:calc(${leftPct}% + 20px);width:calc(${segW}% - 40px);--d:${(i - 1) * 0.14}s;"><i></i></li>`;
      }
      const isDone = i < activeIndex;
      const isCur = i === activeIndex;
      html += `
        <li class="u444-s ${isDone ? "is-done" : ""} ${isCur ? "is-cur" : ""}">
          <span class="u444-dot" style="--d:${i * 0.08}s;"><b>${i + 1}</b>${CHECK}</span>
          <span>${label}</span>
        </li>
      `;
    });
    html += "</ol>";
    wrap.innerHTML = html;
  }

  function openCheckoutModal() {
    if (!state.user) {
      state.pendingCheckoutAfterLogin = true;
      openAuthModal("login");
      showToast("Vui lòng đăng nhập để tiến hành đặt hàng.");
      return;
    }

    const { total, count } = getCartTotals();
    if (count === 0) {
      showToast("Giỏ hàng đang trống.");
      return;
    }

    $("shipName").value = state.user.name || "";
    $("checkoutItemCount").textContent = `${count} sản phẩm`;
    $("checkoutTotal").textContent = formatVND(total);
    renderCheckoutStepper("checkoutStepper", 1);

    closeAllOverlays();
    $("backdrop").classList.remove("hidden");
    $("checkoutModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  // ====== VIETQR PAYMENT ======
  function buildVietQRUrl(order) {
    const cfg = APP_CONFIG.vietqr || {
      bankId: "MB",
      accountNo: "0901234567",
      accountName: "DINH PHUC DONG",
      template: "compact2",
    };
    const transferContent = `DINHSTORE ${order.id}`;
    const params = new URLSearchParams({
      amount: String(order.total),
      addInfo: transferContent,
      accountName: cfg.accountName || "",
    });
    return {
      url: `https://img.vietqr.io/image/${encodeURIComponent(cfg.bankId)}-${encodeURIComponent(
        cfg.accountNo
      )}-${encodeURIComponent(cfg.template || "compact2")}.png?${params.toString()}`,
      cfg,
      transferContent,
    };
  }

  function showVietqrPaidUI(orderId) {
    renderCheckoutStepper("vietqrStepper", 3);
    $("vietqrStatusBar").classList.add("hidden");
    $("vietqrActions").classList.add("hidden");
    $("vietqrPaidBox").classList.remove("hidden");
    $("vietqrPaidDesc").textContent = `Đơn hàng #${orderId} đã được hệ thống tự động xác nhận thanh toán!`;

    const orders = getOrders();
    const target = orders.find((o) => o.id === orderId);
    if (target) {
      target.status = "Đã thanh toán";
      saveOrders(orders);
    }
    showToast(`Thanh toán thành công cho đơn #${orderId}!`);
  }

  function openVietQRModal(order) {
    state.activeQrOrderId = order.id;
    const { url, cfg, transferContent } = buildVietQRUrl(order);

    $("vietqrImage").src = url;
    $("qrBankName").textContent = cfg.bankName || cfg.bankId;
    $("qrAccountName").textContent = cfg.accountName || "";
    $("qrAccountNo").textContent = cfg.accountNo || "";
    $("qrAmount").textContent = formatVND(order.total);
    $("qrAmount").dataset.rawAmount = String(order.total);
    $("qrTransferContent").textContent = transferContent;

    const demoNote = $("vietqrDemoNote");
    if (cfg.isDemoPlaceholder) {
      demoNote.classList.remove("hidden");
    } else {
      demoNote.classList.add("hidden");
    }

    $("vietqrStatusBar").classList.remove("hidden");
    $("vietqrActions").classList.remove("hidden");
    $("vietqrPaidBox").classList.add("hidden");
    $("vietqrStatusText").textContent =
      "Đang tự động kiểm tra giao dịch... (tự xác nhận sau 2–5 giây khi nhận tiền)";
    renderCheckoutStepper("vietqrStepper", 2);

    closeAllOverlays();
    $("backdrop").classList.remove("hidden");
    $("vietqrModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";

    // Realtime listener on Firestore order status for automatic SePay confirmation
    if (firebaseDb && firebaseAuth?.currentUser) {
      unsubscribeQrOrder = firebaseDb
        .collection("orders")
        .doc(order.id)
        .onSnapshot(
          (doc) => {
            if (!doc.exists) return;
            const data = doc.data();
            if (data.status === "Đã thanh toán" || data.status === "Hoàn thành") {
              stopQrOrderListener();
              showVietqrPaidUI(order.id);
            }
          },
          (err) => {
            console.warn("QR realtime listener warning:", err);
          }
        );
    }
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`Đã sao chép ${label}.`));
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  async function saveOrderToCloud(order) {
    if (!firebaseDb) return;
    try {
      await firebaseDb.collection("orders").doc(order.id).set(order);
    } catch (err) {
      console.warn("Firestore save order warning:", err);
    }
  }

  async function updateOrderStatusInCloud(orderId, status) {
    if (!firebaseDb) return;
    try {
      await firebaseDb.collection("orders").doc(orderId).update({ status });
    } catch (err) {
      console.warn("Firestore update order warning:", err);
    }
  }

  async function fetchMyOrdersFromCloud(email) {
    if (!firebaseDb || !firebaseAuth?.currentUser) return null;
    try {
      const snap = await firebaseDb.collection("orders").where("userEmail", "==", email).get();
      const cloudOrders = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      cloudOrders.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      return cloudOrders;
    } catch (err) {
      console.warn("Firestore fetch orders warning:", err);
      return null;
    }
  }

  function renderOrdersListHTML(myOrders) {
    if (myOrders.length === 0) {
      return `
        <div class="cart-empty">
          <p>Bạn chưa có đơn hàng nào.</p>
        </div>
      `;
    }

    return myOrders
      .map((o) => {
        const isPendingQr = o.payment === "VietQR" && o.status === "Chờ thanh toán";
        const isWarning = o.status === "Chờ thanh toán" || o.status === "Chờ xác nhận thanh toán";
        return `
        <div class="order-card">
          <div class="order-card-top">
            <strong>#${escapeHTML(o.id)}</strong>
            <span class="order-status ${isWarning ? "pending" : ""}">${escapeHTML(o.status)}</span>
          </div>
          <div class="order-card-items">
            ${(o.items || [])
              .map((i) => `${escapeHTML(i.name)} (${escapeHTML(i.color)}, ${escapeHTML(i.size)}) × ${i.qty}`)
              .join("<br/>")}
          </div>
          <div class="order-card-bottom">
            <span>${escapeHTML(o.createdAt || "")} · ${escapeHTML(o.payment || "")}</span>
            <strong>${formatVND(o.total || 0)}</strong>
          </div>
          ${
            isPendingQr
              ? `<button type="button" class="btn btn-outline btn-sm btn-full order-qr-btn" data-reopen-qr="${escapeHTML(
                  o.id
                )}">Hiện mã QR thanh toán</button>`
              : ""
          }
        </div>
      `;
      })
      .join("");
  }

  async function openOrdersModal() {
    if (!state.user) {
      openAuthModal("login");
      return;
    }

    const localOrders = getOrders().filter((o) => o.userEmail === state.user.email);
    $("ordersUserInfo").textContent = `Tài khoản: ${state.user.name} (${state.user.email})`;
    $("ordersList").innerHTML = renderOrdersListHTML(localOrders);

    closeAllOverlays();
    $("backdrop").classList.remove("hidden");
    $("ordersModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";

    // Sync latest order statuses from Firestore if signed in with Google
    const cloudOrders = await fetchMyOrdersFromCloud(state.user.email);
    if (cloudOrders && cloudOrders.length > 0) {
      const mergedMap = new Map();
      localOrders.forEach((o) => mergedMap.set(o.id, o));
      cloudOrders.forEach((o) => mergedMap.set(o.id, o));
      const merged = Array.from(mergedMap.values()).sort(
        (a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)
      );
      $("ordersList").innerHTML = renderOrdersListHTML(merged);
    }
  }

  // ====== CATEGORY SYNC ======
  function setCategory(cat) {
    state.category = cat;
    document.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("active", el.dataset.category === cat);
    });
    document.querySelectorAll("#mobileCategories .chip").forEach((el) => {
      el.classList.toggle("active", el.dataset.category === cat);
    });
    renderProducts();
  }

  // ====== EVENT LISTENERS ======
  function bindEvents() {
    // Logo reset
    $("logoBtn").addEventListener("click", (e) => {
      e.preventDefault();
      state.search = "";
      $("searchInput").value = "";
      setCategory("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Category buttons (desktop & mobile)
    document.querySelectorAll(".nav-link, #mobileCategories .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.category);
        $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Footer category links
    document.querySelectorAll("[data-footer-cat]").forEach((link) => {
      link.addEventListener("click", () => {
        setCategory(link.dataset.footerCat);
      });
    });

    // Search & Sort
    $("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    $("sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    $("resetFilterBtn").addEventListener("click", () => {
      state.search = "";
      $("searchInput").value = "";
      setCategory("all");
    });

    // Hero login / orders button
    $("heroLoginBtn").addEventListener("click", () => {
      if (state.user) {
        openOrdersModal();
      } else {
        openAuthModal("login");
      }
    });

    // Hero featured Best Seller card -> open detail modal
    const heroCard = $("heroFeaturedCard");
    if (heroCard) {
      heroCard.addEventListener("click", () => openProductModal("at-01"));
      heroCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProductModal("at-01");
        }
      });
    }

    // Header scroll shadow & back-to-top visibility
    const headerEl = document.querySelector(".header");
    const backToTopBtn = $("backToTopBtn");
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (headerEl) headerEl.classList.toggle("scrolled", y > 16);
        if (backToTopBtn) backToTopBtn.classList.toggle("visible", y > 420);
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Product grid delegation (applies to Main Catalog, New Arrivals, and Top Selling)
    const handleProductGridClick = (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const id = target.dataset.id;
      const action = target.dataset.action;

      if (action === "wishlist") {
        e.stopPropagation();
        const isOn = target.getAttribute("aria-pressed") !== "true";
        target.setAttribute("aria-pressed", isOn ? "true" : "false");
        target.classList.remove("is-burst");
        if (isOn) {
          void target.offsetWidth;
          target.classList.add("is-burst");
          if (!state.wishlist.includes(id)) state.wishlist.push(id);
          showToast("Đã lưu vào danh sách yêu thích ♥");
        } else {
          state.wishlist = state.wishlist.filter((x) => x !== id);
          showToast("Đã bỏ khỏi danh sách yêu thích.");
        }
        saveWishlist();
        return;
      }

      if (action === "swatch") {
        e.stopPropagation();
        const color = target.dataset.color;
        if (!color) return;
        state.selectedColors[id] = color;
        const card = target.closest(".product-card");
        if (card) {
          card.querySelectorAll(".card-sw").forEach((sw) => {
            sw.setAttribute("aria-checked", sw.dataset.color === color ? "true" : "false");
          });
          const label = card.querySelector(`[data-color-label="${id}"]`);
          if (label) label.textContent = `· ${color}`;
          const thumb = card.querySelector(".product-thumb");
          if (thumb) {
            thumb.classList.remove("is-bump");
            void thumb.offsetWidth;
            thumb.classList.add("is-bump");
          }
        }
        return;
      }

      if (action === "detail") {
        openProductModal(id);
        return;
      }

      if (action === "quick-add") {
        e.stopPropagation();
        const product = PRODUCTS.find((p) => p.id === id);
        if (product) {
          const pickedColor = state.selectedColors[id] || product.colors[0];
          const cardThumb = target.closest(".product-card")?.querySelector(".product-thumb") || target;
          addToCart(product, pickedColor, product.sizes[0], 1, cardThumb);
          target.classList.add("is-ok");
          clearTimeout(target._okTimer);
          target._okTimer = setTimeout(() => {
            target.classList.remove("is-ok");
          }, 1350);
        }
      }
    };

    [$("productGrid"), $("newArrivalsGrid"), $("topSellingGrid")].forEach((grid) => {
      if (grid) grid.addEventListener("click", handleProductGridClick);
    });

    // Dress Style Bento cards -> filter catalog
    document.querySelectorAll("[data-style-cat]").forEach((card) => {
      card.addEventListener("click", () => {
        setCategory(card.dataset.styleCat);
        $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Reviews carousel arrows
    const reviewsTrack = $("reviewsTrack");
    $("revPrevBtn")?.addEventListener("click", () => {
      reviewsTrack?.scrollBy({ left: -320, behavior: "smooth" });
    });
    $("revNextBtn")?.addEventListener("click", () => {
      reviewsTrack?.scrollBy({ left: 320, behavior: "smooth" });
    });

    // Shop.co Newsletter Form
    $("newsletterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("newsletterEmail")?.value.trim();
      if (!email) return;
      $("newsletterForm").reset();
      showToast(`Đã đăng ký nhận ưu đãi với ${email}!`);
    });

    // Product modal options & add
    $("modalColorOptions").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick-color]");
      if (!btn) return;
      state.modalColor = btn.dataset.pickColor;
      renderModalOptions();
    });

    $("modalSizeOptions").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick-size]");
      if (!btn) return;
      state.modalSize = btn.dataset.pickSize;
      renderModalOptions();
    });

    $("modalQtyMinus").addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        $("modalQtyVal").textContent = state.modalQty;
      }
    });

    $("modalQtyPlus").addEventListener("click", () => {
      state.modalQty += 1;
      $("modalQtyVal").textContent = state.modalQty;
    });

    $("modalAddToCartBtn").addEventListener("click", () => {
      if (!state.modalProduct) return;
      addToCart(state.modalProduct, state.modalColor, state.modalSize, state.modalQty);
      closeAllOverlays();
      openCartDrawer();
    });

    // Cart Drawer
    $("openCartBtn").addEventListener("click", openCartDrawer);
    $("closeCartBtn").addEventListener("click", closeAllOverlays);

    $("cartItems").addEventListener("click", (e) => {
      const dec = e.target.closest("[data-cart-dec]");
      const inc = e.target.closest("[data-cart-inc]");
      const del = e.target.closest("[data-cart-del]");
      if (dec) updateCartQty(dec.dataset.cartDec, -1);
      if (inc) updateCartQty(inc.dataset.cartInc, 1);
      if (del) removeCartItem(del.dataset.cartDel);
    });

    // ====== LUCIAN #413: HEADER PRODUCT DROPDOWN ======
    const ddRoot = $("productDropdown");
    if (ddRoot) {
      const tr = $("productDropdownTrigger");
      const pn = $("productDropdownPanel");
      const hl = $("productDropdownHl");
      const its = Array.from(pn.querySelectorAll(".u413-it"));
      let ddOpen = false;
      let tOpen = 0;
      let tClose = 0;

      const mark = (i) => {
        its.forEach((a, k) => a.classList.toggle("is-on", k === i));
        pn.classList.toggle("is-hl", i >= 0);
        if (i >= 0) hl.style.setProperty("--hy", `${its[i].offsetTop + 6}px`);
      };

      const setDd = (v) => {
        clearTimeout(tOpen);
        clearTimeout(tClose);
        if (v === ddOpen) return;
        ddOpen = v;
        ddRoot.classList.toggle("is-open", v);
        tr.setAttribute("aria-expanded", String(v));
        if (!v) mark(-1);
      };

      [tr, pn].forEach((el) => {
        el.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse") return;
          clearTimeout(tClose);
          if (!ddOpen) tOpen = setTimeout(() => setDd(true), 100);
        });
        el.addEventListener("pointerleave", (e) => {
          if (e.pointerType !== "mouse") return;
          clearTimeout(tOpen);
          if (ddOpen) tClose = setTimeout(() => setDd(false), 220);
        });
      });

      tr.addEventListener("click", (e) => {
        e.stopPropagation();
        setDd(!ddOpen);
      });

      its.forEach((a, i) => {
        a.addEventListener("pointerenter", () => mark(i));
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const cat = a.dataset.dropdownCat;
          if (cat) {
            setCategory(cat);
            $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
          }
          setDd(false);
        });
      });

      pn.addEventListener("pointerleave", () => mark(-1));
      document.addEventListener("pointerdown", (e) => {
        if (ddOpen && !ddRoot.contains(e.target)) setDd(false);
      });
    }

    // ====== LUCIAN #445: COUPON TICKET & STAMP ======
    const couponWidget = $("couponWidget");
    const promoField = $("promoField");
    const promoInput = $("promoInput");
    const promoMsg = $("promoMsg");
    const applyPromoBtn = $("applyPromoBtn");

    $("couponTicket")?.addEventListener("click", () => {
      const code = $("ticketCode")?.textContent.trim();
      if (code && !state.appliedCoupon) {
        promoInput.value = code;
        promoInput.focus();
      }
    });

    promoInput.addEventListener("input", () => {
      const up = promoInput.value.toUpperCase().replace(/\s/g, "");
      if (up !== promoInput.value) promoInput.value = up;
      if (promoField.classList.contains("is-err")) {
        promoField.classList.remove("is-err");
        promoMsg.classList.remove("is-on");
      }
    });

    const handleApplyCoupon = () => {
      if (state.appliedCoupon) {
        state.promoCode = null;
        state.appliedCoupon = null;
        promoInput.value = "";
        promoMsg.classList.remove("is-on");
        promoField.classList.remove("is-err");
        renderCart();
        showToast("Đã gỡ mã giảm giá.");
        return;
      }

      const code = promoInput.value.trim().toUpperCase();
      if (!code) {
        promoInput.focus();
        return;
      }

      const failCoupon = (message) => {
        state.promoCode = null;
        state.appliedCoupon = null;
        renderCart();
        promoMsg.textContent = message;
        promoMsg.classList.add("is-on");
        promoField.classList.add("is-err");
        promoField.classList.remove("is-shake");
        void promoField.offsetWidth;
        promoField.classList.add("is-shake");
      };

      applyPromoBtn.innerHTML = '<i aria-hidden="true"></i>';
      setTimeout(() => {
        const coupon = state.couponsMap[code];
        if (!coupon || !coupon.active) {
          failCoupon(`Mã "${code}" không tồn tại hoặc đã bị tắt.`);
          return;
        }
        if (coupon.expiresAt) {
          const today = new Date().toISOString().slice(0, 10);
          if (today > coupon.expiresAt) {
            failCoupon(`Mã "${code}" đã hết hạn (${coupon.expiresAt}).`);
            return;
          }
        }
        const { subtotal, storeDiscount } = getCartTotals();
        const baseAmount = Math.max(0, subtotal - storeDiscount);
        if (coupon.minOrder > 0 && baseAmount < coupon.minOrder) {
          failCoupon(`Đơn tối thiểu ${formatVND(coupon.minOrder)} mới dùng được mã này.`);
          return;
        }

        promoMsg.classList.remove("is-on");
        promoField.classList.remove("is-err");
        state.promoCode = code;
        state.appliedCoupon = coupon;
        renderCart();
        if (couponWidget) {
          couponWidget.classList.remove("is-thud");
          void couponWidget.offsetWidth;
          couponWidget.classList.add("is-thud");
        }
        const desc = coupon.type === "fixed" ? `-${formatVND(coupon.value)}` : `-${coupon.value}%`;
        showToast(`Áp dụng mã ${code} thành công (${desc})!`);
      }, 320);
    };

    applyPromoBtn.addEventListener("click", handleApplyCoupon);
    promoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleApplyCoupon();
      }
    });

    $("checkoutBtn").addEventListener("click", openCheckoutModal);

    // Close modals & backdrop
    $("backdrop").addEventListener("click", closeAllOverlays);
    $("closeProductModal").addEventListener("click", closeAllOverlays);
    $("closeAuthModal").addEventListener("click", closeAllOverlays);
    $("closeCheckoutModal").addEventListener("click", closeAllOverlays);
    $("closeOrdersModal").addEventListener("click", closeAllOverlays);
    $("closeVietqrModal").addEventListener("click", closeAllOverlays);

    // Google Login button
    $("googleLoginBtn").addEventListener("click", handleGoogleLogin);

    // VietQR modal buttons
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = $(btn.dataset.copyTarget);
        if (el) copyText(el.textContent.trim(), "thông tin chuyển khoản");
      });
    });

    $("copyAmountBtn").addEventListener("click", () => {
      const raw = $("qrAmount").dataset.rawAmount || "";
      copyText(raw, "số tiền");
    });

    $("vietqrLaterBtn").addEventListener("click", () => {
      showToast("Đơn hàng đã được lưu. Bạn có thể mở lại mã QR trong mục Đơn hàng của tôi.");
      openOrdersModal();
    });

    $("vietqrDoneBtn").addEventListener("click", () => {
      openOrdersModal();
    });

    $("vietqrConfirmBtn").addEventListener("click", async () => {
      const orders = getOrders();
      const target = orders.find((o) => o.id === state.activeQrOrderId);
      if (target) {
        target.status = "Chờ xác nhận thanh toán";
        saveOrders(orders);
      }
      await updateOrderStatusInCloud(state.activeQrOrderId, "Chờ xác nhận thanh toán");
      showToast(`Đã ghi nhận chuyển khoản cho đơn #${state.activeQrOrderId}!`);
      openOrdersModal();
    });

    // Reopen QR from orders list
    $("ordersList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-reopen-qr]");
      if (!btn) return;
      const order = getOrders().find((o) => o.id === btn.dataset.reopenQr);
      if (order) openVietQRModal(order);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    document.addEventListener("click", () => {
      const menuRoot = $("userMenuRoot");
      if (menuRoot && menuRoot.classList.contains("is-open")) {
        menuRoot.classList.remove("is-open");
        $("userMenuToggle")?.setAttribute("aria-expanded", "false");
      }
    });

    // Auth Tabs
    document.querySelectorAll(".auth-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => switchAuthTab(tabBtn.dataset.authTab));
    });

    // ====== LUCIAN #403: EMAIL LOGIN FORM ======
    const loginForm = $("loginForm");
    const loginEmailField = $("loginEmailField");
    const loginPassField = $("loginPassField");
    const loginEmailIn = $("loginEmail");
    const loginPassIn = $("loginPassword");
    const loginEyeBtn = $("toggleLoginEye");
    const loginGoBtn = $("loginSubmitBtn");
    const loginMsgEl = $("loginError");

    const syncLoginLabels = () => {
      [
        [loginEmailField, loginEmailIn],
        [loginPassField, loginPassIn],
      ].forEach(([field, input]) => {
        if (!field || !input) return;
        field.classList.toggle("is-up", field.classList.contains("is-f") || !!input.value);
      });
    };

    [
      [loginEmailField, loginEmailIn],
      [loginPassField, loginPassIn],
    ].forEach(([field, input]) => {
      if (!field || !input) return;
      input.addEventListener("focus", () => {
        field.classList.add("is-f");
        syncLoginLabels();
      });
      input.addEventListener("blur", () => {
        field.classList.remove("is-f");
        syncLoginLabels();
      });
      input.addEventListener("input", () => {
        if (field.classList.contains("is-err")) {
          field.classList.remove("is-err");
          loginMsgEl.classList.remove("is-on");
          input.removeAttribute("aria-invalid");
        }
        syncLoginLabels();
      });
    });

    if (loginEyeBtn) {
      loginEyeBtn.addEventListener("click", () => {
        const show = loginEyeBtn.getAttribute("aria-pressed") !== "true";
        loginEyeBtn.setAttribute("aria-pressed", String(show));
        loginPassIn.type = show ? "text" : "password";
        updateHuddleMood();
      });
    }

    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (loginGoBtn.classList.contains("is-busy") || loginGoBtn.classList.contains("is-ok")) return;

      loginEmailField?.classList.remove("is-f");
      loginPassField?.classList.remove("is-f");
      syncLoginLabels();

      const email = loginEmailIn.value.trim().toLowerCase();
      const password = loginPassIn.value;

      const failLogin = (isPassErr, message) => {
        const targetField = isPassErr ? loginPassField : loginEmailField;
        const targetIn = isPassErr ? loginPassIn : loginEmailIn;
        targetField.classList.remove("is-shake");
        void targetField.offsetWidth;
        targetField.classList.add("is-err", "is-shake");
        targetIn.setAttribute("aria-invalid", "true");
        loginMsgEl.textContent = message;
        loginMsgEl.classList.add("is-on");
        setHuddleMood("error");
        targetIn.focus({ preventScroll: true });
      };

      if (!/\S+@\S+\.\S+/.test(email)) {
        failLogin(false, "Vui lòng nhập đúng định dạng email.");
        return;
      }
      if (!password) {
        failLogin(true, "Vui lòng nhập mật khẩu.");
        return;
      }
      if (!firebaseAuth) {
        failLogin(false, "Chưa kết nối được Firebase Auth. Vui lòng tải lại trang.");
        return;
      }

      loginGoBtn.classList.add("is-busy");
      loginGoBtn.setAttribute("aria-busy", "true");

      try {
        const cred = await firebaseAuth.signInWithEmailAndPassword(email, password);
        const fbUser = cred.user;
        await syncUserProfileToCloud(fbUser, "email");

        const displayName = fbUser.displayName || email.split("@")[0];
        saveSession({
          id: fbUser.uid,
          name: displayName,
          email: fbUser.email || email,
          photoURL: fbUser.photoURL || "",
          provider: "email",
        });
        renderAuthArea();

        loginGoBtn.classList.remove("is-busy");
        loginGoBtn.removeAttribute("aria-busy");
        loginMsgEl.classList.remove("is-on");
        loginGoBtn.classList.add("is-ok");
        setHuddleMood("happy");
        showToast(`Xin chào, ${displayName}!`);

        setTimeout(() => {
          loginGoBtn.classList.remove("is-ok");
          loginForm.reset();
          loginPassIn.type = "password";
          loginEyeBtn?.setAttribute("aria-pressed", "false");
          syncLoginLabels();

          if (state.pendingCheckoutAfterLogin) {
            state.pendingCheckoutAfterLogin = false;
            openCheckoutModal();
          } else {
            closeAllOverlays();
          }
        }, 850);
      } catch (err) {
        loginGoBtn.classList.remove("is-busy");
        loginGoBtn.removeAttribute("aria-busy");
        let msg = "Email hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.";
        if (err?.code === "auth/operation-not-allowed") {
          msg = "Chưa bật đăng nhập Email/Password trong Firebase Authentication.";
        } else if (err?.code === "auth/too-many-requests") {
          msg = "Thử sai quá nhiều lần. Vui lòng đợi một lát rồi thử lại.";
        }
        failLogin(true, msg);
      }
    });

    // ====== LUCIAN #428: CONTACT FORM (ENVELOPE FOLD & FLY) ======
    const contactRoot = $("contactWidget");
    if (contactRoot) {
      const cd = contactRoot.querySelector(".u428-cd");
      const fm = $("contactForm");
      const go = $("contactSubmitBtn");
      const er = $("contactError");
      const nm = $("contactName");
      const em = $("contactEmail");
      const tx = $("contactMsg");
      const again = $("contactAgainBtn");
      const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let timers = [];
      let busy = false;

      const later = (fn, ms) => {
        timers.push(setTimeout(() => { if (contactRoot.isConnected) fn(); }, rm ? 0 : ms));
      };

      if (state.user) {
        if (!nm.value) nm.value = state.user.name || "";
        if (!em.value) em.value = state.user.email || "";
      }

      [nm, em, tx].forEach((el) => {
        el.addEventListener("input", () => {
          if (el.getAttribute("aria-invalid")) {
            el.removeAttribute("aria-invalid");
            if (!contactRoot.querySelector("[aria-invalid]")) er.textContent = "";
          }
        });
      });

      fm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (busy) return;
        const bad = [];
        if (!nm.value.trim()) bad.push(nm);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) bad.push(em);
        if (tx.value.trim().length < 2) bad.push(tx);
        [nm, em, tx].forEach((el) => {
          if (bad.includes(el)) el.setAttribute("aria-invalid", "true");
          else el.removeAttribute("aria-invalid");
        });

        if (bad.length) {
          er.textContent = "Vui lòng điền đủ họ tên, email hợp lệ và nội dung.";
          cd.classList.remove("is-bad");
          void cd.offsetWidth;
          cd.classList.add("is-bad");
          bad[0].focus({ preventScroll: true });
          return;
        }

        er.textContent = "";
        busy = true;
        go.setAttribute("aria-busy", "true");

        if (firebaseDb) {
          firebaseDb
            .collection("messages")
            .add({
              name: nm.value.trim(),
              email: em.value.trim(),
              message: tx.value.trim(),
              createdAt: new Date().toLocaleString("vi-VN"),
              createdAtMs: Date.now(),
            })
            .catch((err) => console.warn("Save contact message warning:", err));
        }

        later(() => {
          cd.style.width = cd.offsetWidth + "px";
          cd.style.height = cd.offsetHeight + "px";
          void cd.offsetWidth;
          cd.classList.add("is-fold");
          fm.inert = true;
        }, 420);

        later(() => {
          cd.classList.add("is-fly");
        }, 1850);

        later(() => {
          contactRoot.classList.add("is-sent");
          again.tabIndex = 0;
          again.focus({ preventScroll: true });
          showToast("Đã gửi tin nhắn hỗ trợ thành công!");
        }, 2480);
      });

      again.addEventListener("click", () => {
        timers.forEach(clearTimeout);
        timers = [];
        contactRoot.classList.remove("is-sent");
        cd.classList.remove("is-fold", "is-fly", "is-bad");
        cd.style.width = "";
        cd.style.height = "";
        go.removeAttribute("aria-busy");
        fm.reset();
        fm.inert = false;
        busy = false;
        again.tabIndex = -1;
        nm.focus({ preventScroll: true });
      });
    }

    // Register Submit (Firebase Auth Email/Password + Firestore users profile)
    $("registerForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("regName").value.trim();
      const email = $("regEmail").value.trim().toLowerCase();
      const password = $("regPassword").value;
      const errEl = $("registerError");
      errEl.classList.add("hidden");

      if (name.length < 2) {
        errEl.textContent = "Vui lòng nhập họ tên hợp lệ.";
        errEl.classList.remove("hidden");
        return;
      }
      if (password.length < 6) {
        errEl.textContent = "Mật khẩu cần ít nhất 6 ký tự.";
        errEl.classList.remove("hidden");
        return;
      }
      if (!firebaseAuth) {
        errEl.textContent = "Chưa kết nối được Firebase Auth. Vui lòng tải lại trang.";
        errEl.classList.remove("hidden");
        return;
      }

      const submitBtn = $("registerForm").querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const cred = await firebaseAuth.createUserWithEmailAndPassword(email, password);
        const fbUser = cred.user;
        await fbUser.updateProfile({ displayName: name });
        await syncUserProfileToCloud(fbUser, "email", name);

        saveSession({
          id: fbUser.uid,
          name,
          email: fbUser.email || email,
          photoURL: "",
          provider: "email",
        });
        renderAuthArea();
        $("registerForm").reset();
        setHuddleMood("happy");
        showToast(`Đăng ký thành công! Chào mừng ${name}.`);

        if (state.pendingCheckoutAfterLogin) {
          state.pendingCheckoutAfterLogin = false;
          openCheckoutModal();
        } else {
          closeAllOverlays();
        }
      } catch (err) {
        let msg = "Đăng ký thất bại: " + (err?.message || "Lỗi không xác định");
        if (err?.code === "auth/email-already-in-use") {
          msg = "Email này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập.";
        } else if (err?.code === "auth/invalid-email") {
          msg = "Định dạng email không hợp lệ.";
        } else if (err?.code === "auth/operation-not-allowed") {
          msg = "Chưa bật phương thức Email/Password trong Firebase Authentication.";
        }
        errEl.textContent = msg;
        errEl.classList.remove("hidden");
        setHuddleMood("error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    // Checkout Submit
    $("checkoutForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const addrPicked = $("addressPickedText")?.textContent.trim() || "";
      const addrDetail = $("shipAddressDetail")?.value.trim() || "";
      const addrSearch = $("shipAddressSearch")?.value.trim() || "";
      const fullAddress = addrPicked
        ? (addrDetail ? `${addrDetail}, ${addrPicked}` : addrPicked)
        : addrSearch;

      if (fullAddress.length < 4) {
        showToast("Vui lòng nhập hoặc chọn địa chỉ giao hàng.");
        $("shipAddressSearch")?.focus();
        return;
      }

      const { total } = getCartTotals();
      const paymentMethod = $("shipPayment").value;
      const newOrder = {
        id: "DH" + String(Date.now()).slice(-6),
        userEmail: state.user.email,
        userUid: firebaseAuth?.currentUser?.uid || null,
        recipient: $("shipName").value.trim(),
        phone: $("shipPhone").value.trim(),
        address: fullAddress,
        payment: paymentMethod,
        items: [...state.cart],
        total,
        status: paymentMethod === "VietQR" ? "Chờ thanh toán" : "Đã xác nhận",
        createdAt: new Date().toLocaleString("vi-VN"),
        createdAtMs: Date.now(),
      };

      const orders = getOrders();
      orders.unshift(newOrder);
      saveOrders(orders);
      await saveOrderToCloud(newOrder);

      state.cart = [];
      state.promoCode = null;
      state.appliedCoupon = null;
      saveCart();
      renderCart();
      $("checkoutForm").reset();

      if (paymentMethod === "VietQR") {
        showToast(`Đã tạo đơn #${newOrder.id}. Vui lòng quét mã VietQR để thanh toán.`);
        openVietQRModal(newOrder);
      } else {
        showToast(`Đặt hàng thành công! Mã đơn #${newOrder.id}`);
        openOrdersModal();
      }
    });
  }

  // ====== HUDDLE CHARACTERS (WATCH THEM LOOK AWAY) ======
  const HUDDLE_CAPTIONS = {
    idle: "Nhập mật khẩu thử xem tụi mình làm gì nhé",
    nosy: "Ồ, đang gõ email kìa… ngó xíu thôi!",
    shy: "Đang nhập mật khẩu rồi, nhắm mắt lại liền!",
    exposed: "Á hiện mật khẩu kìa! Quay đi không nhìn trộm đâu!",
    error: "Úi, sai email hoặc mật khẩu rồi bạn ơi!",
    happy: "Đăng nhập thành công! Chào mừng bạn quay lại!",
  };

  function setHuddleMood(mood) {
    const stage = $("huddleStage");
    const cap = $("huddleCaption");
    if (!stage) return;
    stage.dataset.mood = mood;
    if (cap && HUDDLE_CAPTIONS[mood]) {
      cap.textContent = HUDDLE_CAPTIONS[mood];
    }
    if (mood !== "idle") {
      stage.querySelectorAll(".pupil, .pupil-solo").forEach((p) => {
        p.style.transform = "";
      });
    }
  }

  function updateHuddleMood() {
    const loginEmail = $("loginEmail");
    const loginPass = $("loginPassword");
    const regName = $("regName");
    const regEmail = $("regEmail");
    const regPass = $("regPassword");
    const active = document.activeElement;

    const passRevealed = loginPass && loginPass.type === "text" && loginPass.value.length > 0;
    if (passRevealed) {
      setHuddleMood("exposed");
      return;
    }
    if (active === loginPass || active === regPass) {
      setHuddleMood("shy");
      return;
    }
    if (active === loginEmail || active === regEmail || active === regName) {
      setHuddleMood("nosy");
      return;
    }
    setHuddleMood("idle");
  }

  function initHuddleCharacters() {
    const stage = $("huddleStage");
    const authModal = $("authModal");
    if (!stage || !authModal) return;

    const trackedInputs = [
      $("loginEmail"),
      $("loginPassword"),
      $("regName"),
      $("regEmail"),
      $("regPassword"),
    ].filter(Boolean);

    trackedInputs.forEach((inp) => {
      inp.addEventListener("focus", updateHuddleMood);
      inp.addEventListener("input", updateHuddleMood);
      inp.addEventListener("blur", () => setTimeout(updateHuddleMood, 80));
    });

    // Smooth eye tracking toward mouse pointer while in idle mood
    const pupils = stage.querySelectorAll(".pupil, .pupil-solo");
    authModal.addEventListener("pointermove", (e) => {
      if (stage.dataset.mood !== "idle") return;
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.55;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 220);
      const ox = Math.cos(angle) * 3.2 * dist;
      const oy = Math.sin(angle) * 2.4 * dist;
      pupils.forEach((p) => {
        p.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px)`;
      });
    });
  }

  // ====== LUCIAN #219: CIRCULAR-REVEAL DARK MODE ======
  function initThemeToggle() {
    const btn = $("themeToggleBtn");
    const root = document.documentElement;
    const saved = localStorage.getItem("dinhstore_theme_v1");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }

    const syncBtn = () => {
      if (!btn) return;
      const isDark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Chuyển chế độ sáng" : "Chuyển chế độ tối");
    };
    syncBtn();

    if (!btn) return;
    btn.addEventListener("click", () => {
      const rect = btn.getBoundingClientRect();
      root.style.setProperty("--theme-x", `${Math.round(rect.left + rect.width / 2)}px`);
      root.style.setProperty("--theme-y", `${Math.round(rect.top + rect.height / 2)}px`);

      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      const apply = () => {
        root.setAttribute("data-theme", next);
        localStorage.setItem("dinhstore_theme_v1", next);
        syncBtn();
      };

      const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!rm && typeof document.startViewTransition === "function") {
        document.startViewTransition(apply);
      } else {
        apply();
      }
    });
  }

  // ====== LUCIAN #216: STAGGERED HERO ENTRANCE ======
  function initStaggeredHero() {
    const hero = $("heroSection");
    const titleEl = $("heroStaggerTitle");
    if (!hero || !titleEl) return;

    const lines = [
      { words: ["TÌM", "TRANG", "PHỤC"], italic: false },
      { words: ["HỢP", "PHONG", "CÁCH"], italic: false },
      { words: ["CỦA", "BẠN"], italic: false },
    ];
    titleEl.innerHTML = "";
    let delay = 200;
    lines.forEach((line) => {
      const ln = document.createElement("span");
      ln.className = "u216-ln";
      line.words.forEach((w, idx) => {
        const box = document.createElement("span");
        box.className = "u216-w";
        const inner = document.createElement(line.italic ? "em" : "span");
        inner.textContent = w;
        inner.style.setProperty("--d", delay);
        delay += 65;
        box.appendChild(inner);
        ln.appendChild(box);
        if (idx < line.words.length - 1) ln.appendChild(document.createTextNode(" "));
      });
      titleEl.appendChild(ln);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        hero.classList.add("is-in");
      });
    });
  }

  // ====== LUCIAN #298: TEAR-OFF DISCOUNT COUPON ======
  function syncTearVoucherData() {
    const activeCoupon = Object.values(state.couponsMap).find((c) => c && c.active);
    if (!activeCoupon) return;
    const big = $("tearCouponBig");
    const sub = $("tearCouponSub");
    const codeEl = $("tearCouponCode");
    if (big) {
      big.innerHTML =
        activeCoupon.type === "fixed"
          ? `${Math.round(activeCoupon.value / 1000)}K<em>OFF</em>`
          : `${activeCoupon.value}%<em>OFF</em>`;
    }
    if (sub) {
      const minText =
        activeCoupon.minOrder > 0
          ? `Cho đơn từ ${formatVND(activeCoupon.minOrder)}`
          : "Áp dụng cho mọi đơn hàng";
      const maxText =
        activeCoupon.maxDiscount > 0 ? ` · tối đa ${formatVND(activeCoupon.maxDiscount)}` : "";
      sub.textContent = `${minText}${maxText}`;
    }
    if (codeEl) codeEl.textContent = activeCoupon.code;
  }

  function initTearVoucher() {
    const widget = $("tearVoucherWidget");
    const getBtn = $("tearGetBtn");
    const copyBtn = $("tearCopyBtn");
    const reveal = $("tearCouponReveal");
    const timerEl = $("voucherTimer");
    if (!widget || !getBtn || !copyBtn) return;

    syncTearVoucherData();

    let left = 5 * 3600 + 12 * 60 + 40;
    const pad = (n) => (n < 10 ? "0" : "") + n;
    const tick = () => {
      if (!timerEl) return;
      timerEl.textContent = `${pad(Math.floor(left / 3600))}:${pad(Math.floor((left % 3600) / 60))}:${pad(
        left % 60
      )}`;
      left = left > 0 ? left - 1 : 5 * 3600;
    };
    tick();
    setInterval(tick, 1000);

    getBtn.addEventListener("click", () => {
      widget.classList.add("is-got");
      reveal?.setAttribute("aria-hidden", "false");
      copyBtn.tabIndex = 0;
      getBtn.tabIndex = -1;
      const code = $("tearCouponCode")?.textContent.trim();
      if (code && $("promoInput")) {
        $("promoInput").value = code;
      }
      showToast(`Đã xé vé! Mã "${code}" sẵn sàng sử dụng trong giỏ hàng.`);
    });

    copyBtn.addEventListener("click", () => {
      const code = $("tearCouponCode")?.textContent.trim() || "GIAM10";
      if ($("promoInput")) $("promoInput").value = code;
      copyText(code, `mã ${code}`);
      const span = copyBtn.querySelector("span");
      if (span) span.textContent = "Đã chép";
      const svg = copyBtn.querySelector("svg");
      if (svg) {
        svg.innerHTML =
          '<path d="M2.5 6.5l2.3 2.3L9.5 3.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
      }
    });
  }

  // ====== LUCIAN #304: SEARCH-TO-FILL SHIPPING ADDRESS ======
  function initAddressPicker() {
    const box = $("addressPicker");
    const q = $("shipAddressSearch");
    const rs = $("addressResults");
    const zp = $("addressZip");
    const at = $("addressPickedText");
    const ad = $("addressPickedPill");
    const dt = $("shipAddressDetail");
    if (!box || !q || !rs) return;

    const VN_ADDRESSES = [
      ["100000", "Quận Cầu Giấy, TP. Hà Nội", "Xuân Thủy · Dịch Vọng · Trung Hòa"],
      ["100000", "Quận Đống Đa, TP. Hà Nội", "Tây Sơn · Chùa Bộc · Thái Hà"],
      ["100000", "Quận Hoàn Kiếm, TP. Hà Nội", "Hàng Bài · Tràng Tiền · Phố Huế"],
      ["100000", "Quận Thanh Xuân, TP. Hà Nội", "Nguyễn Trãi · Lê Văn Lương · Khuất Duy Tiến"],
      ["100000", "Quận Hai Bà Trưng, TP. Hà Nội", "Bạch Mai · Minh Khai · Times City"],
      ["100000", "Quận Nam Từ Liêm, TP. Hà Nội", "Mỹ Đình · Mễ Trì · Vinhomes Smart City"],
      ["700000", "Quận 1, TP. Hồ Chí Minh", "Nguyễn Huệ · Lê Lợi · Bến Nghé"],
      ["700000", "Quận 3, TP. Hồ Chí Minh", "Võ Văn Tần · Cách Mạng Tháng 8 · Nam Kỳ Khởi Nghĩa"],
      ["700000", "Quận Bình Thạnh, TP. Hồ Chí Minh", "Điện Biên Phủ · Landmark 81 · Xô Viết Nghệ Tĩnh"],
      ["700000", "TP. Thủ Đức, TP. Hồ Chí Minh", "Thảo Điền · Võ Văn Ngân · Vinhomes Grand Park"],
      ["700000", "Quận 7, TP. Hồ Chí Minh", "Nguyễn Thị Thập · Phú Mỹ Hưng · Crescent Mall"],
      ["550000", "Quận Hải Châu, TP. Đà Nẵng", "Bạch Đằng · Nguyễn Văn Linh · Lê Duẩn"],
      ["550000", "Quận Sơn Trà, TP. Đà Nẵng", "Võ Nguyên Giáp · Phạm Văn Đồng"],
      ["180000", "Quận Ngô Quyền, TP. Hải Phòng", "Lạch Tray · Lê Hồng Phong"],
      ["900000", "Quận Ninh Kiều, TP. Cần Thơ", "Đường 30/4 · Đại lộ Hòa Bình"],
      ["820000", "TP. Thủ Dầu Một, Bình Dương", "Đại lộ Bình Dương · Phú Cường"],
      ["530000", "TP. Huế, Thừa Thiên Huế", "Lê Lợi · Hùng Vương"],
      ["650000", "TP. Nha Trang, Khánh Hòa", "Trần Phú · Lê Thánh Tôn"],
    ];

    const appendHighlighted = (parent, text, query) => {
      const idx = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
      if (idx < 0) {
        parent.appendChild(document.createTextNode(text));
        return;
      }
      parent.appendChild(document.createTextNode(text.slice(0, idx)));
      const b = document.createElement("b");
      b.textContent = text.slice(idx, idx + query.length);
      parent.appendChild(b);
      parent.appendChild(document.createTextNode(text.slice(idx + query.length)));
    };

    const pick = (item) => {
      box.classList.remove("is-list");
      zp.textContent = item[0];
      at.textContent = item[1];
      ad.style.animation = "none";
      void ad.offsetWidth;
      ad.style.animation = "";
      box.classList.add("is-pick");
      q.value = item[1];
      setTimeout(() => dt?.focus({ preventScroll: true }), 200);
    };

    q.addEventListener("input", () => {
      const k = q.value.trim();
      rs.innerHTML = "";
      if (k.length < 2) {
        box.classList.remove("is-list");
        return;
      }
      const hits = VN_ADDRESSES.filter((a) => (a[0] + " " + a[1] + " " + a[2]).toLowerCase().includes(k.toLowerCase()));
      const header = document.createElement("small");
      header.textContent = hits.length
        ? `${hits.length} gợi ý khu vực (hoặc gõ tiếp địa chỉ tùy ý)`
        : "Không có gợi ý sẵn — bạn cứ nhập thẳng địa chỉ đầy đủ bên trên";
      rs.appendChild(header);

      hits.slice(0, 6).forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "u304-r";
        btn.setAttribute("role", "option");
        const em = document.createElement("em");
        em.textContent = item[0];
        btn.appendChild(em);
        appendHighlighted(btn, item[1], k);
        const sp = document.createElement("span");
        appendHighlighted(sp, item[2], k);
        btn.appendChild(sp);
        btn.addEventListener("click", () => pick(item));
        rs.appendChild(btn);
      });
      box.classList.add("is-list");
    });

    document.addEventListener("pointerdown", (e) => {
      if (!box.contains(e.target)) box.classList.remove("is-list");
    });
  }

  // ====== UNIFIED SCROLL-REVEAL ======
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // ====== INIT ======
  function init() {
    initThemeToggle();
    getUsers(); // ensure demo account exists
    loadSession();
    initFirebaseAuth();
    loadStorePromosFromCloud();
    loadCart();
    loadWishlist();
    renderAuthArea();
    renderShopcoShowcases();
    renderProducts();
    renderCart();
    bindEvents();
    initHuddleCharacters();
    initStaggeredHero();
    initTearVoucher();
    initAddressPicker();
    initScrollReveal();
  }

  init();
})();
