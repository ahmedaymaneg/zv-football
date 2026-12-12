#!/usr/bin/env python3
"""Reference implementation of the ZV Arabic shaper + bidi layout.
The C# in Assets/Scripts/UI/TextShaper.cs follows this exactly. This file renders a
proof sheet so the atlas and the joining table can be checked by eye."""
import json
from PIL import Image

# letter -> (isolated, final, initial, medial) presentation forms (None = not available)
FORMS = {
    0x0621: (0xFE80, None, None, None),
    0x0622: (0xFE81, 0xFE82, None, None),
    0x0623: (0xFE83, 0xFE84, None, None),
    0x0624: (0xFE85, 0xFE86, None, None),
    0x0625: (0xFE87, 0xFE88, None, None),
    0x0626: (0xFE89, 0xFE8A, 0xFE8B, 0xFE8C),
    0x0627: (0xFE8D, 0xFE8E, None, None),
    0x0628: (0xFE8F, 0xFE90, 0xFE91, 0xFE92),
    0x0629: (0xFE93, 0xFE94, None, None),
    0x062A: (0xFE95, 0xFE96, 0xFE97, 0xFE98),
    0x062B: (0xFE99, 0xFE9A, 0xFE9B, 0xFE9C),
    0x062C: (0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0),
    0x062D: (0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4),
    0x062E: (0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8),
    0x062F: (0xFEA9, 0xFEAA, None, None),
    0x0630: (0xFEAB, 0xFEAC, None, None),
    0x0631: (0xFEAD, 0xFEAE, None, None),
    0x0632: (0xFEAF, 0xFEB0, None, None),
    0x0633: (0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4),
    0x0634: (0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8),
    0x0635: (0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC),
    0x0636: (0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0),
    0x0637: (0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4),
    0x0638: (0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8),
    0x0639: (0xFEC9, 0xFECA, 0xFECB, 0xFECC),
    0x063A: (0xFECD, 0xFECE, 0xFECF, 0xFED0),
    0x0641: (0xFED1, 0xFED2, 0xFED3, 0xFED4),
    0x0642: (0xFED5, 0xFED6, 0xFED7, 0xFED8),
    0x0643: (0xFED9, 0xFEDA, 0xFEDB, 0xFEDC),
    0x0644: (0xFEDD, 0xFEDE, 0xFEDF, 0xFEE0),
    0x0645: (0xFEE1, 0xFEE2, 0xFEE3, 0xFEE4),
    0x0646: (0xFEE5, 0xFEE6, 0xFEE7, 0xFEE8),
    0x0647: (0xFEE9, 0xFEEA, 0xFEEB, 0xFEEC),
    0x0648: (0xFEED, 0xFEEE, None, None),
    0x0649: (0xFEEF, 0xFEF0, None, None),
    0x064A: (0xFEF1, 0xFEF2, 0xFEF3, 0xFEF4),
}
LAM = 0x0644
LIGATURES = {0x0622: (0xFEF5, 0xFEF6), 0x0623: (0xFEF7, 0xFEF8),
             0x0625: (0xFEF9, 0xFEFA), 0x0627: (0xFEFB, 0xFEFC)}
DUAL = set(k for k, v in FORMS.items() if v[3] is not None)
JOINABLE = set(FORMS.keys())
MARKS = set([0x064B, 0x064C, 0x064D, 0x064E, 0x064F, 0x0650, 0x0651, 0x0652, 0x0670, 0x0640])


def shape_arabic(s):
    """Return the presentation-form codepoints of an Arabic run, in logical order."""
    out = []
    i = 0
    n = len(s)
    while i < n:
        c = ord(s[i])
        if c == LAM and i + 1 < n and ord(s[i + 1]) in LIGATURES:
            prev = ord(s[i - 1]) if i > 0 else 0
            joins_prev = prev in DUAL
            iso, fin = LIGATURES[ord(s[i + 1])]
            out.append(fin if joins_prev else iso)
            i += 2
            continue
        if c in FORMS:
            prev = ord(s[i - 1]) if i > 0 else 0
            nxt = ord(s[i + 1]) if i + 1 < n else 0
            joins_prev = prev in DUAL
            joins_next = c in DUAL and nxt in JOINABLE
            iso, fin, ini, med = FORMS[c]
            if joins_prev and joins_next and med is not None:
                out.append(med)
            elif joins_prev and fin is not None:
                out.append(fin)
            elif joins_next and ini is not None:
                out.append(ini)
            else:
                out.append(iso)
            i += 1
            continue
        out.append(c)
        i += 1
    return out


def is_rtl_char(c):
    return (0x0600 <= c <= 0x06FF) or (0xFE70 <= c <= 0xFEFF)


def is_digit(c):
    return (0x30 <= c <= 0x39) or (0x0660 <= c <= 0x0669) or (0x06F0 <= c <= 0x06F9)


def is_num_sep(c):
    return c in (0x2D, 0x2013, 0x3A, 0x2F, 0x2E, 0x2C, 0x25, 0x2B)


