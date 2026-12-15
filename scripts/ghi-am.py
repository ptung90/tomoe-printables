"""Ghi âm mỗi từ trong <trang>/words.js thành <trang>/voice/<id>.mp3 cho các trò chơi có tiếng
(giống cube-coach: giọng Microsoft vi-VN-HoaiMyNeural qua gói edge-tts).
Không truyền tham số: xử lý mọi thư mục có words.js. Ngoặc vuông trong từ (ta[y]) được bỏ khi đọc.

Từ có ngoặc vuông (trò chơi vần) được ghi thêm một tiếng "kéo dài": chỉ tiếng có ngoặc đầu tiên,
vần ai được kéo dài ra (taaaiii), vần ay giữ ngắn (tay). Id của tiếng này là clip_id(LONG + tiếng).

Chạy trên máy có mạng, cần ffmpeg (GitHub Action "Ghi âm" cũng tự chạy khi words.js đổi):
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
import shutil
import subprocess
import sys
import tempfile
import unicodedata

import edge_tts

VOICE = "vi-VN-HoaiMyNeural"
RATE = "-15%"
ROOT = pathlib.Path(__file__).resolve().parent.parent
LONG = "~1:"  # tiền tố id của tiếng kéo dài; đổi số khi đổi cách kéo dài để ghi lại
STRETCH = 5  # phần vần ai dài ra bao nhiêu lần


def clip_id(text: str) -> str:
    h = 0x811C9DC5
    for b in unicodedata.normalize("NFC", text).encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def load_raw(page: pathlib.Path) -> list[str]:
    src = (page / "words.js").read_text(encoding="utf-8")
    body = "\n".join(line for line in src.splitlines() if not line.lstrip().startswith("//"))
    arr = json.loads(body[body.index("[") : body.rindex("]") + 1])
    return [unicodedata.normalize("NFC", w) for w, *_ in arr]


def load_words(page: pathlib.Path) -> list[str]:
    return [re.sub(r"[\[\]]", "", w) for w in load_raw(page)]


def target(raw: str) -> tuple[str, str] | None:
    """Tiếng có ngoặc đầu tiên (chữ thường, bỏ dấu câu) và vần của nó, hoặc None."""
    tok = next((t for t in raw.split() if "[" in t), None)
    if not tok:
        return None
    return re.sub(r"[\[\].,!?;:]", "", tok).lower(), ("ai" if "[i]" in tok else "ay")


def ffmpeg(*args: str) -> str:
    return subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args],
                          check=True, capture_output=True, text=True).stderr


def duration(path: str) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                         check=True, capture_output=True, text=True).stdout
    return float(out.strip())


def make_long(src: str, dst: str, stretch: bool) -> None:
    """Cắt lặng hai đầu; nếu stretch thì kéo dài phần vần (từ 30% đến 95% của tiếng), giữ cao độ."""
    with tempfile.TemporaryDirectory() as tmp:
        trimmed = f"{tmp}/t.wav"
        ffmpeg("-i", src, "-af",
               "silenceremove=start_periods=1:start_threshold=-45dB,"
               "areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", trimmed)
        if not stretch:
            ffmpeg("-i", trimmed, "-c:a", "libmp3lame", "-q:a", "4", dst)
            return
        d = duration(trimmed)
        a, b = 0.30 * d, 0.95 * d
        k, chain = 1 / STRETCH, []
        while k < 0.5:  # atempo nhận 0.5–2, nên xâu chuỗi
            chain.append("atempo=0.5")
            k /= 0.5
        chain.append(f"atempo={k:.4f}")
        fc = (f"[0]atrim=0:{a:.3f},asetpts=PTS-STARTPTS[p0];"
              f"[0]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,{','.join(chain)}[p1];"
              f"[0]atrim={b:.3f},asetpts=PTS-STARTPTS[p2];[p0][p1][p2]concat=n=3:v=0:a=1[o]")
        ffmpeg("-i", trimmed, "-filter_complex", fc, "-map", "[o]", "-c:a", "libmp3lame", "-q:a", "4", dst)


async def tts(text: str, dst: str) -> None:
    for attempt in range(5):  # dịch vụ đôi khi không trả về gì: chờ rồi thử lại
        try:
            await edge_tts.Communicate(text, VOICE, rate=RATE).save(dst)
            return
        except edge_tts.exceptions.NoAudioReceived:
            pathlib.Path(dst).unlink(missing_ok=True)
            if attempt == 4:
                raise
            await asyncio.sleep(2 * (attempt + 1))


async def record(page: pathlib.Path) -> None:
    OUT = page / "voice"
    words = {clip_id(w): w for w in load_words(page)}
    longs = {}
    for raw in load_raw(page):
        t = target(raw)
        if t:
            longs[clip_id(LONG + t[0])] = t
    OUT.mkdir(parents=True, exist_ok=True)
    for f in OUT.glob("*.mp3"):
        if f.stem not in words and f.stem not in longs:
            f.unlink()
            print("removed", f.name)
    todo = [(i, w) for i, w in words.items() if not (OUT / f"{i}.mp3").exists()]
    for n, (i, w) in enumerate(todo, 1):
        await tts(w, str(OUT / f"{i}.mp3"))
        print(f"{n}/{len(todo)} {i} {w}")
    todo_long = [(i, t) for i, t in longs.items() if not (OUT / f"{i}.mp3").exists()]
    if todo_long and not shutil.which("ffmpeg"):
        raise SystemExit("Cần ffmpeg để làm tiếng kéo dài")
    for n, (i, (syl, van)) in enumerate(todo_long, 1):
        with tempfile.TemporaryDirectory() as tmp:
            await tts(syl, f"{tmp}/s.mp3")
            make_long(f"{tmp}/s.mp3", str(OUT / f"{i}.mp3"), stretch=(van == "ai"))
        print(f"kéo dài {n}/{len(todo_long)} {i} {syl} ({van})")
    have = sorted(f.stem for f in OUT.glob("*.mp3"))
    (OUT / "clips.js").write_text(
        "// Sinh bởi scripts/ghi-am.py — không sửa tay.\nwindow.CLIPS = " + json.dumps(have) + ";\n",
        encoding="utf-8",
    )
    print(f"{page.name}: {len(words)} từ, {len(longs)} tiếng kéo dài, ghi mới {len(todo) + len(todo_long)}, có sẵn {len(have)}")


async def main() -> None:
    pages = [ROOT / a for a in sys.argv[1:]] or sorted(p.parent for p in ROOT.glob("*/words.js"))
    for page in pages:
        await record(page)


asyncio.run(main())
