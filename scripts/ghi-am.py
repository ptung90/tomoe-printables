"""Ghi âm mỗi từ trong <trang>/words.js thành <trang>/voice/<id>.mp3 cho các trò chơi có tiếng
(giống cube-coach: giọng Microsoft vi-VN-HoaiMyNeural qua gói edge-tts).
Không truyền tham số: xử lý mọi thư mục có words.js. Ngoặc vuông trong từ (ta[y]) được bỏ khi đọc.

Chạy trên máy có mạng (GitHub Action "Ghi âm" cũng tự chạy khi words.js đổi):
    pip install edge-tts
    python scripts/ghi-am.py [thu-muc ...]

Chỉ ghi các từ chưa có file; xoá file của từ đã bị bỏ khỏi danh sách; viết lại voice/clips.js
(danh sách id trang dùng để biết từ nào đã có tiếng ghi sẵn).
<id> là FNV-1a 32 bit của từ (NFC, UTF-8), giống hàm clipId trong trang.
"""
import asyncio
import json
import pathlib
import re
import sys
import unicodedata

import edge_tts

VOICE = "vi-VN-HoaiMyNeural"
RATE = "-15%"
ROOT = pathlib.Path(__file__).resolve().parent.parent


def clip_id(text: str) -> str:
    h = 0x811C9DC5
    for b in unicodedata.normalize("NFC", text).encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def load_words(page: pathlib.Path) -> list[str]:
    src = (page / "words.js").read_text(encoding="utf-8")
    body = "\n".join(line for line in src.splitlines() if not line.lstrip().startswith("//"))
    arr = json.loads(body[body.index("[") : body.rindex("]") + 1])
    return [unicodedata.normalize("NFC", re.sub(r"[\[\]]", "", w)) for w, *_ in arr]


async def record(page: pathlib.Path) -> None:
    OUT = page / "voice"
    words = {clip_id(w): w for w in load_words(page)}
    OUT.mkdir(parents=True, exist_ok=True)
    for f in OUT.glob("*.mp3"):
        if f.stem not in words:
            f.unlink()
            print("removed", f.name)
    todo = [(i, w) for i, w in words.items() if not (OUT / f"{i}.mp3").exists()]
    for n, (i, w) in enumerate(todo, 1):
        for attempt in range(5):  # dịch vụ đôi khi không trả về gì: chờ rồi thử lại
            try:
                await edge_tts.Communicate(w, VOICE, rate=RATE).save(str(OUT / f"{i}.mp3"))
                break
            except edge_tts.exceptions.NoAudioReceived:
                (OUT / f"{i}.mp3").unlink(missing_ok=True)
                if attempt == 4:
                    raise
                await asyncio.sleep(2 * (attempt + 1))
        print(f"{n}/{len(todo)} {i} {w}")
    have = sorted(f.stem for f in OUT.glob("*.mp3"))
    (OUT / "clips.js").write_text(
        "// Sinh bởi scripts/ghi-am.py — không sửa tay.\nwindow.CLIPS = " + json.dumps(have) + ";\n",
        encoding="utf-8",
    )
    print(f"{page.name}: {len(words)} từ, ghi mới {len(todo)}, có sẵn {len(have)}")


async def main() -> None:
    pages = [ROOT / a for a in sys.argv[1:]] or sorted(p.parent for p in ROOT.glob("*/words.js"))
    for page in pages:
        await record(page)


asyncio.run(main())
