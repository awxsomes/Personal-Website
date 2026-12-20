"""
build_photos.py: turns the originals in photos-src/ into web-ready photos.

    python tools/build_photos.py               # build everything
    python tools/build_photos.py --compare DIR # also write before/after sheets to DIR

How to add a photo
------------------
1. Drop the original (JPEG/PNG/HEIC exported as JPEG) into photos-src/.
2. Run the script once. Any new file is added to the end of photos.json
   with an empty caption.
3. Fill in caption / date / place / alt in photos.json (all optional except alt,
   which screen readers use) and run the script again.

Each entry in photos.json:
    file      source file name in photos-src/
    caption   short line shown under the photo
    date      free text, e.g. "Aug 2026" (left out if empty)
    place     free text (left out if empty)
    alt       description for screen readers
    feature   pages where the photo also appears: "projects", "experience", "connect"
    edit      optional per-photo tweaks, on top of the gentle house grade:
                exposure   stops, e.g. 0.3
                shadows    0..1  lift dark areas
                highlights 0..1  pull bright areas back
                contrast   -1..1 extra S-curve
                warmth     -1..1 cooler / warmer
                vibrance   -1..1 extra colour in muted areas
                straighten degrees (crops the edges automatically)
                crop       [left, top, right, bottom] as fractions to trim
              set "edit": false to publish the photo exactly as shot.

Output: assets/photos/<name>-<width>.webp (480 / 960 / 1600 wide) and
photos.data.js, which the site reads. Never edit photos.data.js by hand.
"""

import io
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "photos-src"
OUT = ROOT / "assets" / "photos"
LIST = ROOT / "photos.json"
DATA = ROOT / "photos.data.js"
WIDTHS = [480, 960, 1600]
QUALITY = 76
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}

# the gentle "house" grade every photo gets unless edit is false
HOUSE = {"contrast": 0.08, "vibrance": 0.08}

SRGB = ImageCms.createProfile("sRGB")


def to_srgb(im):
    icc = im.info.get("icc_profile")
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            if "srgb" not in ImageCms.getProfileDescription(src).lower():
                im = ImageCms.profileToProfile(im, src, SRGB, outputMode="RGB")
        except Exception:
            pass
    return im.convert("RGB")


def lin(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)


def unlin(x):
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * np.power(np.clip(x, 0, None), 1 / 2.4) - 0.055)


def smoothstep(x):
    return x * x * (3 - 2 * x)


def grade(im, e):
    a = np.asarray(im, dtype=np.float32) / 255.0

    ev = e.get("exposure", 0)
    if ev:
        a = unlin(np.clip(lin(a) * (2 ** ev), 0, 1))

    warmth = e.get("warmth", 0)
    if warmth:
        a[..., 0] *= 1 + 0.05 * warmth
        a[..., 2] *= 1 - 0.05 * warmth
        a = np.clip(a, 0, 1)

    # tone work on luminance, then scale rgb so colours keep their hue
    L = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    L2 = L.copy()
    s = e.get("shadows", 0)
    if s:
        L2 = L2 + s * 1.6 * L2 * (1 - L2) ** 3
    h = e.get("highlights", 0)
    if h:
        L2 = L2 - h * 1.6 * L2 ** 3 * (1 - L2)
    c = e.get("contrast", 0)
    if c:
        L2 = np.clip((1 - c) * L2 + c * smoothstep(np.clip(L2, 0, 1)), 0, 1)
    ratio = np.where(L > 1e-4, L2 / np.maximum(L, 1e-4), 1.0)[..., None]
    a = np.clip(a * ratio, 0, 1)

    v = e.get("vibrance", 0)
    if v:
        m = a.mean(axis=2, keepdims=True)
        sat = (a.max(axis=2, keepdims=True) - a.min(axis=2, keepdims=True))
        a = np.clip(m + (a - m) * (1 + v * (1 - sat) ** 2), 0, 1)

    return Image.fromarray((a * 255 + 0.5).astype(np.uint8), "RGB")


def straighten(im, deg):
    if not deg:
        return im
    w, h = im.size
    r = im.rotate(-deg, resample=Image.BICUBIC, expand=False)
    # largest centred rectangle with the same aspect that has no empty corners
    t = math.radians(abs(deg))
    k = 1 / (math.cos(t) + max(w / h, h / w) * math.sin(t))
    cw, ch = w * k, h * k
    return r.crop((round((w - cw) / 2), round((h - ch) / 2), round((w + cw) / 2), round((h + ch) / 2)))


