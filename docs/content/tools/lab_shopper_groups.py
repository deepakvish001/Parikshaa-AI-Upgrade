"""The table of the lab "Kinds of shoppers" (content/labs/shopper-groups): customers we made up, from a fixed seed.

    python3 docs/content/tools/lab_shopper_groups.py     (needs numpy)

Writes shoppers.csv, the learner's, and other.csv, the second table a check also runs on: the same app in another city, with
other counts and one kind of shopper more. Each shopper comes from a kind (families who order all the time, big weekend
baskets, those who wait for an offer, those who have almost left) and strays from it, so the kinds overlap a little. The
kind is not in the table. The bill is in rupees and so in the hundreds, the shares are between 0 and 1: without one scale
the bill decides every distance. Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("shopper-groups")
# How many of 100; orders in 90 days, average bill in rupees, share of orders on a weekend, items in a basket, days since the last order, share bought on offer.
KINDS = {
    "steady": (17, 640, 0.30, 11, 5, 0.22),
    "weekend": (6.5, 1650, 0.74, 25, 12, 0.24),
    "offer": (8, 420, 0.36, 8, 13, 0.70),
    "leaving": (2.6, 560, 0.34, 9, 52, 0.30),
    "snack": (31, 150, 0.12, 3, 3, 0.10),
}
HERE = [("steady", 34), ("offer", 28), ("weekend", 21), ("leaving", 17)]
THERE = [("steady", 27), ("offer", 22), ("weekend", 17), ("leaving", 15), ("snack", 19)]


def shoppers(seed, count, kinds, first, dearer=1.0):
    r = np.random.default_rng(seed)
    share = np.array([s for _, s in kinds], float)
    of = np.array([KINDS[k] for k, _ in kinds])[r.choice(len(kinds), count, p=share / share.sum())]
    orders = np.clip(r.gamma(14, of[:, 0] / 14), 1, None).round().astype(int)
    items = np.clip(of[:, 3] * r.lognormal(0, 0.24, count), 1, None)
    bill = of[:, 1] * dearer * (items / of[:, 3]) ** 0.6 * r.lognormal(0, 0.18, count)
    weekend = r.beta(9 * of[:, 2], 9 * (1 - of[:, 2]))
    last = np.clip(r.gamma(5, of[:, 4] / 5), 0, 89).round().astype(int)
    offer = r.beta(10 * of[:, 5], 10 * (1 - of[:, 5]))
    return [(first + i, orders[i], round(bill[i]), f"{weekend[i]:.2f}", f"{items[i]:.1f}", last[i], f"{offer[i]:.2f}") for i in range(count)]


if __name__ == "__main__":
    head = ["shopper", "orders", "bill", "weekend", "items", "last", "offer"]
    for name, seed, count, kinds, first, dearer in (("shoppers.csv", 31, 1_800, HERE, 20_001, 1.0), ("other.csv", 77, 1_650, THERE, 50_001, 1.12)):
        write(OUT / name, head, shoppers(seed, count, kinds, first, dearer))
        print(name, count, "rows")
