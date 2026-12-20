# 🎬 THE GRADUATE: thiệp mời Lễ Tốt Nghiệp

Trang web tĩnh (HTML/CSS/JS), không cần cài đặt gì.

## Các file

| File | Dùng để |
|---|---|
| `config.js` | **Toàn bộ thông tin thiệp.** Chỉ cần sửa file này (tìm chữ `SỬA`) |
| `index.html` | Trang thiệp |
| `tao-link.html` | Trang tạo link mời riêng cho từng người (chỉ dùng trên máy, không đưa lên GitHub) |
| `xuat-anh.html` | Xuất ảnh PNG tấm vé có tên từng khách (chỉ dùng trên máy, không đưa lên GitHub) |
| `khach-moi.js` | Mã hóa tên khách mời (không cần sửa) |
| `am-thanh.js` | Tiếng máy chiếu + "boom" lúc mở màn (không cần sửa) |
| `images/` | Ảnh đã nén cho web (ảnh gốc không bị đụng tới) |

## Xem thử trên máy

Mở `index.html` bằng Live Server rồi thêm `?to=Tên` vào cuối địa chỉ, ví dụ `index.html?to=Minh Anh`.
Tên phải có trong danh sách `guests` của `config.js` (xem mục **Gửi lời mời**).
Mở trang **không có** `?to=`, hoặc tên không có trong danh sách, sẽ chỉ thấy trang lỗi **404**: người không được mời không xem được thiệp.
(Đây chỉ là chặn trên giao diện; ai rành kỹ thuật vẫn đọc được mã nguồn trang.)

## Đưa lên mạng (miễn phí, khoảng 2 phút)

**Cách nhanh nhất: Netlify Drop**
1. Vào https://app.netlify.com/drop và đăng nhập
2. Kéo cả thư mục `graduation-web` thả vào trang
3. Bạn nhận được một link dạng `https://xxx.netlify.app`, có thể đổi tên trong *Site settings*

**Sau khi có link:** mở `index.html`, thay `https://TEN-TRANG` trong dòng `og:image` bằng link thật
rồi upload lại. Khi đó gửi link qua Zalo/Messenger sẽ hiện ảnh xem trước.

## Gửi lời mời

`tao-link.html` và `xuat-anh.html` nằm trong `.gitignore` nên không bị đưa lên mạng. Mở bằng **Live Server**
trong VS Code (chuột phải file → *Open with Live Server*), luôn cùng một địa chỉ để trình duyệt nhớ danh sách tên.

1. Mở `tao-link.html` bằng Live Server
2. Dán danh sách tên, mỗi dòng một người, rồi bấm **Tạo link**
3. Bấm **Copy khối guests**, mở `config.js` rồi thay **cả đoạn** `guests: [ ... ],` bằng khối vừa copy
4. Lưu `config.js`, tải lại `tao-link.html`: mỗi người phải hiện ✓ *Đã có trong config.js*. Rồi commit + push `config.js`
5. Bấm **Copy tin nhắn** và gửi cho từng người

**Vì sao phải làm bước 3?** Chỉ những tên có trong `guests` mới hiện trên vé. Ai tự sửa `?to=` trong link
thành tên khác thì vé chỉ hiện "bạn". `guests` chỉ chứa mã, không chứa tên, nên người xem `config.js`
không đọc ra được danh sách khách.

**Thêm khách sau này:** giữ nguyên các tên cũ trong ô danh sách (trang tự nhớ trên trình duyệt của bạn),
thêm tên mới, rồi làm lại bước 2 → 4. Khối mới thay thế toàn bộ khối cũ, nên tên nào bị xóa khỏi ô
danh sách thì link của người đó sẽ không còn hiện tên.

**Gửi kèm ảnh vé:** mở `xuat-anh.html` bằng Live Server, gõ tên khách rồi bấm **Tải ảnh PNG**
(ảnh dọc 1640px: ảnh nền + tấm vé có tên khách + địa chỉ). Nếu đã nhập danh sách ở `tao-link.html` trên cùng trình duyệt
thì có thêm nút **Tải tất cả**. Mở file trực tiếp (bấm đúp) sẽ không xuất được, phải qua Live Server.

**Đổi cách gọi một người** (vd "Lan" → "Cô Lan"): đó là một tên mới với một link mới. Link cũ sẽ không hiện tên nữa.

## Âm thanh

Mở trang ra chỉ thấy nút **▶ Bắt đầu** (trình duyệt bắt khách bấm một lần thì mới cho phát tiếng).
Khi khách bấm:

