// Kho từ của trò chơi vần ai / ay. Mỗi mục: ["từ", "hình (emoji)", bộ]
// Chữ cuối của vần cần điền đặt trong ngoặc vuông: "ta[y]", "má[y] ba[y]". Ngoặc chỉ là [i] hoặc [y].
// Mọi tiếng có vần ai/ay trong một mục phải được đóng ngoặc và cùng một vần (để không lộ đáp án).
// Bộ 1: một tiếng · Bộ 2: từ hai tiếng · Bộ 3: câu ngắn
// Sửa xong rồi đẩy lên: GitHub Action tự ghi âm từ mới (scripts/ghi-am.py).
window.WORDS = [
  ["ta[i]", "👂", 1], ["ha[i]", "2️⃣", 1], ["na[i]", "🦌", 1], ["cha[i]", "🍾", 1], ["gá[i]", "👧", 1],
  ["tra[i]", "👦", 1], ["bà[i]", "📝", 1], ["sa[i]", "❌", 1], ["dà[i]", "📏", 1], ["phả[i]", "👉", 1],
  ["qua[i]", "👜", 1], ["há[i]", "🍒", 1], ["lá[i]", "🚗", 1],
  ["ta[y]", "✋", 1], ["vá[y]", "👗", 1], ["già[y]", "👟", 1], ["ba[y]", "🕊️", 1], ["má[y]", "💻", 1],
  ["ca[y]", "🌶️", 1], ["gá[y]", "🐓", 1], ["chạ[y]", "🏃", 1], ["nhả[y]", "🤸", 1], ["dạ[y]", "👩‍🏫", 1],
  ["qua[y]", "🔄", 1], ["ma[y]", "🧵", 1], ["cà[y]", "🚜", 1], ["ngà[y]", "☀️", 1], ["ha[y]", "👍", 1],
  ["bả[y]", "7️⃣", 1],

  ["con na[i]", "🦌", 2], ["cha[i] nước", "🍾", 2], ["con tra[i]", "👦", 2], ["bé gá[i]", "👧", 2], ["quả vả[i]", "🍒", 2],
  ["má[i] nhà", "🏠", 2], ["hoa ma[i]", "🌼", 2], ["bà[i] hát", "🎵", 2], ["lá[i] xe", "🚗", 2], ["bông ta[i]", "💎", 2],
  ["số ha[i]", "2️⃣", 2], ["rau cả[i]", "🥬", 2],
  ["má[y] ba[y]", "✈️", 2], ["bàn ta[y]", "✋", 2], ["đôi già[y]", "👟", 2], ["chiếc vá[y]", "👗", 2], ["ớt ca[y]", "🌶️", 2],
  ["gà gá[y]", "🐓", 2], ["chạ[y] bộ", "🏃", 2], ["nhả[y] dây", "🤸", 2], ["má[y] tính", "💻", 2], ["thứ bả[y]", "📅", 2],
  ["qua[y] tròn", "🔄", 2], ["ma[y] áo", "🧵", 2],

  ["Bé có ha[i] ta[i].", "👂", 3], ["Anh tra[i] em lá[i] xe.", "🚗", 3], ["Mẹ mua quả vả[i].", "🍒", 3],
  ["Em hát bà[i] hát mới.", "🎵", 3], ["Con na[i] uống nước.", "🦌", 3], ["Bé gá[i] đội nón.", "👧", 3],
  ["Cha[i] nước để trên bàn.", "🍾", 3],
  ["Em giơ ta[y].", "✋", 3], ["Má[y] ba[y] ba[y] trên trời.", "✈️", 3], ["Bé đi già[y] mới.", "👟", 3],
  ["Gà trống gá[y] to.", "🐓", 3], ["Em chạ[y] rất nhanh.", "🏃", 3], ["Hôm na[y] là thứ bả[y].", "📅", 3],
  ["Mẹ ma[y] áo cho em.", "🧵", 3]
];
