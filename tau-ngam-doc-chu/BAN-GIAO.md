# Tàu ngầm đọc chữ: bàn giao

Trò chơi tập đọc tiếng Việt cho lớp 1, chơi trên iPad (có hoặc không có bàn phím), điện thoại, máy tính.
Trang: https://ptung90.github.io/tomoe-printables/tau-ngam-doc-chu/

**Repo và trang này công khai.** Không ghi tên, tình trạng hay kết quả của trẻ vào mã, commit, issue hoặc dữ liệu mẫu.

## Việc tiếp theo: phần backend

Hiện **chưa có backend**. Trang là file tĩnh trên GitHub Pages, mọi thứ lưu ở `localStorage` của từng trình duyệt. Hệ quả:

- Điểm, nâng cấp tàu, sổ lỗi ở iPad và máy tính tách rời nhau; xóa dữ liệu trình duyệt là mất.
- Người lớn chỉ xem được sổ lỗi ngay trên máy của trẻ.
- Sổ lỗi giữ 200 dòng, lượt chơi 60, thời gian 80. Lần đọc **đúng** khi tự lái không được ghi, nên chưa tính được tỉ lệ đúng theo từng chữ.
- Ngày lưu dạng chữ `26/12/2026`, không có giờ và không có mã dòng, nên gộp hai máy sẽ trùng hoặc mất dòng.

### Cần hỏi chủ dự án trước khi làm

1. Điều muốn có nhất: chơi nhiều máy cùng một tiến độ, xem báo cáo từ xa, hay thêm chữ và bài từ điện thoại?
2. Chỉ dùng trong nhà, hay cho cả lớp dùng (nhiều trẻ, nhiều giáo viên)? Câu này đổi hẳn cách đăng nhập và phân quyền.
3. Trẻ vào game bằng gì: máy đã đăng nhập sẵn, hay mã ngắn?
4. Dịch vụ và mức chi phí chấp nhận được; tài khoản cá nhân nào sẽ đứng tên.

### Đề xuất (chưa được duyệt)

- **Ghi theo sự kiện, chỉ thêm, không sửa.** Mỗi lần trả lời là một dòng:
  `{id: uuid, player, at: ISO, mode: 'solo'|'together', level, pack, target, said, correct, tries, ms}`.
  Đúng cũng ghi. `id` tạo ở máy nên gửi lại không bị trùng, và gộp nhiều máy không xung đột.
- **Máy trước, mạng sau.** Game vẫn chơi được khi mất mạng; `localStorage` là hàng đợi, có mạng thì đẩy lên. Lỗi mạng không bao giờ chặn trẻ chơi.
- **Điểm** là sổ cộng trừ (được điểm, mua nâng cấp), không phải một con số ghi đè, để hai máy không xóa điểm của nhau.
- **Chuyển dữ liệu cũ** một lần từ `localStorage` lên, giữ nguyên bản cũ ở máy.
- Dịch vụ: Supabase (Postgres, đăng nhập, phân quyền theo dòng) hợp với trang tĩnh. Lựa chọn khác: Cloudflare Workers + D1. Kiểm tra lại giá và giới hạn gói miễn phí trước khi chốt.

### Ràng buộc

- Mã chạy ở trình duyệt là công khai: không để khóa bí mật trong repo. Phân quyền phải nằm ở máy chủ.
- Dữ liệu của trẻ em: lưu ít nhất có thể, dùng biệt danh, người lớn xem, tải về và xóa được.
- Không đưa thêm bảng xếp hạng, so sánh giữa các trẻ, hay phạt điểm.

## Dữ liệu đang lưu

`localStorage.tauNgamDocChu` là JSON của biến `S`:

| Khóa | Nghĩa |
|---|---|
| `lv` | Mức 0–7 (hiển thị 1–8) |
| `pack` | Bộ chữ: `tron`, `choi`, `dau`, `nhth`, `nha` |
| `own` | Chữ tự nhập, mỗi dòng một mục |
| `err` | Sổ lỗi `{w: chữ đúng, said: đọc hoặc bắn thành, d: ngày, lv}`; `lv: 0` là tự lái, còn lại là mức hiển thị |
| `run` | Lượt chơi cùng `[lv, số đúng ngay, tổng]` |
| `times`, `best` | Thời gian `[kiểu 's'\|'g', lv, giây]`; kỷ lục ms theo khóa `kiểu+lv` |
| `pts`, `up` | Điểm còn lại; cấp nâng cấp theo mã trong `UP` |
| `sd`, `lim` | `[ngày, số lượt tự lái đã chơi]`; giới hạn mỗi ngày |
| `seen` | Chữ đã ra, để không lặp |
| `col` | Màu từng phần của tàu |
| `gun`, `gfx`, `slow`, `clock`, `voice`, `rate`, `snd` | Cài đặt |
| `done`, `v` | Tổng số lượt; phiên bản dữ liệu (2) |

Ghi qua `save()`. Sự kiện sinh ra ở: `soloHit` (tự lái, đúng và sai), `again` (chơi cùng, đọc sai), `good` và `reveal` (đọc đúng, cộng điểm), `endClock` (thời gian), `soloEnd` và `next` (hết lượt), `$('ups').onclick` (mua).

## Mã nguồn

- `index.html`: toàn bộ trò chơi, một module trong khối `{ }`, chia phần bằng `// ----`. Đây là **bản gốc**; sửa thẳng ở đây.
- `lib/`: Three.js r188 và addon (MIT). `models/`: Kenney (CC0). `sfx/`: tiếng động; `load.mp3` của Kenney (CC0), còn lại tự dựng.
- `voice/`: 662 tiếng giọng HoaiMy. Tên file là FNV-1a 32 bit của chữ thường NFC. `clips.js` do Action sinh.
- `words.js`: danh sách chữ cần thu, sinh từ kho chữ `D` và chữ gây nhiễu `X`.

| Muốn | Chạy |
|---|---|
| Đổi kho chữ | Sửa `D`, `X` → `node scripts/tau-ngam/words.mjs` → đẩy lên, Action "Ghi âm" thu phần thiếu (khoảng 2–3 giây mỗi chữ) → `git pull` |
| Dựng lại tiếng động | `python scripts/tau-ngam/sfx.py` |
| Thử nhanh | `python scripts/tau-ngam/thu-nhanh.py [chrome]` |
| Chạy tại máy | `python -m http.server`; mở bằng `file://` không được vì dùng module |

Đẩy lên `main` là đăng ngay. Sau khi Action ghi âm chạy, `main` có thêm commit của Action, nên lấy về trước khi đẩy tiếp.

## Luật chơi cần giữ

- Trẻ chỉ thấy phần đang đọc; không báo còn bao nhiêu.
- Bắn trượt không mất đạn. Bắn nhầm chữ khóa súng khoảng 2 giây. Không trừ điểm.
- Đúng hay sai, máy đều đọc chữ vừa bắn. Tiếng động nhỏ lại khi giọng đọc nói.
- Phím cách chỉ để bắn; Enter là của người lớn (nạp đạn, tiếp).
- Nâng cấp không giúp bỏ qua phần đọc.

## Chưa kiểm chứng

- Chưa chạy trên iPad thật: tốc độ khung hình, tiếng khi máy để im lặng, toàn màn hình.
- Chưa có người nghe duyệt bộ tiếng động và giọng đọc.
