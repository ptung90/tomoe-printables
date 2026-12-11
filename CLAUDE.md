# tomoe-printables — CLAUDE.md

Học liệu in cho Tiểu học TOMOE, đăng bằng GitHub Pages. Mỗi trang là `<thu-muc>/index.html` tự chứa; danh mục ở `pages.js`; cách thêm trang ở `README.md`.

## Giao diện chung (bắt buộc cho mọi trang mới và mọi lần sửa)

Mọi trang dùng chung một nền trang và một kiểu thanh tuỳ chọn. **Không tự viết style riêng cho nền trang hay cho thanh tuỳ chọn** (màu nền, chiều cao, padding, font, vị trí, bo góc, đổ bóng của thanh). Muốn đổi giao diện chung thì sửa `assets/ui.css` (một chỗ cho tất cả trang), không sửa trong từng trang.

Mỗi trang phải có:
1. `<html lang="vi" data-theme="light">`. Chỉ có giao diện sáng, không làm chế độ tối.
2. `<link rel="stylesheet" href="../assets/ui.css">` đặt **ngay sau** thẻ `<style>` của trang (sau cả `worksheet.css` nếu có).
3. `<script src="../assets/back.js"></script>` ngay trước `</body>`. File này gắn nút "← Mục lục" và nút ▴/▾ thu gọn thanh.

### Nền trang
- Màu `#EEF3F1` (`--tp-desk` trong `ui.css`), cho mọi trang, kể cả trang poster và trang tương tác.
- Tờ xem trước nền trắng, có bóng nhẹ.
- Nền chỉ áp dụng trên màn hình; bản in luôn nền trắng.

### Thanh tuỳ chọn
- Trang sinh đề ngẫu nhiên: dùng `assets/worksheet.js`, thanh có sẵn.
- Trang tự viết: thanh là phần tử con trực tiếp của `<body>`, dùng một trong các khung `.controls > .inner` (ưu tiên), `.toolbar`, `.tp-bar` hoặc `.bar`.
- Bố cục cố định: `[logo][Tên trang][i]  [nhóm tuỳ chọn …]  …  [nút lệnh][In / Lưu PDF][▴]`.
  - Thanh dính đầu trang, nền trắng, viền dưới mảnh, chiếm hết bề ngang, cao 1–2 dòng.
  - Tên trang là `<h1><img src="../assets/logo-tomoe-t.svg" alt="">Tên trang</h1>`.
  - Nút In có `onclick="window.print()"` (hoặc `id="print"`), chữ bắt đầu bằng "In".
  - Nút lệnh (`.btn`, Xáo đề, In) nằm cuối, dồn sang phải. Danh sách ô tick dài để trong `.picks`; danh sách này tự xuống một dòng riêng.
- Đoạn giới thiệu dài cho vào nút (i), không để thành đoạn văn trên thanh:
  `<details class="info"><summary aria-label="Hướng dẫn">i</summary><p>…</p></details>`
- Ghi chú khi in (tỉ lệ 100%, loại giấy…) cho vào nút "Lưu ý khi in":
  `<details class="hint"><summary>⚠ Lưu ý khi in</summary><div>…</div></details>`
- Cỡ chữ: tên trang 15px, nhãn và nút 12,5px, font Be Vietnam Pro. Các cỡ này đã có trong `ui.css`, trang không đặt lại.
- Chỉ màu nhấn là được riêng từng trang: màu nút đang chọn, màu nút In.
- Thanh và mọi phần chỉ để xem trên màn hình phải ẩn khi in (`@media print{… display:none}`).

### Kiểm tra trước khi đẩy lên
- Chụp màn hình 1366×768: tờ xem trước phải bắt đầu trong khoảng 110 px tính từ mép trên.
- Bấm ▴: thanh thu gọn chỉ còn tên trang, nút In và nút ▾.
- In ra PDF: số trang không đổi so với trước khi sửa, và chữ trên thanh không lọt vào bản in.

Ngoại lệ đã biết: `so-tay-tai-chinh` (cột nhập liệu bên trái) và `dong-vat-khong-xuong-song` (trang xem tương tác) không có thanh, nhưng vẫn theo nền trang chung.
