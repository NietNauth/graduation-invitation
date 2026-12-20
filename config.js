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
    major: "Ngành Hệ thống Thông tin",
    school: "Trường Đại học Công nghệ Giao thông Vận tải",
    cohort: "K73"
  },

  event: {
    // Giờ Việt Nam. Định dạng: NĂM-THÁNG-NGÀYTgiờ:phút:giây+07:00
    start: "2026-12-26T09:30:00+07:00",
    end:   "2026-12-26T12:00:00+07:00",          // giờ kết thúc ước chừng (dùng cho vé + lịch)
    venue: "Hội trường lớn – ĐH Công nghệ GTVT",
    address: "54 Triều Khúc, Thanh Xuân, Hà Nội",
    // Link Google Maps của địa điểm (nút "Chỉ đường" + bản đồ trên trang). Để "" sẽ tự tìm theo địa chỉ.
    mapUrl: "https://www.google.com/maps/place/Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+C%C3%B4ng+ngh%E1%BB%87+Giao+th%C3%B4ng+V%E1%BA%ADn+t%E1%BA%A3i/@20.9848401,105.7961635,17z/data=!3m1!4b1!4m6!3m5!1s0x3135acc6bdc7f95f:0x58ffc66343a45247!8m2!3d20.9848351!4d105.7987384!16s%2Fg%2F1pznmrlzr",
    dressCode: "",                               // để "" = ẩn mục Dress code

    seat: ""                                     // dòng "Ghế" trên vé; để "" = không in dòng này
  },

  // Các "chương" của bộ phim
  chapters: [
    {
      label: "CHAPTER I",
      title: "The Beginning",
      text: "Mọi hành trình đều bắt đầu từ một ngày bình thường."
    },
    {
      label: "CHAPTER II",
      title: "The Journey",
      text: "Bốn năm, thật nhiều câu chuyện và những phiên bản khác nhau của chính mình."
    },
    {
      label: "CHAPTER III",
      title: "The Finale",
      text: "Một hành trình khép lại. Một chương mới bắt đầu."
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
    "1tglutmvpq0",
    "njhbzrcs4v",
    "1jn2wa7kjkr",
    "87wi2s2w8t",
    "yxct33txou",
    "1yxypwax3ss",
    "h7vrkmdbwj",
    "4z9vfq6oj3",
    "1vl83pmhdu7",
    "xzjc0zjm1z",
    "ft3iwesas3",
    "26jj493lmmq",
    "nhmwttxnxk",
    "b19h1q62b1",
    "inlnohs59t",
    "2cncxlb9k24",
    "1x5r0lmb50b",
    "h3c7gfbqiz",
    "1nfnpuvvwl2",
    "7fjhaeczam",
    "17a0qfr9sj1",
    "d42khv4ntq",
    "1w51uc2naho",
    "155gaasoh1q",
    "ob6edllpbi",
  ],

  // Danh đề cuối phim
  credits: [
    ["Diễn viên chính", "Đỗ Tiến Thuận"],
    ["Nhiếp ảnh", "Nguyễn Hoàng Tuấn aka em David"], // dấu cách trong tên là loại không xuống dòng, để tên không bị ngắt giữa chừng
    ["Bối cảnh", "UTT · 2022 – 2026"],
    ["Khách mời đặc biệt", "{guest}"]            // {guest} = tên người được mời
  ],

  // Nhạc nền: bỏ file mp3 vào thư mục /music rồi điền, vd "music/theme.mp3"
  // Đang dùng: "Lasting Hope" – Kevin MacLeod, giấy phép CC BY 4.0 (miễn phí, chỉ cần ghi tên tác giả)
  music: "music/lasting-hope.mp3",

  // Dòng chữ nhỏ cuối trang ghi tên tác giả nhạc. Giấy phép CC BY 4.0 của bài này BẮT BUỘC có dòng này.
  // Đổi sang nhạc không cần ghi tên (public domain / CC0) thì để "".
  // Lúc nhạc bắt đầu (to dần lên rồi phát tiếp tới hết trang):
  //   "gallery" = khi khách cuộn tới phần "Hậu trường"
  //   "opening" = ngay sau tiếng "boom" mở màn
  musicStart: "gallery",

  // Tiếng máy chiếu phim + "boom" khi bấm ▶ Bắt đầu (false = tắt)
  soundEffects: true,

  // Ảnh chớp nhanh phía sau chữ lúc mở màn, chạy lần lượt theo thứ tự dưới đây (để [] = tắt).
  // Dùng ảnh nhỏ (~1000px, ~30KB) trong images/mo-man/ để tải kịp trước khi khách bấm ▶.
  openingReel: [
    "images/mo-man/01_DAJ_8163.jpg",
    "images/mo-man/02_DAJ_8380.jpg",
    "images/mo-man/03_DAJ_8495.jpg",
    "images/mo-man/04_DAJ_8285.jpg",
    "images/mo-man/05_DAJ_8627.jpg",
    "images/mo-man/06_DAJ_8551.jpg",
    "images/mo-man/07_DAJ_8266.jpg",
    "images/mo-man/08_DAJ_8179.jpg",
    "images/mo-man/09_DAJ_8665.jpg",
    "images/mo-man/10_DAJ_8422.jpg",
    "images/mo-man/11_DAJ_8446.jpg",
    "images/mo-man/12_DAJ_8584.jpg",
    "images/mo-man/13_DAJ_8317.jpg",
    "images/mo-man/14_DAJ_8640.jpg"
  ],

  /* ---------------------------------------------------------
     ẢNH — theo thứ tự xuất hiện trên trang (từ trên xuống)
     Muốn đổi ảnh: bỏ file mới vào thư mục images/ rồi sửa tên ở đây.
     Số DAJ_xxxx là mã ảnh gốc trong bộ ảnh pre.
     --------------------------------------------------------- */
  images: {
    poster:       "images/1-poster-maytinh_DAJ_8179.jpg",      // Ảnh bìa lớn (máy tính) — ảnh ngang
    posterMobile: "images/1-poster-dienthoai_DAJ_8495.jpg",    // Ảnh bìa lớn (điện thoại) — ảnh dọc
    chapter1:     "images/2-chuong1-giang-duong_DAJ_8393.jpg", // Chương I — Giảng đường
    chapter2:     "images/3-chuong2-vong-xoay_DAJ_8266.jpg",   // Chương II — Vòng xoáy
    countdown:    "images/4-dem-nguoc_DAJ_8474.jpg",           // Cạnh đồng hồ đếm ngược — ảnh dọc
    chapter3:     "images/5-chuong3-bau-troi_DAJ_8586.jpg",    // Chương III — Chạm tới bầu trời
    ticket:       "images/6-nen-ve-moi_DAJ_8629.jpg",          // Nền mờ phía sau tấm vé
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
    "images/hau-truong/09_DAJ_8584.jpg",   // sân thượng, thành phố lúc hoàng hôn
    "images/hau-truong/10_DAJ_8627.jpg",   // vòng đèn trần
    "images/hau-truong/11_DAJ_8665.jpg",   // nghiêng mặt nền đỏ
    "images/hau-truong/12_DAJ_8225.jpg",   // đen trắng
    "images/hau-truong/13_DAJ_8317.jpg",   // xoáy sáng
    "images/hau-truong/14_DAJ_8285.jpg",   // đứng giữa vòng xoáy ở khung cửa
    "images/hau-truong/15_DAJ_8179.jpg",   // fisheye, sash bay dài
    "images/hau-truong/16_DAJ_8172.jpg",   // fisheye, đứng cạnh tòa nhà cong
    "images/hau-truong/17_DAJ_8422.jpg",   // hội trường ghế xanh, nhìn từ trên
    "images/hau-truong/18_DAJ_8446.jpg",   // chân dung nhòe đỏ, nhìn thẳng
    "images/hau-truong/19_DAJ_8480.jpg",   // đứng nền tối, sash đỏ nhòe
    "images/hau-truong/20_DAJ_8487.jpg"    // bóng người nhòe, đen trắng
  ]
};
