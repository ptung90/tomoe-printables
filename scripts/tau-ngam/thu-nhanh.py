"""Thử nhanh trò chơi trong Chrome không màn hình: chơi một lượt ở cả hai chế độ rồi in trạng thái đã lưu.
    pip install playwright && python scripts/tau-ngam/thu-nhanh.py [đường-dẫn-chrome]
Các hàm trong trang nằm trong module nên không gọi được từ ngoài; script tạo bản sao tạm có chèn window.Z.
"""
import functools, http.server, os, pathlib, sys, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
PAGE = ROOT / "tau-ngam-doc-chu"
HOOK = "$('dive').onclick="
Z = ("window.Z={S,save,n:()=>solo?.n??-1,intro:()=>!!intro,skip:endIntro,ready:()=>game.on&&(!solo||SB.every(b=>b.up>-.5)),"
     "at:ok=>{if(!solo)return proj(B.o[0],B.o[1],B.o[2]+.4);const b=SB.find(b=>(b.w===solo.t)===ok),r=brect(b,1.8,.95);return[(r[0]+r[2])/2,(r[1]+r[3])/2]}};")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


html = (PAGE / "index.html").read_text(encoding="utf-8")
assert HOOK in html, "đổi điểm chèn HOOK cho khớp index.html"
tmp = PAGE / "_thu.html"
tmp.write_text(html.replace(HOOK, Z + HOOK, 1), encoding="utf-8")
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
errs = []
try:
    with sync_playwright() as p:
        exe = sys.argv[1] if len(sys.argv) > 1 else None
        b = p.chromium.launch(executable_path=exe, args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        g = b.new_page(viewport={"width": 760, "height": 460})
        g.set_default_timeout(40000)
        g.on("pageerror", lambda e: errs.append(str(e)))
        g.goto(f"http://127.0.0.1:{srv.server_port}/tau-ngam-doc-chu/_thu.html", wait_until="domcontentloaded")
        g.wait_for_function("window.Z")
        g.evaluate("Object.assign(Z.S,{gfx:'low',gun:0,lv:1,lim:99});Z.save()")
        g.reload(wait_until="domcontentloaded")
        g.wait_for_function("window.Z")
        g.wait_for_timeout(800)
        box = lambda: g.locator("#gl").bounding_box()

        def shoot(ok):
            r, q = box(), g.evaluate("ok=>Z.at(ok)", ok)
            g.mouse.click(r["x"] + q[0], r["y"] + q[1])

        g.click("#solo", force=True)
        g.wait_for_timeout(300)
        g.evaluate("Z.skip()")
        missed = False
        while g.evaluate("Z.n()") >= 0:
            if not g.evaluate("Z.ready()"):
                g.wait_for_timeout(200)
                continue
            shoot(missed)            # phát đầu cố ý bắn nhầm để thử sổ lỗi
            missed = missed or g.wait_for_timeout(900) or g.evaluate("Z.S.err.length") > 0
            g.wait_for_timeout(900)
        print("tự lái:", g.inner_text("#ht"), g.evaluate("[Z.S.pts,Z.S.err,Z.S.times]"))

        g.click("#dive", force=True)
        g.wait_for_timeout(300)
        g.evaluate("Z.skip()")
        while not g.is_visible("#home"):
            if g.is_visible("#ctl"): g.click("#ok", force=True)
            elif g.is_visible("#ctl2"): g.click("#next", force=True)
            elif g.evaluate("Z.ready()"): shoot(True)
            g.wait_for_timeout(500)
        print("chơi cùng:", g.inner_text("#ht"), g.evaluate("[Z.S.pts,Z.S.run,Z.S.times]"))
finally:
    os.remove(tmp)
    srv.shutdown()
print("lỗi script:", errs or "không")
sys.exit(bool(errs))
