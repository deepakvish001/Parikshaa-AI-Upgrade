"""The tables of the lab "Mandi prices" (content/labs/mandi-prices): prices we made up, from a fixed seed.

    python3 docs/content/tools/lab_mandi.py     (needs numpy and pandas)

Writes mandi.csv, the learner's, and other.csv, the second table a check also runs on: other rows, and one mandi more,
so an answer that names the mandis by hand does not hold there. Run again, it writes the same bytes.
"""
import pathlib

import numpy as np
import pandas as pd

OUT = pathlib.Path(__file__).resolve().parents[3] / "content" / "labs" / "mandi-prices"
MANDIS = [("Lasalgaon", "Maharashtra", 0), ("Pimpalgaon", "Maharashtra", 60), ("Kolar", "Karnataka", 260), ("Hubballi", "Karnataka", 150), ("Indore", "Madhya Pradesh", -90), ("Mandsaur", "Madhya Pradesh", -160), ("Azadpur", "Delhi", 420)]
# A crop's usual price, and how each month moves it.
CROPS = {
    "Onion": (1650, [1.02, 0.9, 0.78, 0.7, 0.74, 0.86, 0.98, 1.12, 1.34, 1.62, 1.78, 1.4]),
    "Tomato": (1400, [0.8, 0.75, 0.8, 0.9, 1.1, 1.5, 1.9, 1.5, 1.1, 1, 0.95, 0.85]),
    "Potato": (1200, [0.8, 0.75, 0.8, 0.9, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.2, 1]),
    "Garlic": (7200, [1.2, 1.1, 0.8, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15]),
}


def table(seed, rows, more=()):
    r = np.random.default_rng(seed)
    mandis = MANDIS + list(more)
    day = pd.Timestamp("2025-01-01") + pd.to_timedelta(np.sort(r.integers(0, 365, rows)), "D")
    m = r.integers(0, len(mandis), rows)
    crop = r.choice(list(CROPS), rows, p=[0.4, 0.25, 0.22, 0.13])
    price = np.array([CROPS[k][0] * CROPS[k][1][d.month - 1] + mandis[i][2] for k, d, i in zip(crop, day, m)]) * r.normal(1, 0.11, rows)
    frame = pd.DataFrame({"date": day, "mandi": [mandis[i][0] for i in m], "state": [mandis[i][1] for i in m], "crop": crop, "price": (price / 10).round() * 10, "arrivals": np.clip(r.gamma(2.2, 190, rows), 5, None).round().astype(int)})
    frame.loc[r.random(rows) < 0.041, "price"] = np.nan
    return frame


if __name__ == "__main__":
    for name, frame in (("mandi.csv", table(7, 12_000)), ("other.csv", table(91, 3_000, [("Solapur", "Maharashtra", 40)]))):
        (OUT / name).write_bytes(frame.to_csv(index=False, lineterminator="\n", float_format="%.0f").encode())
        print(name, len(frame), "rows")