def crop(im, box):
    if not box:
        return im
    w, h = im.size
    l, t, r, b = box
    return im.crop((round(w * l), round(h * t), round(w * (1 - r)), round(h * (1 - b))))


def process(entry):
    im = Image.open(SRC / entry["file"])
    im = ImageOps.exif_transpose(im)
    im = to_srgb(im)
    e = entry.get("edit", {})
    if e is not False:
        e = e or {}
        im = straighten(im, e.get("straighten", 0))
        im = crop(im, e.get("crop"))
        tweaks = dict(HOUSE)
        for k, val in e.items():
            if k in ("contrast", "vibrance"):
                tweaks[k] = tweaks.get(k, 0) + val
            elif k not in ("straighten", "crop"):
                tweaks[k] = val
        im = grade(im, tweaks)
    return im


def slug(entry):
    return Path(entry["file"]).stem.lower().replace(" ", "-")


def build(compare_dir=None):
    entries = json.loads(LIST.read_text(encoding="utf-8")) if LIST.exists() else []
    known = {e["file"] for e in entries}
    for f in sorted(SRC.iterdir()):
        if f.suffix.lower() in EXTS and f.name not in known:
            entries.append({"file": f.name, "caption": "", "date": "", "place": "", "alt": "", "feature": []})
            print(f"  + added {f.name} to photos.json (fill in its caption and alt)")
    LIST.write_text(json.dumps(entries, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    OUT.mkdir(parents=True, exist_ok=True)
    data, made = [], set()
    for entry in entries:
        if not (SRC / entry["file"]).exists():
            print(f"  ! missing {entry['file']}, skipped")
            continue
        im = process(entry)
        name = slug(entry)
        w, h = im.size
        widths = [x for x in WIDTHS if x < w] + [min(w, WIDTHS[-1])]
        widths = sorted(set(widths))
        for x in widths:
            y = round(h * x / w)
            r = im.resize((x, y), Image.LANCZOS) if x != w else im.copy()
            r = r.filter(ImageFilter.UnsharpMask(radius=0.7, percent=30, threshold=3))
            path = OUT / f"{name}-{x}.webp"
            r.save(path, "WEBP", quality=QUALITY, method=6, icc_profile=ImageCms.ImageCmsProfile(SRGB).tobytes())
            made.add(path.name)
        avg = im.resize((1, 1), Image.BOX).getpixel((0, 0))
        data.append({
            "id": name, "w": w, "h": h, "sizes": widths,
            "caption": entry.get("caption", ""), "date": entry.get("date", ""),
            "place": entry.get("place", ""), "alt": entry.get("alt", "") or entry.get("caption", ""),
            "feature": entry.get("feature", []), "color": "#%02x%02x%02x" % avg,
        })
        if compare_dir:
            before = to_srgb(ImageOps.exif_transpose(Image.open(SRC / entry["file"])))
            pair_h = 700
            b = before.resize((round(before.width * pair_h / before.height), pair_h), Image.LANCZOS)
            a = im.resize((round(im.width * pair_h / im.height), pair_h), Image.LANCZOS)
            sheet = Image.new("RGB", (b.width + a.width + 12, pair_h), "white")
            sheet.paste(b, (0, 0)); sheet.paste(a, (b.width + 12, 0))
            Path(compare_dir).mkdir(parents=True, exist_ok=True)
            sheet.save(Path(compare_dir) / f"{name}.jpg", quality=88)
        print(f"  ✓ {name} ({w}×{h})")

    for f in OUT.glob("*.webp"):  # clear out photos that were removed
        if f.name not in made:
            f.unlink()

    DATA.write_text(
        "/* generated by tools/build_photos.py from photos.json. Do not edit by hand. */\n"
        "window.PHOTOS = " + "[\n" + ",\n".join(" " + json.dumps(d, ensure_ascii=False) for d in data) + "\n]" + ";\n",
        encoding="utf-8",
    )
    total = sum(f.stat().st_size for f in OUT.glob("*.webp")) // 1024
    print(f"done: {len(data)} photos, {total} KB in assets/photos/")


if __name__ == "__main__":
    args = sys.argv[1:]
    build(args[args.index("--compare") + 1] if "--compare" in args else None)
