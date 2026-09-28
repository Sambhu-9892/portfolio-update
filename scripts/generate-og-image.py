#!/usr/bin/env python3
"""
Generates public/og.png — the 1200x630 social preview image.

This is a build-time convenience script, not part of the site bundle. Run it
only if you want to regenerate the placeholder artwork:

    python3 scripts/generate-og-image.py

Everything here is decorative: a dark grid background, a soft accent glow and
the name / role text. Replace public/og.png with your own design whenever you
like — nothing in the site depends on how it was produced.
"""

import math
import os

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1200, 630
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "og.png")

BG = (5, 7, 11)
CYAN = (34, 211, 238)
VIOLET = (167, 139, 250)
MIST_50 = (242, 245, 249)
MIST_300 = (139, 152, 171)
MIST_400 = (107, 119, 137)
INK_600 = (30, 38, 53)

SANS = "/usr/share/fonts/liberation-sans-fonts/LiberationSans-Regular.ttf"
SANS_BOLD = "/usr/share/fonts/liberation-sans-fonts/LiberationSans-Bold.ttf"
MONO = "/usr/share/fonts/liberation-mono-fonts/LiberationMono-Regular.ttf"


def font(path: str, size: int):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def mix(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def gradient(size, c1, c2):
    """Diagonal two-stop gradient."""
    base = Image.new("RGB", size, c1)
    draw = ImageDraw.Draw(base)
    w, h = size
    span = w + h
    for y in range(h):
        for_x = y / span
        draw.line([(0, y), (w, y)], fill=mix(c1, c2, for_x))
    return base


def add_glow(image, center, radius, color, strength=0.30):
    """Soft radial glow, drawn on an overlay so it composites additively-ish."""
    w, h = image.size
    glow = Image.new("L", (w, h), 0)
    gdraw = ImageDraw.Draw(glow)
    cx, cy = center
    steps = 48
    for i in range(steps, 0, -1):
        r = radius * i / steps
        alpha = int(strength * 255 * (1 - i / steps) ** 2)
        gdraw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=alpha)
    layer = Image.new("RGB", (w, h), color)
    return Image.composite(layer, image, glow.point(lambda v: v)).convert("RGB")


def main() -> None:
    img = gradient((WIDTH, HEIGHT), BG, (10, 14, 22))

    # Grid
    draw = ImageDraw.Draw(img, "RGBA")
    for x in range(0, WIDTH + 1, 60):
        draw.line([(x, 0), (x, HEIGHT)], fill=(*INK_600, 90), width=1)
    for y in range(0, HEIGHT + 1, 60):
        draw.line([(0, y), (WIDTH, y)], fill=(*INK_600, 90), width=1)

    img = add_glow(img, (980, 90), 420, CYAN, 0.22)
    img = add_glow(img, (250, 600), 380, VIOLET, 0.16)
    draw = ImageDraw.Draw(img, "RGBA")

    # Accent rule
    draw.rounded_rectangle([80, 150, 88, 330], radius=4, fill=(*CYAN, 230))

    # Eyebrow
    draw.text((120, 168), "// PORTFOLIO", font=font(MONO, 22), fill=(*CYAN, 235))

    # Name
    draw.text((120, 214), "Samyam Bista", font=font(SANS_BOLD, 74), fill=MIST_50)

    # Role
    role = "Cybersecurity & DevOps Enthusiast"
    draw.text((124, 312), role, font=font(MONO, 30), fill=(*CYAN, 245))

    # Tagline
    draw.text(
        (124, 372),
        "Building secure systems and automating infrastructure.",
        font=font(SANS, 27),
        fill=MIST_300,
    )

    # Domain chips
    chips = ["CYBERSECURITY", "DEVOPS", "CLOUD", "NETWORKING"]
    x = 124
    chip_font = font(MONO, 19)
    for chip in chips:
        width = int(draw.textlength(chip, font=chip_font)) + 30
        draw.rounded_rectangle([x, 440, x + width, 480], radius=8, outline=(*CYAN, 90), width=1, fill=(*CYAN, 16))
        draw.text((x + 15, 450), chip, font=chip_font, fill=mix(MIST_300, CYAN, 0.35))
        x += width + 14

    # Footer line
    draw.text(
        (124, 540),
        "Kubernetes · Docker · AWS · Linux · Networking · SAST",
        font=font(MONO, 20),
        fill=MIST_400,
    )

    # Monogram badge
    draw.rounded_rectangle([WIDTH - 220, 500, WIDTH - 80, 560], radius=14, outline=(*CYAN, 70), width=2, fill=(*CYAN, 14))
    draw.text((WIDTH - 194, 512), "SB", font=font(SANS_BOLD, 36), fill=CYAN)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"Wrote {os.path.abspath(OUT)} ({WIDTH}x{HEIGHT})")


if __name__ == "__main__":
    main()
