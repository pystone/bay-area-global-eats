from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parent
ASSET_DIR = ROOT / "assets"
ASSET_DIR.mkdir(exist_ok=True)


THEMES = {
    "myanmar": ("#f5c46a", "#2f7f6f", "salad"),
    "ethiopia-eritrea": ("#cf684f", "#7f3b24", "injera"),
    "afghanistan": ("#e0a245", "#5b7d92", "rice"),
    "pakistan": ("#d55a37", "#315a43", "stew"),
    "peru": ("#f3c84d", "#d74834", "ceviche"),
    "philippines": ("#e5753f", "#285d78", "sisig"),
    "guam-chamorro": ("#61b5aa", "#d04d3f", "kelaguen"),
    "laos": ("#77a552", "#d85c37", "larb"),
    "cambodia": ("#83a7c9", "#c44e36", "noodle"),
    "georgia": ("#d98948", "#9c3d2e", "khachapuri"),
    "portugal": ("#4f8f9f", "#d6a33e", "cod"),
    "morocco": ("#bc5d3f", "#447a5d", "tagine"),
    "iran-persia": ("#a14d5e", "#416c77", "fesenjan"),
    "el-salvador": ("#8bb56f", "#c04d3f", "pupusa"),
    "turkey": ("#c5533d", "#385f74", "kebab"),
}


def hex_to_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))


