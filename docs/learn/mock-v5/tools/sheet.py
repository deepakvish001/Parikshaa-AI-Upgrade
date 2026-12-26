# python3 tools/sheet.py <shots dir (2x)>: the overview pictures in screens/
import sys
from PIL import Image, ImageDraw, ImageFont
S = sys.argv[1]; BG = (246, 246, 246); INK = (20, 20, 22); PAD = 48
import glob
font = lambda n: ImageFont.truetype(next(iter(glob.glob("/usr/share/fonts/truetype/*/DejaVuSans-Bold.ttf") or glob.glob("/usr/share/fonts/truetype/*/*Bold.ttf"))), n)
NAMES = {"omr": "OMR Sheet", "rollcall": "Roll Call", "blank": "Fill in the Blank"}
PAGES = [("landing", "Home page"), ("login", "Login / Sign up"), ("today", "Student dashboard"), ("admin", "Admin dashboard"), ("problem-wrong", "Problem: wrong answer"), ("problem-accepted", "Problem: accepted")]
def shot(d, p, w, h, out, theme="light"):
    im = Image.open(f"{S}/{d}/{p}-{w}-{theme}.png").convert("RGB")
    return im.crop((0, 0, w * 2, h * 2)).resize((out, out * h // w), Image.LANCZOS)
for d, name in NAMES.items():
    W, H = 1240, 1240 * 900 // 1440
    c = Image.new("RGB", (2 * W + 3 * PAD, 110 + 3 * (H + 90) + PAD // 2), BG); g = ImageDraw.Draw(c)
    g.text((PAD, 34), name, font=font(52), fill=INK)
    for i, (p, t) in enumerate(PAGES):
        x, y = PAD + (i % 2) * (W + PAD), 130 + (i // 2) * (H + 90)
        g.text((x, y), t, font=font(28), fill=INK); c.paste(shot(d, p, 1440, 900, W), (x, y + 46)); g.rectangle((x, y + 46, x + W, y + 46 + H), outline=(190, 190, 190))
    c.save(f"screens/{d}-computer.jpg", quality=88)
W, H = 520, 520 * 844 // 390
P = [("landing", "Home"), ("login", "Login"), ("today", "Dashboard"), ("problem-wrong", "Problem")]
c = Image.new("RGB", (4 * W + 5 * PAD, 3 * (H + 130) + PAD), BG); g = ImageDraw.Draw(c)
for r, (d, name) in enumerate(NAMES.items()):
    y = PAD // 2 + r * (H + 130)
    g.text((PAD, y + 12), f"{name}, phone", font=font(40), fill=INK)
    for i, (p, t) in enumerate(P): c.paste(shot(d, p, 390, 844, W), (PAD + i * (W + PAD), y + 84))
c.save("screens/phone.jpg", quality=88)
W, H = 1000, 625
c = Image.new("RGB", (3 * W + 4 * PAD, 130 + H + PAD), BG); g = ImageDraw.Draw(c)
for i, (d, name) in enumerate(NAMES.items()):
    x = PAD + i * (W + PAD); g.text((x, 50), f"{name}, dark", font=font(36), fill=INK); c.paste(shot(d, "today", 1440, 900, W, "dark"), (x, 120))
c.save("screens/dark.jpg", quality=88)
