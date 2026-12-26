// Danh mục các trang. Thêm trang mới: tạo thư mục <ten-trang>/index.html rồi thêm 1 mục vào đây.
// Các trường: path (thư mục), title, desc, subject (môn), tags (từ khoá để tìm), icon (1 emoji), updated (YYYY-MM-DD)
// Môn (thứ tự các nút lọc theo thứ tự xuất hiện): Toán · Hình học · Ngôn ngữ · Tiếng Anh · Sinh học · Địa lý · Lịch sử · Kỹ năng sống
window.PAGES = [
  // ---- Toán ----
  {
    path: "tim-phan-so-bang-nhau/",
    title: "Tìm phân số bằng nhau",
    desc: "3 phiếu dùng với bộ phân số kim loại: 54 phân số mẫu 2–10, 23 phân số tìm phân số bằng nó, và rút gọn về phân số tối giản theo bảng bậc thang. Chọn phiếu khi in, đáp án riêng.",
    subject: "Toán",
    tags: ["phân số", "phân số bằng nhau", "rút gọn", "tối giản", "phân số kim loại", "fraction insets", "phiếu bài tập", "đáp án"],
    icon: "🍰",
    updated: "2026-11-27"
  },
  {
    path: "phieu-dem-hinh/",
    title: "Phiếu đếm hình",
    desc: "Lớp 1: tô màu và đếm hình tam giác, vuông, chữ nhật, tròn. Ba mức Dễ / Vừa / Khó, thêm hình gây nhiễu, biểu đồ cột để tô; xáo đề, kèm đáp án.",
    subject: "Toán",
    tags: ["đếm hình", "hình phẳng", "biểu đồ cột", "tô màu", "lớp 1", "phiếu bài tập", "xáo đề", "đáp án"],
    icon: "🔷",
    updated: "2026-11-05"
  },
  {
    path: "dien-so-vao-hinh/",
    title: "Điền số vào các hình",
    desc: "Phiếu toán tư duy: chuỗi phép cộng, trừ cho sẵn một số, trẻ điền các hình còn lại. Chọn phạm vi 10–100, 3–5 phép tính, 6–24 bài; bấm “Xáo đề” để có bộ mới, kèm đáp án.",
    subject: "Toán",
    tags: ["phép cộng", "phép trừ", "toán tư duy", "lớp 1", "phiếu bài tập", "xáo đề", "đáp án"],
    icon: "🔺",
    updated: "2026-10-30"
  },
  {
    path: "so-sanh-phan-so/",
    title: "So sánh phân số",
    desc: "Phiếu điền dấu >, <, = giữa hai phân số, 20 câu mỗi phiếu: cùng mẫu số, khác mẫu số (mẫu là bội hoặc bất kỳ), trộn. Chọn mẫu số tối đa và số phiếu; xáo đề, kèm đáp án.",
    subject: "Toán",
    tags: ["phân số", "so sánh", "mẫu số", "level 2", "phiếu bài tập", "xáo đề", "đáp án"],
    icon: "➗",
    updated: "2026-10-30"
  },
  {
    path: "khung-hat-thap/",
    title: "Khung hạt thấp – cộng, trừ đến hàng ngàn",
    desc: "Ba cấp độ: không nhớ, có nhớ một lần, có nhớ nhiều lần. Có khung hạt để đọc số và tô màu, phép tính đặt theo cột màu, toán đố; đáp án ghi cả số lần đổi hàng.",
    subject: "Toán",
    tags: ["khung hạt", "small bead frame", "cộng có nhớ", "trừ có nhớ", "hàng ngàn", "toán đố", "xáo đề"],
    icon: "🧮",
    updated: "2026-10-30"
  },
  // ---- Hình học ----
  {
    path: "the-lenh-goc-mieng-ghep-phan-so/",
    title: "Thẻ lệnh: Góc từ miếng ghép phân số",
    desc: "24 thẻ lệnh làm theo cặp với bộ phân số kim loại, không cần đo độ: tạo góc, ghép, bớt góc, đếm miếng, tìm nhiều cách. Kèm bảng kiểm soát 2 trang để trẻ tự kiểm tra.",
    subject: "Hình học",
    tags: ["góc", "thẻ lệnh", "phân số kim loại", "làm theo cặp", "bảng kiểm soát", "hình học"],
    icon: "🃏",
    updated: "2026-11-27"
  },
  {
    path: "hoat-dong-chu-vi-hinh-tron/",
    title: "Chu vi hình tròn – 5 hoạt động tiếp nối",
    desc: "Hướng dẫn cho giáo viên và phiếu cho trẻ: săn hình tròn tìm số π, đa giác đuổi theo hình tròn, thước bánh xe 1 mét, bảng luyện tính 2 mức, 8 thẻ toán đố. Xáo đề, đáp án riêng.",
    subject: "Hình học",
    tags: ["hình tròn", "chu vi", "số pi", "đo đạc", "toán đố", "giáo viên", "xáo đề", "đáp án"],
    icon: "⭕",
    updated: "2026-11-18"
  },
  {
    path: "the-danh-phap-tu-hinh-hoc/",
    title: "Thẻ danh pháp tủ hình học",
    desc: "38 hình của 7 ngăn tủ hình học, in đúng kích thước miếng ghép. Thẻ đầy đủ, thẻ hình và nhãn tên, tên tiếng Anh kèm tiếng Việt; 3 kiểu hình, có trang in thử kích thước.",
    subject: "Hình học",
    tags: ["tủ hình học", "geometry cabinet", "thẻ danh pháp", "thẻ 3 phần", "hình phẳng", "Anh – Việt"],
    icon: "🔶",
    updated: "2026-11-17"
  },
  {
    path: "phieu-cac-loai-goc/",
    title: "Các loại góc – phiếu bài tập",
    desc: "6 phiếu: gọi tên góc, góc trong hình, vẽ góc, góc trên đồng hồ, điền từ – Đ/S, săn góc. Sáu loại góc, chưa cần đo độ; mức Dễ / Khó, xáo đề, đáp án riêng.",
    subject: "Hình học",
    tags: ["góc", "góc vuông", "góc nhọn", "góc tù", "góc bẹt", "phiếu bài tập", "xáo đề", "đáp án"],
    icon: "📐",
    updated: "2026-11-13"
  },
  {
    path: "hoat-dong-cac-loai-goc/",
    title: "Hoạt động sau bài Các loại góc",
    desc: "4 trang cho giáo viên: bảng sáu loại góc, trình tự 4 buổi, 10 hoạt động tiếp nối và những điều cần quan sát. Đi kèm phiếu Các loại góc.",
    subject: "Hình học",
    tags: ["góc", "giáo viên", "hoạt động", "trình tự bài dạy", "hình học"],
    icon: "🧭",
    updated: "2026-11-13"
  },
  {
    path: "dien-tich-hinh-tron/",
    title: "Diện tích hình tròn – mẫu cắt ghép",
    desc: "2 tờ cắt in trên giấy màu (hình tròn r = 5 cm chia 8/10/12/16 hình quạt, dải 15,7 × 5 cm có mép dán) và 1 tờ hướng dẫn 9 bước để trẻ tự ghép thành hình chữ nhật, tìm ra S = π × r². In từng tờ, tỉ lệ 100%.",
    subject: "Hình học",
    tags: ["hình tròn", "diện tích", "số pi", "hình quạt", "cắt ghép", "giấy màu", "hướng dẫn", "A4"],
    icon: "🍕",
    updated: "2026-10-26"
  },
  {
    path: "tam-giac-kien-tao/",
    title: "Tam giác kiến tạo xanh – 60 mẫu ghép",
    desc: "60 mẫu ghép từ tam giác vuông xanh (4 đến 12 miếng), 6 mẫu mỗi trang, 10 trang A4 ngang. Xem “Vừa khung” hoặc “Cùng cỡ tam giác”; in trực tiếp hoặc lưu PDF.",
    subject: "Hình học",
    tags: ["hình học", "tam giác vuông", "ghép hình", "tam giác kiến tạo", "thẻ mẫu", "A4"],
    icon: "📐",
    updated: "2026-10-23"
  },
  {
    path: "tam-giac-vuong-de-cat/",
    title: "Tam giác vuông để cắt – tờ in ghép hình",
    desc: "Tờ A4 kẻ sẵn tam giác vuông bằng nhau để in lên giấy màu rồi cắt, dùng với 60 mẫu ghép Tam giác kiến tạo. Chọn cỡ 6 × 10, 7,5 × 13 (30°–60°), 7,2 × 12,5 (bộ đang dùng ở lớp), 9 × 15, 5 × 8 cm hoặc tự nhập; tự xếp nhiều miếng nhất trên tờ; có thể lật một nửa số miếng, tô xanh, in nhiều tờ. Có thước 5 cm để kiểm tra in đúng 100%.",
    subject: "Hình học",
    tags: ["hình học", "tam giác vuông", "ghép hình", "tam giác kiến tạo", "cắt ghép", "giấy màu", "A4"],
    icon: "✂️",
    updated: "2026-12-11"
  },
  // ---- Ngôn ngữ ----
  {
    path: "dong-thoi-gian-tieng-viet/",
    title: "Dòng thời gian: Lịch sử tiếng Việt và chữ viết",
    desc: "6 tờ A4 ngang ghép thành một dải: 16 mốc từ tiếng Việt – Mường cổ, chữ Hán, chữ Chăm, chữ Nôm đến chữ Quốc ngữ ngày nay. Thẻ màu theo loại chữ, hình tự vẽ, thẻ câu hỏi cuối.",
    subject: "Ngôn ngữ",
    tags: ["tiếng Việt", "chữ viết", "chữ Hán", "chữ Nôm", "chữ Quốc ngữ", "dòng thời gian", "lịch sử"],
    icon: "📜",
    updated: "2026-11-27"
  },
  {
    path: "dau-sac-dau-huyen/",
    title: "Robot phân loại dấu sắc, dấu huyền",
    desc: "Trò chơi trên máy tính cho lớp 1: máy đọc một từ, trẻ bấm ↑ (dấu sắc) hoặc ↓ (dấu huyền) để đẩy hộp vào đúng thùng. 106 từ có hình, 3 bộ: một tiếng vần dễ, vần khó, từ hai tiếng. Ba cấp: nghe, nghe + chữ, chỉ chữ (giấu mọi mẫu dấu). Giọng Microsoft HoaiMy ghi sẵn.",
    subject: "Ngôn ngữ",
    tags: ["dấu thanh", "dấu sắc", "dấu huyền", "thanh điệu", "tiếng Việt", "lớp 1", "trò chơi", "tương tác", "đọc"],
    icon: "🤖",
    updated: "2026-12-15"
  },
  {
    path: "tau-ngam-doc-chu/",
    title: "Tàu ngầm đọc chữ",
    desc: "Trò chơi 3D tập đọc cho lớp 1, chơi trên iPad hoặc máy tính. Tự lái: nhìn hình, bắn đúng tảng băng mang chữ đó giữa các chữ gần giống (dứa, dừa, đứa), trúng mới có điểm. Chơi cùng người lớn: đọc từng phần để nạp đạn. 8 mức từ một chữ đến câu dài, có sổ ghi lỗi. Giọng Microsoft HoaiMy ghi sẵn.",
    subject: "Ngôn ngữ",
    tags: ["tập đọc", "ghép vần", "dấu thanh", "nh th", "tiếng Việt", "lớp 1", "trò chơi", "tương tác", "đọc"],
    icon: "🌊",
    updated: "2026-12-25"
  },
  {
    path: "van-ai-ay/",
    title: "Robot phân loại vần ai, ay",
    desc: "Trò chơi luyện viết đúng vần ai / ay: máy đọc từ, trẻ bấm phím I hoặc Y để điền vào chỗ trống. 67 mục có hình, 3 bộ: một tiếng, từ hai tiếng, câu ngắn. Bấm sai sẽ hiện cách viết đúng và từ đó quay lại sau. Giọng Microsoft HoaiMy ghi sẵn.",
    subject: "Ngôn ngữ",
    tags: ["vần", "ai", "ay", "chính tả", "tiếng Việt", "lớp 1", "trò chơi", "tương tác", "viết"],
    icon: "✍️",
    updated: "2026-12-15"
  },
  // ---- Tiếng Anh ----
  {
    path: "tim-so/",
    title: "Tìm số tiếng Anh",
    desc: "Poster trò chơi tìm số: chữ số tiếng Anh xếp ngẫu nhiên, từ 1–10 đến 1–100. Chọn khổ A5/A4, ngang/dọc, font chữ, màu; in trực tiếp.",
    subject: "Tiếng Anh",
    tags: ["số đếm", "numbers", "poster", "in", "trò chơi", "A5", "A4"],
    icon: "🔢",
    updated: "2026-10-25"
  },
  // ---- Sinh học ----
  {
    path: "phieu-quan-sat-thi-nghiem-co2/",
    title: "Phiếu quan sát thí nghiệm CO₂",
    desc: "7 phiếu cho trẻ 6–9 tuổi theo bài thí nghiệm CO₂: úp cốc lên nến, rót khí vô hình, bọt khí và bóng bay, nho khô nhảy múa…; dự đoán – vẽ – quan sát – vì sao. Thêm phiếu trống, gợi ý đáp án riêng.",
    subject: "Sinh học",
    tags: ["thí nghiệm", "CO2", "khí", "oxy", "quan sát", "dự đoán", "phiếu bài tập", "đáp án"],
    icon: "🧪",
    updated: "2026-11-22"
  },
  {
    path: "bai-doc-la-doi-mau/",
    title: "Bài đọc: Cây rụng lá và cây thường xanh",
    desc: "Bài đọc 2 trang cho trẻ 8–10 tuổi: vì sao lá đổi màu, vì sao lá rụng, cây thường xanh giữ lá thế nào. Hình tự vẽ, bảng so sánh, phiếu câu hỏi, đáp án và gợi ý thí nghiệm tách màu lá.",
    subject: "Sinh học",
    tags: ["thực vật", "lá cây", "mùa thu", "rụng lá", "thường xanh", "bài đọc", "câu hỏi", "đáp án"],
    icon: "🍂",
    updated: "2026-11-19"
  },
  {
    path: "so-do-phan-loai-thuc-vat/",
    title: "Sơ đồ phân loại thực vật",
    desc: "Poster A2 ngang: thực vật không hạt (rêu, rêu tản, rêu sừng, thông đất, dương xỉ) và có hạt (4 ngành hạt trần; hạt kín một lá mầm, hai lá mầm). 61 hình có tên Việt – Anh.",
    subject: "Sinh học",
    tags: ["poster", "sơ đồ", "phân loại", "thực vật", "rêu", "dương xỉ", "hạt trần", "hạt kín", "A2"],
    icon: "🌿",
    updated: "2026-10-21"
  },
  {
    path: "so-do-phan-loai-dong-vat/",
    title: "Sơ đồ phân loại động vật",
    desc: "Poster A2 ngang: động vật không xương sống (8 ngành, Chân khớp chia 4 lớp) và có xương sống (6 lớp: cá sụn, cá xương, lưỡng cư, bò sát, chim, thú). 129 hình có tên Việt – Anh.",
    subject: "Sinh học",
    tags: ["poster", "sơ đồ", "phân loại", "động vật", "không xương sống", "có xương sống", "A2"],
    icon: "🦎",
    updated: "2026-10-20"
  },
  {
    path: "dong-vat-khong-xuong-song/",
    title: "Thẻ Động vật không xương sống",
    desc: "8 nhóm lớn, 11 thẻ: thẻ tên, thẻ đặc điểm, thẻ kiểm soát. Có sơ đồ phân loại, bảng so sánh và phần ôn tập trắc nghiệm.",
    subject: "Sinh học",
    tags: ["thẻ", "phân loại", "động vật", "chân khớp", "côn trùng", "ôn tập", "quiz"],
    icon: "🐌",
    updated: "2026-09-08"
  },
  // ---- Địa lý ----
  {
    path: "dia-ly-chau-luc/",
    title: "Địa lý châu lục – bài đọc 7 châu lục",
    desc: "Mỗi châu một trang A4 cho trẻ 9–12 tuổi: số quốc gia, diện tích, dân số, bản đồ giáp ranh, địa hình, khí hậu, con người, động – thực vật, địa danh và “Em có biết?”. Chọn châu khi in.",
    subject: "Địa lý",
    tags: ["châu lục", "bản đồ", "bài đọc", "châu Á", "châu Âu", "châu Phi", "châu Mỹ", "Nam Cực", "châu Đại Dương"],
    icon: "🌍",
    updated: "2026-11-19"
  },
  // ---- Lịch sử ----
  {
    path: "the-hanh-trinh-den-bong-hoa/",
    title: "Thẻ mốc: Hành trình đến bông hoa đầu tiên",
    desc: "Câu chuyện vĩ đại thứ hai: 9 mốc từ vi khuẩn lam đến hoa nở khắp nơi, hình tự vẽ. Thẻ đầy đủ A6, thẻ hình, nhãn tên / thời gian / giờ, thẻ mô tả, trang “Một ngày của Trái Đất”; đáp án thứ tự riêng.",
    subject: "Lịch sử",
    tags: ["câu chuyện vĩ đại", "dòng thời gian", "sự sống", "thực vật", "thẻ mốc", "thẻ 3 phần", "đáp án"],
    icon: "🌸",
    updated: "2026-11-22"
  },
  {
    path: "phieu-xem-lich/",
    title: "Phiếu xem lịch",
    desc: "Bốn phiếu: hôm nay của em, các ngày trong tuần, hai phiếu đọc tờ lịch tháng. Chọn tháng, năm: tờ lịch, ngày lễ, câu hỏi và đáp án tự đổi theo.",
    subject: "Lịch sử",
    tags: ["lịch", "ngày trong tuần", "tháng", "thời gian", "phiếu bài tập", "xáo đề", "đáp án"],
    icon: "📅",
    updated: "2026-10-30"
  },
  {
    path: "phieu-xem-dong-ho/",
    title: "Phiếu xem đồng hồ",
    desc: "Đọc giờ đúng, giờ rưỡi, vẽ kim, một ngày của em; thêm phiếu 15 – 45 phút hoặc phút chẵn 5. Bấm “Xáo đề” để đổi giờ trên mọi đồng hồ, kèm đáp án.",
    subject: "Lịch sử",
    tags: ["đồng hồ", "xem giờ", "giờ rưỡi", "thời gian", "phiếu bài tập", "xáo đề", "đáp án"],
    icon: "🕒",
    updated: "2026-10-30"
  },
  // ---- Kỹ năng sống ----
  {
    path: "so-tay-tai-chinh/",
    title: "Sổ tay tài chính cá nhân",
    desc: "Sổ A5 cho dự án kiếm tiền của lớp: bìa có tên từng bé, nguyên tắc vàng, nhật ký thu / chi, cây tô màu theo mốc tiền (cây nấm hoặc cây thông). In 2 mặt A4 ngang, gập đôi; có trang thử để chỉnh lệch.",
    subject: "Kỹ năng sống",
    tags: ["tài chính", "tiền", "dự án", "kiếm tiền", "nhật ký thu chi", "sổ tay", "tô màu", "A5"],
    icon: "💰",
    updated: "2026-11-27"
  },
  {
    path: "nhat-ky-hoat-dong/",
    title: "Nhật kí hoạt động (trẻ lớn)",
    desc: "Sổ A5 ghi hoạt động mỗi ngày một trang: bảng hoạt động có giờ bắt đầu / kết thúc, phần trẻ quan sát và phần cô quan sát. Bìa có tháng và tên từng bé; chọn tiếng Việt hoặc tiếng Anh riêng cho bìa và ruột. In 2 mặt A4 ngang, gập đôi; có trang thử để chỉnh lệch.",
    subject: "Kỹ năng sống",
    tags: ["nhật kí", "nhật ký", "NKHT", "class diary", "hoạt động", "quan sát", "sổ tay", "bìa", "trẻ lớn", "A5"],
    icon: "📔",
    updated: "2026-12-26"
  }
];