| Giây | Chữ hiện ra | Âm thanh |
|---|---|---|
| 0 | Ảnh bắt đầu chớp nhanh phía sau chữ (mờ, tối) | Máy chiếu phim chạy rè rè (suốt đoạn mở đầu, màn hình chập chờn) |
| 0.7 | "Một bộ phim về" | *vút* nhẹ |
| 1.5 | **Tên bạn** | *đập* trầm + ngân kim loại |
| 3.1 | "Dành riêng cho" | *vút* nhẹ |
| 3.8 | **Tên khách mời** | *chuông* ấm hai nốt |
| 5.0 | Ảnh sáng hơn, chớp dồn dập | Gió rít dâng lên |
| 5.7 | Hai thanh đen mở ra | **BOOM** |

**Nhạc nền** (nếu có) chỉ phát **từ phần "Hậu trường" trở xuống** (Hậu trường → cảnh kết → footer):
- Cuộn tới Hậu trường: nhạc to dần lên
- Cuộn ngược lên trên Hậu trường: nhạc nhỏ dần rồi tắt
- Cuộn xuống lại: nhạc phát tiếp từ chỗ đang dở
Muốn nhạc phát ngay sau tiếng boom thì đặt `musicStart: "opening"` trong `config.js`.

Muốn đổi nhịp thì sửa bảng `SCRIPT` ở phần *Opening* trong `script.js`.

**Ảnh chớp nhanh lúc mở màn:** danh sách `openingReel` trong `config.js`, ảnh nằm trong `images/mo-man/`
(bản nhỏ ~1000px, ~30KB để tải kịp trong lúc khách còn ở nút ▶; ảnh nào chưa tải xong sẽ được bỏ qua).
Muốn đổi ảnh: nén ảnh mới cỡ tương tự, bỏ vào `images/mo-man/` rồi sửa danh sách. Để `openingReel: []` thì tắt.
Máy bật chế độ "giảm chuyển động" sẽ không chớp ảnh.
Mọi tiếng được tạo bằng code trong `am-thanh.js`: không cần file, không lo bản quyền.
Muốn tắt thì đặt `soundEffects: false` trong `config.js`.

**Nhạc đang dùng:** `music/lasting-hope.mp3`, bài *"Lasting Hope"* của Kevin MacLeod (incompetech.com),
giấy phép **CC BY 4.0**: miễn phí, chỉ cần ghi tên tác giả (dòng chữ nhỏ cuối trang, `musicCredit` trong `config.js`, đừng xóa).
Muốn bỏ hẳn dòng đó thì phải đổi sang nhạc public domain (CC0), vd kho FreePD lưu trên archive.org/details/freepd.

**Đổi nhạc khác:** bỏ file mp3 vào thư mục `music/`, sửa `music: "music/ten-file.mp3"` trong `config.js`.
Nếu bài mới có giấy phép bắt buộc ghi tên (vd CC BY) thì điền `musicCredit`, dòng đó sẽ hiện nhỏ ở cuối trang.
Nên dùng file dưới khoảng 3MB. Nhạc miễn phí bản quyền: Pixabay Music, YouTube Audio Library.

Khách có thể bật/tắt toàn bộ âm thanh bằng nút ♪ ở góc phải dưới.
Trên iPhone, trang tự lách chế độ im lặng (công tắc bên hông) để intro vẫn có tiếng. Nếu vẫn không nghe thấy:
kiểm tra âm lượng **media** của máy (không phải chuông), hoặc mở link bằng Safari/Chrome thay vì trình duyệt trong Zalo/Messenger.

## Ảnh nào nằm ở đâu

Tên file ghi luôn vị trí trên trang (số đầu = thứ tự từ trên xuống) và mã ảnh gốc `DAJ_xxxx`:

```
images/
├── 1-poster-maytinh_DAJ_8179.jpg       Ảnh bìa (máy tính)
├── 1-poster-dienthoai_DAJ_8495.jpg     Ảnh bìa (điện thoại)
├── 2-chuong1-giang-duong_DAJ_8393.jpg  Chương I – Giảng đường
├── 3-chuong2-vong-xoay_DAJ_8266.jpg    Chương II – Vòng xoáy
├── 4-dem-nguoc_DAJ_8474.jpg            Cạnh đồng hồ đếm ngược
├── 5-chuong3-bau-troi_DAJ_8586.jpg     Chương III – Chạm tới bầu trời
├── 6-nen-ve-moi_DAJ_8629.jpg           Nền phía sau tấm vé
├── 7-ket-phim_DAJ_8605.jpg             Cảnh kết + chữ chạy cuối phim
├── anh-xem-truoc-khi-gui-link.jpg      Ảnh hiện khi gửi link qua Zalo/Messenger
└── hau-truong/                         Dải phim "Hậu trường" (01 → 20)
```

## Đổi ảnh

1. Bỏ ảnh mới vào `images/` (hoặc `images/hau-truong/`)
2. Sửa đường dẫn trong mục `images` / `gallery` ở cuối `config.js`

Ảnh bìa điện thoại và ảnh đếm ngược nên là **ảnh dọc**, các ảnh còn lại nên là **ảnh ngang**.
Nên nén ảnh xuống khoảng 2000px chiều dài và dưới 300KB để mở trên 4G cho nhanh.
