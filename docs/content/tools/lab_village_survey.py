"""The tables of the lab "Ask a few homes" (content/labs/village-survey): all homes of a town we made up, from fixed seeds.

    python3 docs/content/tools/lab_village_survey.py     (needs numpy)

Writes homes.csv, the learner's, and other.csv, the second table a check also runs on: another town with fewer homes and
one ward more. In both the file goes ward by ward, a home near the main road spends more than one far from it, and a few
homes spend very much. The lab's samples are drawn in its own cells, from fixed seeds. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("village-survey")
# Ward, its share of the homes, how far from the main road they lie (metres, on average), what a home there spends.
WARDS = [("Bazaar", 0.12, 110, 1.18), ("Station Side", 0.17, 230, 1.08), ("Temple Street", 0.14, 420, 1.0), ("Lake View", 0.2, 780, 0.94), ("Old Fields", 0.21, 1150, 0.86), ("Mill Colony", 0.16, 620, 0.9)]
OTHER = [("Bazaar", 0.1, 120, 1.25), ("Station Side", 0.15, 260, 1.1), ("Temple Street", 0.12, 400, 1.0), ("Lake View", 0.17, 820, 0.9), ("Old Fields", 0.2, 1200, 0.84), ("Mill Colony", 0.13, 600, 0.92), ("River End", 0.13, 1500, 0.8)]


def homes(seed, count, wards, usual):
    r = np.random.default_rng(seed)
    ward = np.sort(r.choice(len(wards), count, p=[w[1] for w in wards]))
    far = np.array([w[2] for w in wards], float)[ward]
    level = np.array([w[3] for w in wards])[ward]
    road = np.clip(far * r.gamma(4, 0.25, count), 5, None).round(-1).astype(int)
    people = 1 + r.binomial(9, 0.36, count)
    near = 1 + 0.22 * np.exp(-road / 300)
    spend = usual * level * near * (0.42 + 0.135 * people) * r.lognormal(0, 0.3, count)
    spend = np.where(r.random(count) < 0.015, spend * r.uniform(2, 3.5, count), spend)
    return [(i + 1, wards[w][0], int(m), int(n), int(s)) for i, (w, m, n, s) in enumerate(zip(ward, road, people, spend.round(-1)))]


if __name__ == "__main__":
    for name, made in (("homes.csv", homes(18, 6200, WARDS, 6900)), ("other.csv", homes(64, 4100, OTHER, 5600))):
        write(OUT / name, ["home", "ward", "road_m", "people", "spend"], made)
        print(name, len(made), "rows")
