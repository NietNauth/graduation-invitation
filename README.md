# 🎬 THE GRADUATE: thiệp mời Lễ Tốt Nghiệp

Trang web tĩnh (HTML/CSS/JS), không cần cài đặt gì.

## Các file

| File | Dùng để |
|---|---|
| `config.js` | **Toàn bộ thông tin thiệp.** Chỉ cần sửa file này (tìm chữ `SỬA`) |
| `index.html` | Trang thiệp |
| `tao-link.html` | Trang tạo link mời riêng cho từng người (chỉ bạn dùng) |
| `khach-moi.js` | Mã hóa tên khách mời (không cần sửa) |
| `images/` | Ảnh đã nén cho web (ảnh gốc không bị đụng tới) |

## Xem thử trên máy

Mở `index.html` bằng trình duyệt. Thêm `?to=Tên` vào cuối địa chỉ để xem vé của một người,
ví dụ `index.html?to=Minh Anh`. Tên phải có trong danh sách `guests` của `config.js`,
nếu không vé chỉ hiện "bạn" (xem mục **Gửi lời mời**).

## Đưa lên mạng (miễn phí, khoảng 2 phút)

**Cách nhanh nhất: Netlify Drop**
1. Vào https://app.netlify.com/drop và đăng nhập
2. Kéo cả thư mục `graduation-web` thả vào trang
3. Bạn nhận được một link dạng `https://xxx.netlify.app`, có thể đổi tên trong *Site settings*

**Sau khi có link:** mở `index.html`, thay `https://TEN-TRANG` trong dòng `og:image` bằng link thật
rồi upload lại. Khi đó gửi link qua Zalo/Messenger sẽ hiện ảnh xem trước.

## Gửi lời mời

1. Mở `https://link-cua-ban/tao-link.html`
2. Dán danh sách tên, mỗi dòng một người, rồi bấm **Tạo link**
3. Bấm **Copy khối guests**, mở `config.js` rồi thay **cả đoạn** `guests: [ ... ],` bằng khối vừa copy
4. Upload lại `config.js`, đợi 1–2 phút rồi tải lại `tao-link.html`. Mỗi người phải hiện ✓ *Đã có trong config.js*
5. Bấm **Copy tin nhắn** và gửi cho từng người

**Vì sao phải làm bước 3?** Chỉ những tên có trong `guests` mới hiện trên vé. Ai tự sửa `?to=` trong link
thành tên khác thì vé chỉ hiện "bạn". `guests` chỉ chứa mã, không chứa tên, nên người xem `config.js`
không đọc ra được danh sách khách.

**Thêm khách sau này:** giữ nguyên các tên cũ trong ô danh sách (trang tự nhớ trên trình duyệt của bạn),
thêm tên mới, rồi làm lại bước 2 → 4. Khối mới thay thế toàn bộ khối cũ, nên tên nào bị xóa khỏi ô
danh sách thì link của người đó sẽ không còn hiện tên.

**Đổi cách gọi một người** (vd "Lan" → "Cô Lan"): đó là một tên mới với một link mới. Link cũ sẽ không hiện tên nữa.

## Thêm nhạc nền

Bỏ file mp3 vào thư mục `music/` và sửa `music: "music/ten-file.mp3"` trong `config.js`.
Nhạc bắt đầu phát khi khách bấm nút ▶ Bắt đầu.

## Ảnh nào nằm ở đâu

Tên file ghi luôn vị trí trên trang (số đầu = thứ tự từ trên xuống) và mã ảnh gốc `DAJ_xxxx`:

```
images/
├── 1-poster-maytinh_DAJ_8593.jpg       Ảnh bìa (máy tính)
├── 1-poster-dienthoai_DAJ_8647.jpg     Ảnh bìa (điện thoại)
├── 2-chuong1-giang-duong_DAJ_8414.jpg  Chương I – Giảng đường
├── 3-chuong2-vong-xoay_DAJ_8301.jpg    Chương II – Vòng xoáy
├── 4-dem-nguoc_DAJ_8474.jpg            Cạnh đồng hồ đếm ngược
├── 5-chuong3-bau-troi_DAJ_8595.jpg     Chương III – Chạm tới bầu trời
├── 6-nen-ve-moi_DAJ_8640.jpg           Nền phía sau tấm vé
├── 7-ket-phim_DAJ_8605.jpg             Cảnh kết + chữ chạy cuối phim
├── anh-xem-truoc-khi-gui-link.jpg      Ảnh hiện khi gửi link qua Zalo/Messenger
└── hau-truong/                         Dải phim "Hậu trường" (01 → 14)
```

## Đổi ảnh

1. Bỏ ảnh mới vào `images/` (hoặc `images/hau-truong/`)
2. Sửa đường dẫn trong mục `images` / `gallery` ở cuối `config.js`

Ảnh bìa điện thoại và ảnh đếm ngược nên là **ảnh dọc**, các ảnh còn lại nên là **ảnh ngang**.
Nên nén ảnh xuống khoảng 2000px chiều dài và dưới 300KB để mở trên 4G cho nhanh.
