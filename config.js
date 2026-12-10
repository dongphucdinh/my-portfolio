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
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_FIREBASE_APP_ID",
  },

  // Thông tin nhận chuyển khoản VietQR (https://vietqr.io)
  // Mã ngân hàng phổ biến: MB, VCB, TCB, ACB, BIDV, VTB (VietinBank), TPB, VPB, VIB, SHB, MBBank...
  vietqr: {
    bankId: "MB",
    bankName: "MB Bank (Ngân hàng Quân Đội)",
    accountNo: "0901234567",
    accountName: "DINH PHUC DONG",
    template: "compact2",
    isDemoPlaceholder: true, // Đổi thành false sau khi bạn điền số tài khoản thật
  },
};
