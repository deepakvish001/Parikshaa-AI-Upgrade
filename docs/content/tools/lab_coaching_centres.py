"""The table of the lab "Two coaching centres" (content/labs/coaching-centres): students we made up, from a fixed seed.

    python3 docs/content/tools/lab_coaching_centres.py     (needs numpy)

Writes results.csv, the learner's, and other.csv, the second table a check also runs on: other students, and a third kind of
them, who work beside the coaching. In both, Neem has the better pass rate for every kind of student and the worse one over
all, because it takes mostly those who find the exam hardest (Simpson's paradox); and the small batches have pass rates that
jump about by chance alone. Run again, it writes the same bytes.
"""
from statistics import NormalDist

import numpy as np
from lab_table import folder, write

OUT = folder("coaching-centres")
# For each centre: how many students, and for each kind its share of them and the percent of it that passes.
CENTRES = {"Gulmohar": (2_050, {"beginner": (24, 27), "repeater": (76, 58)}), "Neem": (2_550, {"beginner": (81, 35), "repeater": (19, 68)})}
OTHER = {"Gulmohar": (1_900, {"beginner": (22, 35), "repeater": (70, 63), "working": (8, 13)}), "Neem": (1_700, {"beginner": (55, 43), "repeater": (12, 74), "working": (33, 22)})}
CUT = 60


def results(seed, centres):
    r = np.random.default_rng(seed)
    rows = []
    for centre, (count, kinds) in centres.items():
        # Batches of 5 to 60 students, many of them small.
        sizes = []
        while sum(sizes) < count:
            sizes.append(int(np.clip(r.gamma(1.7, 14), 5, 60)))
        batch = np.repeat(np.arange(len(sizes)), sizes)[:count]
        names = list(kinds)
        share = np.array([kinds[k][0] for k in names], float)
        kind = r.choice(len(names), count, p=share / share.sum())
        # The score a student needs a normal curve for: so many percent of the kind reach the cut.
        middle = np.array([CUT - 0.5 + 13 * NormalDist().inv_cdf(kinds[k][1] / 100) for k in names])[kind]
        score = np.clip(r.normal(middle, 13).round(), 3, 100).astype(int)
        months = np.clip(r.normal(9, 1.8, count).round(), 3, 12).astype(int)
        rows += [(centre, f"{centre[0]}{b + 1:02d}", names[k], m, s, "yes" if s >= CUT else "no") for b, k, m, s in zip(batch, kind, months, score)]
    order = r.permutation(len(rows))
    return [(50_001 + n, *rows[i]) for n, i in enumerate(order)]


if __name__ == "__main__":
    head = ["student", "centre", "batch", "kind", "months", "score", "passed"]
    for name, seed, centres in (("results.csv", 31, CENTRES), ("other.csv", 72, OTHER)):
        made = results(seed, centres)
        write(OUT / name, head, made)
        print(name, len(made), "rows")
