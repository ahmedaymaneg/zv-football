#!/usr/bin/env python3
"""Bake the ZV UI font atlases from a system font.

Outputs, per weight:
  Assets/Resources/zvfont_<weight>.bytes  raw RGBA atlas (loaded as a TextAsset in Unity)
  Assets/Resources/zvfont_<weight>.json   glyph metrics

Nothing is downloaded: the source is the DejaVu Sans family already installed on the
build machine, which covers Latin, Arabic and the Arabic Presentation Forms block the
shaper maps onto.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

WEIGHTS = {
    "reg": "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "bold": "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
}
SIZE = 64
PAD = 2
OUT = "Assets/Resources"

SYMBOLS = [0x00D7, 0x00B0, 0x2022, 0x2026, 0x2190, 0x2191, 0x2192, 0x2193,
           0x25B6, 0x2605, 0x2713, 0x00AB, 0x00BB, 0x2039, 0x203A, 0x2013, 0x2014]


def charset(font):
    from fontTools.ttLib import TTFont
    tt = TTFont(font, fontNumber=0, lazy=True)
    cmap = set()
    for t in tt["cmap"].tables:
        cmap |= set(t.cmap.keys())
    wanted = list(range(0x20, 0x7F))
    wanted += list(range(0xFE70, 0xFF00))
    wanted += list(range(0x0621, 0x064B))
    wanted += [0x0640, 0x0651, 0x0652, 0x0670, 0x060C, 0x061B, 0x061F, 0x066A, 0x066B, 0x066C]
    wanted += list(range(0x0660, 0x066A))
    wanted += SYMBOLS
    out = []
    for c in wanted:
        if c in cmap and c not in out:
            out.append(c)
    return out


def bake(weight, path):
    f = ImageFont.truetype(path, SIZE)
    ascent, descent = f.getmetrics()
    line_h = ascent + descent
    chars = charset(path)
    glyphs = {}
    for c in chars:
        ch = chr(c)
        adv = f.getlength(ch)
        img = Image.new("L", (SIZE * 3, SIZE * 3), 0)
        d = ImageDraw.Draw(img)
        d.text((SIZE, SIZE), ch, font=f, fill=255)
        bbox = img.getbbox()
        if bbox is None:
            glyphs[c] = {"adv": adv, "w": 0, "h": 0, "ox": 0, "oy": 0, "img": None}
            continue
        crop = img.crop(bbox)
        glyphs[c] = {
            "adv": adv,
            "w": crop.width,
            "h": crop.height,
            "ox": bbox[0] - SIZE,
            "oy": ascent - (bbox[1] - SIZE),
            "img": crop,
        }

    # shelf packing
    order = sorted(glyphs.items(), key=lambda kv: -kv[1]["h"])
    tex_w = 1024
    x = PAD
    y = PAD
    shelf = 0
    placed = {}
    for c, g in order:
        if g["img"] is None:
            continue
        w = g["w"] + PAD
        h = g["h"] + PAD
        if x + w > tex_w:
            x = PAD
            y += shelf
            shelf = 0
        placed[c] = (x, y)
        g["x"], g["y"] = x, y
        x += w
        shelf = max(shelf, h)
    tex_h = ((y + shelf + PAD + 31) // 32) * 32
    atlas = Image.new("RGBA", (tex_w, tex_h), (255, 255, 255, 0))
    for c, (px, py) in placed.items():
        g = glyphs[c]
        ink = g["img"]
        white = Image.new("RGBA", ink.size, (255, 255, 255, 255))
        white.putalpha(ink)
        atlas.paste(white, (px, py))

    os.makedirs(OUT, exist_ok=True)
    raw = atlas.transpose(Image.FLIP_TOP_BOTTOM).tobytes()  # Unity textures are bottom-up
    with open(os.path.join(OUT, "zvfont_%s_raw.bytes" % weight), "wb") as fh:
        fh.write(raw)
    meta = {
        "size": SIZE,
        "lineHeight": line_h,
        "ascent": ascent,
        "descent": descent,
        "texW": tex_w,
        "texH": tex_h,
        "glyphs": [
            {"c": c, "x": g.get("x", 0), "y": g.get("y", 0), "w": g["w"], "h": g["h"],
             "adv": round(g["adv"], 2), "ox": g["ox"], "oy": g["oy"]}
            for c, g in sorted(glyphs.items())
        ],
    }
    with open(os.path.join(OUT, "zvfont_%s.json" % weight), "w") as fh:
        json.dump(meta, fh, separators=(",", ":"))
    print("%s: %d glyphs, atlas %dx%d, raw %d KB, line %d asc %d" % (
        weight, len(glyphs), tex_w, tex_h, len(raw) // 1024, line_h, ascent))


for w, p in WEIGHTS.items():
    bake(w, p)
