/* Cấu hình app. Sửa file này một lần trước khi đưa lên máy chủ, mọi nhân viên dùng chung. */
window.APP_CONFIG = {
  /* Địa chỉ Web App của Google Apps Script (xem HUONG-DAN.md, bước 1). Có thể để trống và nhập trong màn hình Cài đặt. */
  endpoint: "",
  /* Mã bí mật, phải trùng với TOKEN trong apps-script/Code.gs */
  token: "",
  /* Danh sách Loại hình điểm bán. Để trống = nhân viên tự gõ. Ví dụ: ["Tạp hóa", "Mini mart", "Wholesaler"] */
  loaiHinh: [],
  /* Ghi vị trí GPS kèm mỗi lần ghé thăm (có thể tắt trong Cài đặt) */
  gps: true
};
