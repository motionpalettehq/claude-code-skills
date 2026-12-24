"""Screenshots of a static page on desktop and phone, with a short problem report.

python shots.py <site folder> [--out shots] [--times 3,9,14] [--scroll 0,0.5,1] [--size 2200x900] [--reduced]
"""
import argparse
import mimetypes
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Playwright is missing: pip install playwright && python -m playwright install chromium")

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("text/javascript", ".js")
HOST = "http://scene.localhost"
VIEWS = {"desktop": (1440, 900, False), "phone": (390, 844, True)}


def numbers(text):
    return [float(x) for x in text.split(",") if x.strip()]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("site")
    ap.add_argument("--out", default="shots")
    ap.add_argument("--times", type=numbers, default=[4.0])
    ap.add_argument("--scroll", type=numbers, default=None)
    ap.add_argument("--reduced", action="store_true")
    ap.add_argument("--size", help="one more screen size, such as 2200x900")
    a = ap.parse_args()
    views = dict(VIEWS)
    if a.size:
        w, h = a.size.lower().split("x")
        views[a.size] = (int(w), int(h), False)
    root, out = Path(a.site).resolve(), Path(a.out).resolve()
    if not (root / "index.html").is_file():
        sys.exit(f"No index.html in {root}")
    out.mkdir(parents=True, exist_ok=True)
    problems = []

    def serve(route):
        rel = unquote(urlparse(route.request.url).path).lstrip("/") or "index.html"
        f = (root / rel).resolve()
        if f.is_dir():
            f = f / "index.html"
        if f.is_file() and f.is_relative_to(root):
            kind = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
            route.fulfill(status=200, body=f.read_bytes(), content_type=kind)
        elif rel == "favicon.ico":
            route.fulfill(status=204, body="")
        else:
            problems.append(f"missing file: {rel}")
            route.fulfill(status=404, body="")

    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, (w, h, phone) in views.items():
            ctx = browser.new_context(viewport={"width": w, "height": h}, is_mobile=phone, has_touch=phone,
                                      reduced_motion="reduce" if a.reduced else "no-preference")
            page = ctx.new_page()
            page.route(HOST + "/**", serve)
            page.on("pageerror", lambda e, n=name: problems.append(f"{n}: error: {e}"))
            page.on("console", lambda m, n=name: problems.append(f"{n}: console: {m.text}")
                    if m.type == "error" and "404" not in m.text else None)
            page.goto(HOST + "/", wait_until="load")
            tag = name + ("-reduced" if a.reduced else "")
            now = 0.0
            for t in sorted(a.times):
                page.wait_for_timeout(max(0, t - now) * 1000)
                now = t
                page.screenshot(path=str(out / f"{tag}-{t:g}s.png"))
            for s in a.scroll or []:
                page.evaluate("s => scrollTo({top: s * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant'})", s)
                page.wait_for_timeout(1500)
                page.screenshot(path=str(out / f"{tag}-scroll{round(s * 100)}.png"))
            page.evaluate("scrollTo(500, scrollY)")
            size = page.evaluate("[document.documentElement.scrollWidth, document.documentElement.clientWidth, scrollX, document.documentElement.scrollHeight, innerHeight]")
            if size[2] > 0:
                problems.append(f"{name}: scrolls sideways by {size[2]:g}px")
            print(f"{name}: page {size[0]}x{size[3]}, screen {size[1]}x{size[4]}")
            ctx.close()
        browser.close()

    print("screenshots:", out)
    for line in dict.fromkeys(problems):
        print("PROBLEM", line)
    print("no problems reported" if not problems else f"{len(dict.fromkeys(problems))} problem(s)")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
