"""Ghi âm mỗi từ trong dau-sac-dau-huyen/words.js thành dau-sac-dau-huyen/voice/<id>.mp3
(giống cube-coach: giọng Microsoft vi-VN-HoaiMyNeural qua gói edge-tts).

Chạy trên máy có mạng:
    pip install edge-tts
    python scripts/ghi-am-dau-thanh.py

Chỉ ghi các từ chưa có file; xoá file của từ đã bị bỏ khỏi danh sách; viết lại voice/clips.js
(danh sách id trang dùng để biết từ nào đã có tiếng ghi sẵn).
<id> là FNV-1a 32 bit của từ (NFC, UTF-8), giống hàm clipId trong trang.
"""
import asyncio
import json
import pathlib
import unicodedata

import edge_tts

VOICE = "vi-VN-HoaiMyNeural"
RATE = "-15%"
ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = ROOT / "dau-sac-dau-huyen"
OUT = PAGE / "voice"


def clip_id(text: str) -> str:
    h = 0x811C9DC5
    for b in unicodedata.normalize("NFC", text).encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def load_words() -> list[str]:
    src = (PAGE / "words.js").read_text(encoding="utf-8")
    body = "\n".join(line for line in src.splitlines() if not line.lstrip().startswith("//"))
    arr = json.loads(body[body.index("[") : body.rindex("]") + 1])
    return [unicodedata.normalize("NFC", w) for w, *_ in arr]


async def main() -> None:
    words = {clip_id(w): w for w in load_words()}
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
        "// Sinh bởi scripts/ghi-am-dau-thanh.py — không sửa tay.\nwindow.CLIPS = " + json.dumps(have) + ";\n",
        encoding="utf-8",
    )
    print(f"done: {len(words)} từ, ghi mới {len(todo)}, có sẵn {len(have)}")


asyncio.run(main())