def is_neutral(c):
    return c in (0x20, 0x2D, 0x2E, 0x3A, 0x21, 0x3F, 0x2C, 0x28, 0x29, 0x00AB, 0x00BB,
                 0x2013, 0x2014, 0x2022, 0x2026, 0x00D7, 0x060C, 0x061F, 0x066B, 0x066C)


def layout_runs(s):
    """Split into visual runs, RTL paragraph: returns list of (text, is_rtl) in
    left-to-right visual order."""
    tokens = []
    i = 0
    n = len(s)
    while i < n:
        c = ord(s[i])
        if is_digit(c):
            j = i
            while j < n:
                ch = ord(s[j])
                if is_digit(ch):
                    j += 1
                    continue
                if is_num_sep(ch):
                    k = j + 1
                    while k < n and s[k] == " ":
                        k += 1
                    if k < n and is_digit(ord(s[k])):
                        j = k
                        continue
                    break
                if ch == 0x20:
                    k = j
                    while k < n and s[k] == " ":
                        k += 1
                    if k < n and is_num_sep(ord(s[k])):
                        m = k + 1
                        while m < n and s[m] == " ":
                            m += 1
                        if m < n and is_digit(ord(s[m])):
                            j = m
                            continue
                    break
                break
            tokens.append((s[i:j], "num"))
            i = j
            continue
        if is_rtl_char(c) and not is_neutral(c):
            j = i
            while j < n and is_rtl_char(ord(s[j])) and not is_neutral(ord(s[j])):
                j += 1
            tokens.append(("".join(s[i:j]), "rtl"))
            i = j
        elif is_neutral(c):
            j = i
            while j < n and is_neutral(ord(s[j])):
                j += 1
            tokens.append(("".join(s[i:j]), "neutral"))
            i = j
        else:
            j = i
            while j < n and not is_rtl_char(ord(s[j])) and not is_neutral(ord(s[j])):
                j += 1
            tokens.append(("".join(s[i:j]), "ltr"))
            i = j
    has_rtl = any(kind == "rtl" for _, kind in tokens)
    if not has_rtl:
        return [(t, k) for t, k in tokens]
    # logical order -> visual: reverse token order, reverse glyph order inside rtl runs
    visual = []
    for text, kind in reversed(tokens):
        if kind == "rtl":
            glyphs = shape_arabic(text)
            visual.append(("".join(chr(g) for g in reversed(glyphs)), "rtl"))
        else:
            visual.append((text, kind))
    return visual


def render_line(meta, atlas, s, scale=1.0):
    runs = layout_runs(s)
    # measure
    def adv(ch):
        g = GLYPHS.get(ord(ch))
        return g["adv"] * scale if g else meta["size"] * 0.3 * scale
    width = sum(adv(ch) for text, _ in runs for ch in text)
    height = meta["lineHeight"] * scale
    img = Image.new("RGBA", (int(width) + 20, int(height) + 20), (12, 16, 24, 255))
    x = 10
    baseline = 10 + meta["ascent"] * scale
    for text, _ in runs:
        for ch in text:
            g = GLYPHS.get(ord(ch))
            if g is None:
                x += meta["size"] * 0.3 * scale
                continue
            if g["w"] > 0:
                gx, gy, gw, gh = int(g["x"]), int(g["y"]), int(g["w"]), int(g["h"])
                cell = atlas.crop((gx, gy, gx + gw, gy + gh))
                if scale != 1.0:
                    cell = cell.resize((max(1, int(gw * scale)), max(1, int(gh * scale))), Image.LANCZOS)
                px = int(x + g["ox"] * scale)
                py = int(baseline - g["oy"] * scale)
                img.alpha_composite(cell, (px, py))
            x += g["adv"] * scale
    return img


if __name__ == "__main__":
    meta = json.load(open("Assets/Resources/zvfont_bold.json"))
    GLYPHS = {g["c"]: g for g in meta["glyphs"]}
    raw = open("Assets/Resources/zvfont_bold_raw.bytes", "rb").read()
    atlas = Image.frombytes("RGBA", (meta["texW"], meta["texH"]), raw).transpose(Image.FLIP_TOP_BOTTOM)
    lines = [
        "ZV Football",
        "كورة من ورا الستار",
        "الفريق 4 - 3 - 3",
        "النتيجة 2 - 1",
        "الدقيقة 90:00",
        "باقة 5 نجوم - 500 كوينز",
        "الملعب والفيزياء والعرضة والصوت",
        "ابدأ المباراة",
        "لا إله إلا الله",
    ]
    imgs = [render_line(meta, atlas, s, 0.6) for s in lines]
    W = max(i.width for i in imgs)
    H = sum(i.height for i in imgs) + 10
    sheet = Image.new("RGBA", (W, H), (8, 10, 14, 255))
    y = 0
    for i in imgs:
        sheet.alpha_composite(i, (0, y))
        y += i.height
    sheet.convert("RGB").save("/tmp/shape_sheet.png")
    print("saved /tmp/shape_sheet.png", sheet.size)
