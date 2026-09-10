"""生成 Vidtill 的 1200x630 Open Graph 分享图。"""

from PIL import Image, ImageDraw, ImageFont
import glob
import os

W, H = 1200, 630
BG = (10, 10, 15)
AMBER = (251, 191, 36)
ORANGE = (249, 115, 22)
WHITE = (250, 250, 250)
MUTED = (161, 161, 170)

img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img, "RGBA")

# 背景渐变光晕
for i in range(0, W, 2):
    t = i / W
    r = int(10 + 20 * (1 - abs(t - 0.2)))
    draw.line([(i, 0), (i, H)], fill=(r, 10, 15))


def pick_font(candidates, size):
    for pattern in candidates:
        for p in glob.glob(pattern):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


BOLD = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
    "/System/Library/Fonts/SFNS.ttf",
]
REG = [
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
    "/System/Library/Fonts/SFNS.ttf",
]

f_logo = pick_font(BOLD, 64)
f_title = pick_font(BOLD, 66)
f_sub = pick_font(REG, 30)
f_chip = pick_font(BOLD, 24)
f_small = pick_font(REG, 24)

# 顶部 logo 区
draw.rounded_rectangle([72, 62, 132, 122], radius=16, fill=ORANGE)
draw.rounded_rectangle([82, 72, 122, 112], radius=8, fill=BG)
draw.polygon([(97, 84), (97, 100), (111, 92)], fill=AMBER)

draw.text((152, 70), "Vidtill", font=f_logo, fill=WHITE)

# 主标题
draw.text((72, 190), "Free Online Video", font=f_title, fill=WHITE)
draw.text((72, 268), "Frame Extractor", font=f_title, fill=AMBER)

# 副标题
draw.text(
    (72, 366),
    "Extract frames from any video — right in your browser.",
    font=f_sub,
    fill=MUTED,
)
draw.text(
    (72, 408),
    "No upload. No registration. No watermark. 100% private.",
    font=f_sub,
    fill=MUTED,
)

# 特性标签
chips = ["Batch extraction", "Storyboard", "GIF / WebP", "Smart crop"]
x = 72
y = 480
for label in chips:
    bbox = draw.textbbox((0, 0), label, font=f_chip)
    tw = bbox[2] - bbox[0]
    pad_x, pad_y = 22, 14
    w = tw + pad_x * 2
    h = (bbox[3] - bbox[1]) + pad_y * 2
    draw.rounded_rectangle([x, y, x + w, y + h], radius=h // 2,
                           fill=(245, 158, 11, 38), outline=(245, 158, 11, 130), width=2)
    draw.text((x + pad_x, y + pad_y - bbox[1]), label, font=f_chip, fill=AMBER)
    x += w + 14

# 底部域名
draw.line([(72, 566), (W - 72, 566)], fill=(63, 63, 70), width=2)
draw.text((72, 582), "vidtill.com", font=f_small, fill=MUTED)

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "og-image.png")
img.save(out, "PNG", optimize=True)
print("wrote", os.path.normpath(out), img.size)
