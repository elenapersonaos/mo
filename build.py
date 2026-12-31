#!/usr/bin/env python3
"""Rebuild the static Mo preview using the Python 3.9+ standard library."""
from argparse import ArgumentParser
from base64 import b64encode
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
PUBLIC = ROOT / "public"
# CSS order is intentional. The phone artwork needs its config before main.js.
STYLES = (
    "page", "creative", "product", "feeds", "memes", "learn", "mobile",
    "team", "campaign", "extras", "transitions", "demo",
)
SCRIPTS = (
    "landing-title-data", "landing-title", "clock", "brands", "weeks",
    "captions", "ads", "main", "feeds", "memes", "learn", "mobile",
    "team", "campaign", "extras",
)
TOKEN = re.compile(r"{{([a-z-]+)}}")
ASSET = re.compile(r"assets/[\w./-]+\.[a-zA-Z0-9]+")
TYPE = {
    ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4",
    ".ttf": "font/ttf", ".woff2": "font/woff2", ".avif": "image/avif",
}


def read(path):
    return (SRC / path).read_text(encoding="utf-8")


def render():
    parts = {f.stem: read(f) for f in (SRC / "icons").glob("*.svg")}
    for frag in (SRC / "sections").glob("*.html"):
        html = read(frag)
        if frag.stem in ("faq", "benefits"):
            html = html.replace("</details>\n<details>", "</details><details>")
            html = html.replace("</article>\n<article", "</article><article")
        parts[frag.stem] = TOKEN.sub(lambda m: parts[m[1]], html)
    parts["style"] = (
        read("styles/fonts.css") + read("styles/landing-title.css")
        + "\n".join(read(f"styles/{s}.css") for s in STYLES)
    )
    parts["script"] = "\n".join(read(f"scripts/{s}.js") for s in SCRIPTS)
    page = TOKEN.sub(lambda m: parts[m[1]], read("landing.html"))
    if TOKEN.search(page):
        raise ValueError("Check unexpanded placeholders in src/landing.html")
    return page


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compare the existing build to src without writing")
    parser.add_argument("--standalone", action="store_true", help="Also produce a single offline preview.html")
    args = parser.parse_args()
    page = render()
    assets = {}
    for name in sorted(set(ASSET.findall(page))):
        path = (SRC / name).resolve()
        if (SRC / "assets") not in path.parents or not path.is_file():
            raise SystemExit(f"Missing or invalid source asset: {name}")
        assets[name] = path.read_bytes()

    outputs = {PUBLIC / name: data for name, data in assets.items()}
    outputs[PUBLIC / "index.html"] = page.encode("utf-8")
    if args.standalone:
        def inline(match):
            name = match[0]
            mime = TYPE[Path(name).suffix.lower()]
            return f"data:{mime};base64," + b64encode(assets[name]).decode("ascii")
        outputs[ROOT / "preview.html"] = ASSET.sub(inline, page).encode("utf-8")
    for path, content in outputs.items():
        if args.check:
            if not path.is_file() or path.read_bytes() != content:
                raise SystemExit(f"Missing or stale file: {path.relative_to(ROOT)}. Rebuild with python3 build.py.")
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(content)
    print(("Verified" if args.check else "Built"), "public/index.html and", len(assets), "assets.")
    if args.standalone:
        print("Standalone copy: preview.html")


if __name__ == "__main__":
    main()
