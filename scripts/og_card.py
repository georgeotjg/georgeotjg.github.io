#!/usr/bin/env python3
"""Generate a clean 1200x630 Open Graph preview card for georgeotjg.github.io."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "img" / "og-card.png"
PORTRAIT = ROOT / "public" / "img" / "jorge.jpg"
POSTER = ROOT / "public" / "media" / "tdgl_diode_hero_dark_poster.jpg"

W, H = 1200, 630

# Earthsong-dark / Drive-warm hybrid consistent with site hero
BG = (30, 26, 22)          # #1e1a16
PANEL = (41, 37, 32)       # #292520
INK = (242, 228, 206)      # #f2e4ce
MUTED = (196, 174, 146)    # #c4ae92
ACCENT = (245, 174, 46)    # #f5ae2e
WINE = (201, 66, 52)       # #c94234
RULE = (78, 68, 56)

def load_font(candidates, size):
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

SERIF_BOLD = [
    "/usr/share/fonts/TTF/Crimson-Bold.ttf",
    "/usr/share/fonts/OTF/Crimson-Bold.otf",
    "/usr/share/fonts/noto/NotoSerif-Bold.ttf",
    "/usr/share/fonts/TTF/DejaVuSerif-Bold.ttf",
]
SANS_REG = [
    "/usr/share/fonts/TTF/Inter-Regular.ttf",
    "/usr/share/fonts/inter/Inter-Regular.ttf",
    "/usr/share/fonts/noto/NotoSans-Regular.ttf",
    "/usr/share/fonts/TTF/DejaVuSans.ttf",
]
SANS_BOLD = [
    "/usr/share/fonts/TTF/Inter-SemiBold.ttf",
    "/usr/share/fonts/TTF/Inter-Bold.ttf",
    "/usr/share/fonts/noto/NotoSans-Bold.ttf",
    "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
]
MONO = [
    "/usr/share/fonts/TTF/DejaVuSansMono.ttf",
    "/usr/share/fonts/noto/NotoSansMono-Regular.ttf",
]

img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img)

# Subtle top accent bar matching header gradient
for x in range(W):
    t = x / W
    if t < 0.45:
        u = t / 0.45
        c = tuple(int(WINE[i] * (1 - u) + ACCENT[i] * u) for i in range(3))
    else:
        u = (t - 0.45) / 0.55
        c = tuple(int(ACCENT[i] * (1 - u) + BG[i] * u) for i in range(3))
    draw.line([(x, 0), (x, 5)], fill=c)

# Right preview panel showing a crisp crop of the 3D superconducting diode render
if POSTER.exists():
    p = Image.open(POSTER).convert("RGB")
    # Crop cleanly around the 3D superconducting diode panel (exclude lower caption b)
    pw, ph = p.size
    crop = p.crop((int(pw * 0.015), int(ph * 0.168), int(pw * 0.56), int(ph * 0.605)))
    box_w, box_h = 468, 315
    crop = crop.resize((box_w, box_h), Image.Resampling.LANCZOS)
    px, py = W - box_w - 56, 138
    draw.rounded_rectangle([px - 2, py - 2, px + box_w + 2, py + box_h + 2], radius=12, outline=RULE, width=2)
    mask = Image.new("L", (box_w, box_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, box_w, box_h], radius=10, fill=255)
    img.paste(crop, (px, py), mask)
    f_cap = load_font(MONO, 14)
    draw.text((px, py + box_h + 14), "juliaTDGL 3D · 2-band vortex diode", fill=MUTED, font=f_cap)

# Left portrait + identity
lx = 60
if PORTRAIT.exists():
    av = Image.open(PORTRAIT).convert("RGB")
    s = min(av.size)
    av = av.crop(((av.width - s) // 2, (av.height - s) // 2, (av.width + s) // 2, (av.height + s) // 2))
    av = av.resize((84, 84), Image.Resampling.LANCZOS)
    mask = Image.new("L", (84, 84), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, 84, 84], radius=12, fill=255)
    img.paste(av, (lx, 64), mask)
    draw.rounded_rectangle([lx, 64, lx + 84, 64 + 84], radius=12, outline=MUTED, width=2)

f_kicker = load_font(MONO, 17)
f_name = load_font(SERIF_BOLD, 54)
f_role = load_font(SANS_BOLD, 24)
f_body = load_font(SANS_REG, 20)
f_foot = load_font(MONO, 17)

draw.text((lx + 104, 82), "PHYSICIST · UNAL", fill=ACCENT, font=f_kicker)
draw.text((lx + 104, 110), "georgeotjg.github.io", fill=MUTED, font=f_kicker)

draw.text((lx, 180), "Jorge Alfredo", fill=INK, font=f_name)
draw.text((lx, 240), "Robles Calderón", fill=INK, font=f_name)

draw.text((lx, 326), "Experimental Materials · Scientific Software", fill=ACCENT, font=f_role)
draw.text((lx, 360), "Applied Data & Geospatial Systems", fill=ACCENT, font=f_role)

draw.text((lx, 422), "Oxide synthesis & XRD/UV-Vis · 3D multiband", fill=MUTED, font=f_body)
draw.text((lx, 450), "superconductors (juliaTDGL) · TDDFT · Optics", fill=MUTED, font=f_body)
draw.text((lx, 478), "Field GPS/PostGIS · Time-series QC & diagnostics", fill=MUTED, font=f_body)

draw.line([(lx, 542), (W - 60, 542)], fill=RULE, width=1)
draw.text((lx, 564), "2 Open Preprints · juliaTDGL v2.2.0 · B.Sc. Physics (5.0/5.0 Thesis)", fill=INK, font=f_foot)

OUT.parent.mkdir(parents=True, exist_ok=True)
img.save(OUT, optimize=True)
print(f"Saved {OUT} ({OUT.stat().st_size} bytes)")
