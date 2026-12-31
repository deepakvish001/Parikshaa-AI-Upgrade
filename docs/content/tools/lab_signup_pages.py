"""The tables of the lab "Two sign-up pages" (content/labs/signup-pages): visits to a course site we made up, from fixed seeds.

    python3 docs/content/tools/lab_signup_pages.py     (needs numpy)

Writes visits.csv, the learner's, and other.csv, the second table a check also runs on: other visitors, fewer of them,
and one kind of device more. In both each visitor is sent to a page by chance, so the devices are shared out alike, and
the new page B gets a few more sign-ups in a hundred: a difference that is there and is not large. The lab's shuffles are
drawn in its own cell, from a fixed seed. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("signup-pages")
# Device, its share of the visitors, how many of a hundred sign up on page A.
DEVICES = [("phone", 0.71, 0.088), ("laptop", 0.24, 0.158), ("tablet", 0.05, 0.11)]
OTHER = [("phone", 0.66, 0.1), ("laptop", 0.22, 0.17), ("tablet", 0.07, 0.12), ("tv", 0.05, 0.05)]
WEEK = np.array([1.1, 1.05, 1, 1, 0.9, 1.15, 1.3])


def visits(seed, count, days, devices, lift):
    r = np.random.default_rng(seed)
    busy = WEEK[np.arange(days) % 7]
    day = np.sort(r.choice(days, count, p=busy / busy.sum())) + 1
    page = r.integers(0, 2, count)
    kind = r.choice(len(devices), count, p=[d[1] for d in devices])
    chance = np.array([d[2] for d in devices])[kind] + lift * page
    signed = (r.random(count) < chance).astype(int)
    return [(4001 + i, int(d), "AB"[p], devices[k][0], int(s)) for i, (d, p, k, s) in enumerate(zip(day, page, kind, signed))]


if __name__ == "__main__":
    for name, made in (("visits.csv", visits(15, 8640, 28, DEVICES, 0.018)), ("other.csv", visits(13, 5200, 21, OTHER, 0.022))):
        write(OUT / name, ["visitor", "day", "page", "device", "signed_up"], made)
        print(name, len(made), "rows")
