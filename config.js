/**
 * Cấu hình cho DINH STORE (dongphucdinh.name.vn)
 * 1. Dán cấu hình Firebase Web App vào FIREBASE_CONFIG để bật Đăng nhập bằng Google.
 * 2. Điền thông tin ngân hàng của bạn vào VIETQR_CONFIG để tạo mã QR chuyển khoản thật.
 */
window.DINHSTORE_CONFIG = {
  // Lấy tại: https://console.firebase.google.com/ -> Project Settings -> Your apps (Web)
  // Nhớ bật: Authentication -> Sign-in method -> Google
  // Và thêm domain "dongphucdinh.name.vn" vào Authentication -> Settings -> Authorized domains
  firebase: {
    apiKey: "AIzaSyADKuYWsTD5y1RPa3Da_pWlYZniK5dFSxE",
    authDomain: "dinh-store.firebaseapp.com",
    projectId: "dinh-store",
    storageBucket: "dinh-store.firebasestorage.app",
    messagingSenderId: "775326678291",
    appId: "1:775326678291:web:27feb07f40e7cbbc3b2ee6",
    measurementId: "G-773H7D5H0L",
  },

  // Danh sách email chủ shop được phép truy cập trang quản trị /admin.html
  adminEmails: ["dinhphucdong2006@gmail.com"],

  // Thông tin nhận chuyển khoản VietQR (https://vietqr.io)
  // Mã ngân hàng phổ biến: MB, VCB, TCB, ACB, BIDV, VTB (VietinBank), TPB, VPB, VIB, SHB, MBBank...
  vietqr: {
    bankId: "MB",
    bankName: "MB Bank (Ngân hàng Quân Đội)",
    accountNo: "00080062006",
    accountName: "DINH PHUC DONG",
    template: "compact2",
    isDemoPlaceholder: false,
  },
};
