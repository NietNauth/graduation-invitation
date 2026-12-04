/* =========================================================
   THÔNG TIN THIỆP MỜI — chỉ cần sửa file này
   (dòng nào có chữ "SỬA" là thông tin tạm, cần bạn điền lại)
   ========================================================= */
window.INVITE = {
  film: {
    title: "THE GRADUATE",                       // Tên "bộ phim"
    tagline: "Bốn năm. Một khoảnh khắc. Và bạn trong khung hình."
  },

  graduate: {
    name: "Đỗ Tiến Thuận",
    shortName: "Thuận",
    major: "Ngành Công nghệ Thông tin",          // SỬA: ngành của bạn
    school: "Trường Đại học Công nghệ Giao thông Vận tải",
    cohort: "K73"
  },

  event: {
    // Giờ Việt Nam. Định dạng: NĂM-THÁNG-NGÀYTgiờ:phút:giây+07:00
    start: "2026-12-27T08:00:00+07:00",          // SỬA
    end:   "2026-12-27T11:00:00+07:00",          // SỬA
    venue: "Hội trường lớn – ĐH Công nghệ GTVT",  // SỬA
    address: "54 Triều Khúc, Thanh Xuân, Hà Nội", // SỬA nếu lễ ở cơ sở khác
    mapUrl: "",                                  // để "" sẽ tự tạo từ địa chỉ
    dressCode: "Gợi ý: tông đen – trắng – đỏ cho lên hình 😎",
    seat: "Hàng ghế bạn thân"                    // in trên vé mời
  },

  // Các "chương" của bộ phim
  chapters: [
    {
      label: "Chương I",
      title: "Giảng đường",
      text: "Bốn năm ngồi ở những hàng ghế này. Có hôm đến sớm, có hôm điểm danh hộ, có hôm ngủ gật — nhưng hôm nào cũng có bạn."
    },
    {
      label: "Chương II",
      title: "Vòng xoáy",
      text: "Deadline, đồ án, thi lại, chạy KPI môn học… Có lúc tưởng không ra nổi. Rồi cũng ra."
    },
    {
      label: "Chương III",
      title: "Chạm tới bầu trời",
      text: "Và giờ là cảnh cuối. Mình muốn cảnh quay này có bạn."
    }
  ],

  // Xác nhận tham dự: dán link Google Form nếu có (để "" thì chỉ hiện nút nhắn tin)
  rsvp: {
    url: "",
    deadline: ""                                 // vd: "20/12"
  },

  contact: {
    phone: "",                                   // SỬA: số điện thoại → hiện nút Zalo & Gọi
    messenger: ""                                // username Facebook → hiện nút Messenger
  },

  // Danh sách khách được mời (dạng mã, không đọc ra tên được).
  // Chỉ người có tên trong danh sách này mới hiện tên trên vé; ai tự sửa link thành tên khác chỉ thấy "bạn".
  // KHÔNG gõ tay: mở tao-link.html → Tạo link → Copy khối "guests" → thay cả đoạn guests: [...] dưới đây.
  guests: [
    "15sct1fmuv8",
  ],

  // Danh đề cuối phim
  credits: [
    ["Diễn viên chính", "Đỗ Tiến Thuận"],
    ["Nhiếp ảnh", "Tên thợ ảnh"],                // SỬA
    ["Bối cảnh", "UTT · 2022 – 2026"],
    ["Khách mời đặc biệt", "{guest}"]            // {guest} = tên người được mời
  ],

  // Nhạc nền: bỏ file mp3 vào thư mục /music rồi điền, vd "music/theme.mp3"
  // Đang dùng: "Lasting Hope" – Kevin MacLeod, giấy phép CC BY 4.0 (miễn phí, chỉ cần ghi tên tác giả)
  music: "music/lasting-hope.mp3",

  // Dòng chữ nhỏ cuối trang ghi tên tác giả nhạc. Giấy phép CC BY 4.0 của bài này BẮT BUỘC có dòng này.
  // Đổi sang nhạc không cần ghi tên (vd từ Pixabay) thì để "".
  musicCredit: "Nhạc: “Lasting Hope” – Kevin MacLeod (incompetech.com) · CC BY 4.0",

  // Lúc nhạc bắt đầu (to dần lên rồi phát tiếp tới hết trang):
  //   "gallery" = khi khách cuộn tới phần "Hậu trường"
  //   "opening" = ngay sau tiếng "boom" mở màn
  musicStart: "gallery",

  // Tiếng máy chiếu phim + "boom" khi bấm ▶ Bắt đầu (false = tắt)
  soundEffects: true,

  /* ---------------------------------------------------------
     ẢNH — theo thứ tự xuất hiện trên trang (từ trên xuống)
     Muốn đổi ảnh: bỏ file mới vào thư mục images/ rồi sửa tên ở đây.
     Số DAJ_xxxx là mã ảnh gốc trong bộ ảnh pre.
     --------------------------------------------------------- */
  images: {
    poster:       "images/1-poster-maytinh_DAJ_8593.jpg",      // Ảnh bìa lớn (máy tính) — ảnh ngang
    posterMobile: "images/1-poster-dienthoai_DAJ_8647.jpg",    // Ảnh bìa lớn (điện thoại) — ảnh dọc
    chapter1:     "images/2-chuong1-giang-duong_DAJ_8414.jpg", // Chương I — Giảng đường
    chapter2:     "images/3-chuong2-vong-xoay_DAJ_8301.jpg",   // Chương II — Vòng xoáy
    countdown:    "images/4-dem-nguoc_DAJ_8474.jpg",           // Cạnh đồng hồ đếm ngược — ảnh dọc
    chapter3:     "images/5-chuong3-bau-troi_DAJ_8595.jpg",    // Chương III — Chạm tới bầu trời
    ticket:       "images/6-nen-ve-moi_DAJ_8640.jpg",          // Nền mờ phía sau tấm vé
    ending:       "images/7-ket-phim_DAJ_8605.jpg"             // Cảnh kết, chữ chạy cuối phim
    // Ảnh hiện khi gửi link qua Zalo/Messenger: images/anh-xem-truoc-khi-gui-link.jpg (khai báo trong index.html)
  },

  // Dải phim "Hậu trường" — xếp theo đúng thứ tự dưới đây, thêm/bớt thoải mái
  gallery: [
    "images/hau-truong/01_DAJ_8163.jpg",   // góc fisheye, tòa nhà cong
    "images/hau-truong/02_DAJ_8233.jpg",   // tường gỗ
    "images/hau-truong/03_DAJ_8268.jpg",   // chân dung xoáy hồng
    "images/hau-truong/04_DAJ_8329.jpg",   // chân dung bóng đổ
    "images/hau-truong/05_DAJ_8380.jpg",   // ngồi giữa hàng ghế xanh
    "images/hau-truong/06_DAJ_8410.jpg",   // bóng đen ở cửa hội trường
    "images/hau-truong/07_DAJ_8495.jpg",   // chân dung nhòe đỏ
    "images/hau-truong/08_DAJ_8551.jpg",   // chụp từ trên cao xuống
    "images/hau-truong/09_DAJ_8571.jpg",   // dựa thang sắt
    "images/hau-truong/10_DAJ_8584.jpg",   // sân thượng, thành phố lúc hoàng hôn
    "images/hau-truong/11_DAJ_8627.jpg",   // vòng đèn trần
    "images/hau-truong/12_DAJ_8665.jpg",   // nghiêng mặt nền đỏ
    "images/hau-truong/13_DAJ_8225.jpg",   // đen trắng
    "images/hau-truong/14_DAJ_8317.jpg"    // xoáy sáng
  ]
};
