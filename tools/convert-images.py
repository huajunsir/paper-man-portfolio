#!/usr/bin/env python3
"""Convert Figma original images to web-optimized webp, organized by section.

Usage: python tools/convert-images.py
Reads the mapping from tools/image-map.json:
  { "section-name": [ {"hash": "<sha1>", "name": "cover-room", "maxw": 2400}, ... ] }
Input : assets/Figma-11111-原始素材-2026-08-10/original-images/<hash>.<jpg|png>
Output: public/assets/img/<section>/<name>.webp
"""
import json, os, sys
from PIL import Image

SRC = "assets/Figma-11111-原始素材-2026-08-10/original-images"
OUT = "public/assets/img"
DEFAULT_MAXW = 1600
QUALITY = 82

def find_src(hash_):
    for ext in (".jpg", ".jpeg", ".png"):
        p = os.path.join(SRC, hash_ + ext)
        if os.path.exists(p):
            return p
    matches = [f for f in os.listdir(SRC) if f.startswith(hash_)]
    return os.path.join(SRC, matches[0]) if matches else None

def main():
    with open("tools/image-map.json", encoding="utf-8") as f:
        mapping = json.load(f)
    total_in = total_out = n = 0
    for section, images in mapping.items():
        os.makedirs(os.path.join(OUT, section), exist_ok=True)
        for img in images:
            src = find_src(img["hash"])
            if not src:
                print(f"!! missing source for {img['hash']} ({section}/{img['name']})")
                continue
            maxw = img.get("maxw", DEFAULT_MAXW)
            dst = os.path.join(OUT, section, img["name"] + ".webp")
            im = Image.open(src)
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA")
                bg = Image.new("RGB", im.size, tuple(img.get("bg", (15, 12, 9))))
                bg.paste(im, mask=im.split()[-1])
                im = bg
            elif im.mode != "RGB":
                im = im.convert("RGB")
            w, h = im.size
            if w > maxw:
                im = im.resize((maxw, round(h * maxw / w)), Image.LANCZOS)
            im.save(dst, "WEBP", quality=QUALITY, method=6)
            si, so = os.path.getsize(src), os.path.getsize(dst)
            total_in += si; total_out += so; n += 1
            print(f"ok {section}/{img['name']}.webp  {w}x{h}->{im.size[0]}x{im.size[1]}  {si//1024}KB->{so//1024}KB")
    print(f"\n{n} images: {total_in/1e6:.1f}MB -> {total_out/1e6:.1f}MB")

if __name__ == "__main__":
    sys.exit(main())