def blend(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return tuple(round(a[i] * (1 - t) + b[i] * t) for i in range(3))


def draw_background(draw: ImageDraw.ImageDraw, size: tuple[int, int], base: str, accent: str) -> None:
    w, h = size
    base_rgb = hex_to_rgb(base)
    accent_rgb = hex_to_rgb(accent)
    for y in range(h):
        t = y / max(1, h - 1)
        row = blend(blend(base_rgb, (255, 250, 238), 0.42), blend(accent_rgb, (33, 39, 42), 0.18), t)
        draw.line([(0, y), (w, y)], fill=row)
    for x in range(-80, w, 140):
        draw.line([(x, 0), (x + 260, h)], fill=(255, 255, 255, 28), width=2)


def soft_shadow(img: Image.Image, box: tuple[int, int, int, int]) -> None:
    shadow = Image.new("RGBA", img.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.ellipse(box, fill=(21, 24, 24, 90))
    shadow = shadow.filter(ImageFilter.GaussianBlur(22))
    img.alpha_composite(shadow)


def plate(draw: ImageDraw.ImageDraw, img: Image.Image, box: tuple[int, int, int, int], fill=(252, 248, 238)) -> None:
    x0, y0, x1, y1 = box
    soft_shadow(img, (x0 + 14, y0 + 20, x1 + 14, y1 + 22))
    draw.ellipse(box, fill=fill, outline=(235, 225, 205), width=7)
    inset = 34
    draw.ellipse((x0 + inset, y0 + inset, x1 - inset, y1 - inset), outline=(226, 216, 196), width=3)


def scatter(draw: ImageDraw.ImageDraw, rnd: random.Random, box, palette, count=80, radius=(3, 9)) -> None:
    x0, y0, x1, y1 = box
    cx = (x0 + x1) / 2
    cy = (y0 + y1) / 2
    rx = (x1 - x0) / 2
    ry = (y1 - y0) / 2
    for _ in range(count):
        for _ in range(30):
            x = rnd.uniform(x0, x1)
            y = rnd.uniform(y0, y1)
            if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 0.9:
                r = rnd.randint(*radius)
                fill = rnd.choice(palette)
                draw.ellipse((x - r, y - r, x + r, y + r), fill=fill)
                break


def leaf(draw, x, y, w, h, fill, angle=0):
    points = []
    for i in range(16):
        t = i / 15
        yy = y + (t - 0.5) * h
        width = math.sin(t * math.pi) * w / 2
        points.append((x - width, yy))
    for i in range(15, -1, -1):
        t = i / 15
        yy = y + (t - 0.5) * h
        width = math.sin(t * math.pi) * w / 2
        points.append((x + width, yy))
    if angle:
        ca, sa = math.cos(angle), math.sin(angle)
        points = [((px - x) * ca - (py - y) * sa + x, (px - x) * sa + (py - y) * ca + y) for px, py in points]
    draw.polygon(points, fill=fill)


def draw_salad(draw, rnd, box):
    scatter(draw, rnd, box, ["#477b47", "#6fa25d", "#b2be65", "#6b3f2f"], 120, (5, 13))
    x0, y0, x1, y1 = box
    for _ in range(30):
        leaf(draw, rnd.randint(x0, x1), rnd.randint(y0, y1), 22, 62, rnd.choice(["#2f7f58", "#7ca75a", "#9ab35c"]), rnd.uniform(-1.6, 1.6))
    for _ in range(32):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.ellipse((x - 9, y - 9, x + 9, y + 9), fill=rnd.choice(["#d24834", "#f0c65a", "#efe0b7", "#5b3427"]))


def draw_injera(draw, rnd, box):
    x0, y0, x1, y1 = box
    draw.ellipse(box, fill="#c79a69", outline="#a8774d", width=4)
    for _ in range(170):
        x, y = rnd.randint(x0 + 18, x1 - 18), rnd.randint(y0 + 18, y1 - 18)
        if ((x - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 2 + ((y - (y0 + y1) / 2) / ((y1 - y0) / 2)) ** 2 < 0.82:
            draw.ellipse((x - 2, y - 2, x + 2, y + 2), fill="#9b6d4c")
    colors = ["#8b2e28", "#d69b28", "#4d7f39", "#c15133", "#6a3e2e"]
    for i, c in enumerate(colors):
        angle = i / len(colors) * math.tau
        cx = (x0 + x1) / 2 + math.cos(angle) * 120
        cy = (y0 + y1) / 2 + math.sin(angle) * 78
        draw.ellipse((cx - 70, cy - 45, cx + 70, cy + 45), fill=c)
        scatter(draw, rnd, (int(cx - 55), int(cy - 35), int(cx + 55), int(cy + 35)), ["#f2d788", "#f5eee0", "#4f2b1f"], 16, (3, 7))


def draw_rice(draw, rnd, box):
    scatter(draw, rnd, box, ["#fff4cf", "#f2dfaa", "#e6c476"], 250, (2, 6))
    x0, y0, x1, y1 = box
    for _ in range(50):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.rounded_rectangle((x - 4, y - 18, x + 8, y + 18), radius=5, fill="#e87832")
    for _ in range(28):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.ellipse((x - 7, y - 5, x + 7, y + 5), fill="#5c3024")
    for _ in range(18):
        x, y = rnd.randint(x0 + 60, x1 - 60), rnd.randint(y0 + 50, y1 - 40)
        draw.rounded_rectangle((x - 28, y - 18, x + 28, y + 20), radius=10, fill="#7d4a32")


def draw_stew(draw, rnd, box, sauce="#8f362d"):
    draw.ellipse(box, fill=sauce, outline="#6e251f", width=5)
    scatter(draw, rnd, box, ["#c98d4a", "#e3c66a", "#5e3929", "#f3e1ba"], 70, (6, 14))
    x0, y0, x1, y1 = box
    for _ in range(25):
        leaf(draw, rnd.randint(x0, x1), rnd.randint(y0, y1), 11, 35, "#5e9a52", rnd.uniform(-1.2, 1.2))


def draw_ceviche(draw, rnd, box):
    draw.ellipse(box, fill="#f8f1df", outline="#d9c49b", width=5)
    x0, y0, x1, y1 = box
    scatter(draw, rnd, box, ["#f7f3e5", "#f0d26e", "#f6b35e", "#fff7ee"], 105, (7, 15))
    for _ in range(26):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.arc((x - 30, y - 20, x + 30, y + 20), 20, 155, fill="#a83346", width=5)
    for _ in range(18):
        leaf(draw, rnd.randint(x0, x1), rnd.randint(y0, y1), 10, 42, "#338f62", rnd.uniform(-1.5, 1.5))


def draw_sisig(draw, rnd, box):
    draw.ellipse(box, fill="#262a2b", outline="#16191a", width=8)
    inset = (box[0] + 28, box[1] + 30, box[2] - 28, box[3] - 28)
    scatter(draw, rnd, inset, ["#7a3c28", "#9f5732", "#c1753b", "#543022"], 160, (6, 12))
    cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
    draw.ellipse((cx - 66, cy - 54, cx + 66, cy + 54), fill="#fff7df")
    draw.ellipse((cx - 24, cy - 22, cx + 24, cy + 26), fill="#e7a72e")
    for _ in range(20):
        leaf(draw, rnd.randint(inset[0], inset[2]), rnd.randint(inset[1], inset[3]), 9, 28, "#4c9b52", rnd.uniform(-1, 1))


def draw_kelaguen(draw, rnd, box):
    x0, y0, x1, y1 = box
    leaf(draw, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, "#2d8b64", 0)
    scatter(draw, rnd, (x0 + 30, y0 + 35, x1 - 30, y1 - 25), ["#f7ead1", "#f1d1a6", "#ffffff", "#d7553f"], 120, (4, 9))
    for _ in range(18):
        leaf(draw, rnd.randint(x0, x1), rnd.randint(y0, y1), 12, 46, "#2f784e", rnd.uniform(-1.4, 1.4))
    draw.ellipse((x1 - 120, y1 - 115, x1 - 20, y1 - 20), fill="#b63d35")
    scatter(draw, rnd, (x1 - 112, y1 - 108, x1 - 28, y1 - 28), ["#b63d35", "#fff0db"], 60, (2, 4))


def draw_larb(draw, rnd, box):
    x0, y0, x1, y1 = box
    for _ in range(18):
        leaf(draw, rnd.randint(x0, x1), rnd.randint(y0, y1), 42, 95, "#72a751", rnd.uniform(-2, 2))
    scatter(draw, rnd, (x0 + 42, y0 + 34, x1 - 42, y1 - 34), ["#b9794a", "#e4c073", "#5a8c44", "#efe7cf"], 150, (4, 10))
    for _ in range(30):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.ellipse((x - 5, y - 5, x + 5, y + 5), fill="#c43f2c")


def draw_noodle(draw, rnd, box):
    draw.ellipse(box, fill="#d9a252", outline="#9a6b3d", width=5)
    x0, y0, x1, y1 = box
    inner = (x0 + 25, y0 + 25, x1 - 25, y1 - 25)
    draw.ellipse(inner, fill="#d69d53")
    for _ in range(34):
        y = rnd.randint(inner[1], inner[3])
        x = rnd.randint(inner[0], inner[2] - 120)
        draw.arc((x, y - 22, x + 145, y + 22), 0, 180, fill="#f4e4b5", width=4)
    scatter(draw, rnd, inner, ["#6c3e2f", "#f6efe0", "#4f9958", "#d94b34"], 65, (4, 11))


def draw_khachapuri(draw, rnd, box):
    x0, y0, x1, y1 = box
    draw.ellipse((x0 + 25, y0 + 55, x1 - 25, y1 - 55), fill="#b96d35")
    draw.ellipse((x0 + 64, y0 + 88, x1 - 64, y1 - 88), fill="#f1d889")
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    draw.ellipse((cx - 34, cy - 30, cx + 34, cy + 36), fill="#eaa62e")
    for _ in range(7):
        px, py = rnd.randint(x0 + 10, x1 - 10), rnd.randint(y0 + 20, y1 - 20)
        draw.ellipse((px - 30, py - 24, px + 30, py + 24), fill="#d1b18f", outline="#8b6e56", width=2)


def draw_cod(draw, rnd, box):
    scatter(draw, rnd, box, ["#f0d16b", "#f8e8b1", "#fff7d9"], 170, (5, 12))
    x0, y0, x1, y1 = box
    for _ in range(40):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.rounded_rectangle((x - 20, y - 9, x + 20, y + 9), radius=6, fill="#f8f4e6")
    for _ in range(16):
        x, y = rnd.randint(x0, x1), rnd.randint(y0, y1)
        draw.ellipse((x - 12, y - 8, x + 12, y + 8), fill="#2f2f2a")
    draw.ellipse((x0 + 60, y0 + 50, x0 + 150, y0 + 125), fill="#fff6df")
    draw.ellipse((x0 + 90, y0 + 74, x0 + 124, y0 + 110), fill="#e9a62c")


def draw_tagine(draw, rnd, box):
    x0, y0, x1, y1 = box
    draw.ellipse((x0, y0 + 90, x1, y1), fill="#a6402e", outline="#763024", width=6)
    draw.polygon([(x0 + 95, y0 + 105), ((x0 + x1) / 2, y0 - 30), (x1 - 95, y0 + 105)], fill="#c96d3f")
    draw.ellipse((x0 + 95, y0 + 88, x1 - 95, y0 + 130), fill="#dd8a52")
    scatter(draw, rnd, (x0 + 65, y0 + 130, x1 - 65, y1 - 28), ["#d9a245", "#8b4a2e", "#4f7d48", "#e7d66a"], 85, (6, 15))


def draw_pupusa(draw, rnd, box):
    x0, y0, x1, y1 = box
    for cx in (x0 + 130, x1 - 130):
        draw.ellipse((cx - 118, y0 + 62, cx + 118, y1 - 68), fill="#e4b45e", outline="#bc813c", width=5)
        scatter(draw, rnd, (cx - 94, y0 + 86, cx + 94, y1 - 88), ["#f0cd83", "#c8863f"], 38, (4, 10))
    scatter(draw, rnd, (x0 + 200, y0 + 30, x1 - 200, y0 + 145), ["#e8f0d8", "#c53b30", "#7c9b52"], 70, (5, 12))
    draw.ellipse((x0 + 40, y1 - 130, x0 + 150, y1 - 35), fill="#b3322c")


def draw_kebab(draw, rnd, box):
    x0, y0, x1, y1 = box
    draw.ellipse((x0 + 25, y0 + 50, x1 - 25, y1 - 35), fill="#e7c184")
    for row in range(3):
        y = y0 + 95 + row * 70
        draw.line((x0 + 70, y, x1 - 70, y + 20), fill="#8c5a34", width=7)
        for i in range(7):
            x = x0 + 95 + i * 65
            draw.rounded_rectangle((x - 25, y - 20, x + 25, y + 28), radius=12, fill=rnd.choice(["#9b3f2a", "#bf5a32", "#78402d"]))
    scatter(draw, rnd, (x0 + 45, y1 - 110, x1 - 45, y1 - 35), ["#4d9652", "#d7442c", "#f0e4c0"], 40, (5, 12))


STYLE_DRAWERS = {
    "salad": draw_salad,
    "injera": draw_injera,
    "rice": draw_rice,
    "stew": draw_stew,
    "ceviche": draw_ceviche,
    "sisig": draw_sisig,
    "kelaguen": draw_kelaguen,
    "larb": draw_larb,
    "noodle": draw_noodle,
    "khachapuri": draw_khachapuri,
    "cod": draw_cod,
    "tagine": draw_tagine,
    "fesenjan": lambda d, r, b: draw_stew(d, r, b, "#7a2e36"),
    "pupusa": draw_pupusa,
    "kebab": draw_kebab,
}


def draw_dish(slug: str, size=(1280, 820)) -> Image.Image:
    base, accent, style = THEMES[slug]
    rnd = random.Random(slug)
    img = Image.new("RGBA", size, (255, 255, 255, 255))
    draw = ImageDraw.Draw(img, "RGBA")
    draw_background(draw, size, base, accent)
    dish_box = (190, 125, size[0] - 190, size[1] - 105)
    if style not in {"tagine", "kelaguen"}:
        plate(draw, img, dish_box)
        inner = (dish_box[0] + 88, dish_box[1] + 82, dish_box[2] - 88, dish_box[3] - 76)
    else:
        inner = (dish_box[0] + 70, dish_box[1] + 70, dish_box[2] - 70, dish_box[3] - 60)
    STYLE_DRAWERS[style](draw, rnd, inner)
    img = img.filter(ImageFilter.UnsharpMask(radius=1.4, percent=110, threshold=3))
    return img.convert("RGB")


def make_hero() -> Image.Image:
    size = (1680, 940)
    img = Image.new("RGBA", size, (255, 255, 255, 255))
    draw = ImageDraw.Draw(img, "RGBA")
    draw_background(draw, size, "#e6b15a", "#315f66")
    placements = [
        ("myanmar", (60, 80, 540, 390)),
        ("ethiopia-eritrea", (515, 35, 1010, 365)),
        ("peru", (1010, 70, 1580, 420)),
        ("georgia", (145, 420, 685, 830)),
        ("morocco", (650, 395, 1115, 850)),
        ("turkey", (1080, 430, 1650, 845)),
    ]
    for slug, box in placements:
        base, accent, style = THEMES[slug]
        rnd = random.Random(f"hero-{slug}")
        if style not in {"tagine", "kelaguen"}:
            plate(draw, img, box)
            inner = (box[0] + 52, box[1] + 46, box[2] - 52, box[3] - 44)
        else:
            inner = (box[0] + 36, box[1] + 36, box[2] - 36, box[3] - 34)
        STYLE_DRAWERS[style](draw, rnd, inner)
    overlay = Image.new("RGBA", size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for x in range(size[0]):
        alpha = int(120 * (1 - x / size[0]) ** 1.9)
        od.line([(x, 0), (x, size[1])], fill=(22, 28, 28, alpha))
    img.alpha_composite(overlay)
    return img.convert("RGB")


def main() -> None:
    for slug in THEMES:
        draw_dish(slug).save(ASSET_DIR / f"{slug}.png", optimize=True)
    make_hero().save(ASSET_DIR / "hero-atlas.png", optimize=True)


if __name__ == "__main__":
    main()
