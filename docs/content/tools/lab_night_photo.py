"""The pictures of the lab "A small photo" (content/labs/night-photo): two night scenes drawn by this program.

    python3 docs/content/tools/lab_night_photo.py     (needs numpy)

Writes photo.csv, the learner's, and other.csv, the second one a check also runs on: another street, another size, and
no pixel that is quite white. A line is a row of pixels, whole numbers from 0 (black) to 255 (white) with spaces between
them. In both, every lit window is 3 by 4 pixels and lies below row 32, the moon lies above it, and nothing but the
moon and the windows is brighter than 180. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("night-photo")


def scene(seed, rows, columns, moon, houses, white, lit_share):
    """houses: (left, right, top) of each. white: the brightest a pixel may be."""
    r = np.random.default_rng(seed)
    y, x = np.mgrid[:rows, :columns]
    # The sky is a little lighter towards the street, and there is a glow around the moon.
    away = np.hypot(y - moon[0], x - moon[1])
    sky = 18 + 26 * y / rows + 46 * np.exp(-np.clip(away - moon[2], 0, None) / 5)
    picture = np.where(away <= moon[2], 246 - 26 * (np.hypot(y - moon[0] - 2, x - moon[1] + 3) < 2.4), sky)
    windows = 0
    for left, right, top in houses:
        picture[top:, left:right] = r.integers(56, 92)
        for a in range(top + 3, rows - 8, 7):
            for b in range(left + 2, right - 4, 6):
                lit = a >= 32 and r.random() < lit_share
                picture[a:a + 4, b:b + 3] = r.integers(214, 238) if lit else 30
                windows += lit
    picture[rows - 4:] = 48
    picture = picture + r.normal(0, 7, picture.shape)
    picture = np.clip(picture.round(), 0, white).astype(int)
    # Exactly 180 is nobody's: more than 180 and at least 180 are the same pixels.
    return np.where(picture == 180, 179, picture), windows


if __name__ == "__main__":
    first = scene(12, 72, 96, (15, 75, 8), [(2, 23, 24), (25, 42, 36), (44, 69, 29), (71, 94, 38)], 255, 0.42)
    second = scene(77, 64, 120, (14, 76, 7), [(3, 27, 27), (30, 47, 33), (50, 80, 22), (82, 98, 36), (100, 118, 29)], 243, 0.36)
    for name, (picture, windows) in (("photo.csv", first), ("other.csv", second)):
        write(OUT / name, ["pixels"], [(" ".join(map(str, row)),) for row in picture])
        print(name, *picture.shape, "with", windows, "lit windows")
