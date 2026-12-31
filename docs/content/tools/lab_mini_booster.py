"""The tables of the lab "Build a mini booster" (content/labs/mini-booster): wheat fields we made up, from a fixed seed.

    python3 docs/content/tools/lab_mini_booster.py     (needs numpy)

Writes farms.csv, the learner's, with the yield of each field, and new.csv, fields whose yield is to be guessed;
other-farms.csv and other-new.csv are the second pair a check also runs on, from another district where fields give more and
heat comes earlier. answers.csv and answers-other.csv hold the yields of the new fields. The yield is a sum of many parts:
some rise and flatten, some have a best value in the middle, late sowing and heat hurt only past a point, a wet field loses
at one step, and nitrogen helps only where there is water. Then noise. Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("mini-booster")
HEAD = ["field", "rain", "waterings", "sown", "nitrogen", "seed_rate", "carbon", "ph", "heat", "weeds"]
#        all fields give, best nitrogen, heat hurts from, days of sowing without loss, noise
HERE = dict(base=1.00, best=62, hot=27.0, late=22, noise=0.90)
THERE = dict(base=1.28, best=54, hot=25.5, late=16, noise=0.85)


def fields(seed, count, first, base, best, hot, late, noise):
    r = np.random.default_rng(seed)
    rain = np.clip(r.gamma(4.5, 17, count), 4, 220).round().astype(int)
    waterings = np.clip(r.binomial(7, 0.5, count) + (r.random(count) < 0.3) - (r.random(count) < 0.15), 0, 7).astype(int)
    sown = np.clip(r.gamma(5, 5, count), 0, 65).round().astype(int)
    nitrogen = np.clip(r.normal(best - 4, 19, count), 8, 125).round().astype(int)
    seed_rate = np.clip(r.normal(41, 7, count), 20, 65).round().astype(int)
    carbon = np.clip(r.gamma(9, 0.058, count), 0.15, 1.3).round(2)
    ph = np.clip(r.normal(7.4, 0.55, count), 5.6, 9.2).round(1)
    heat = np.clip(r.normal(hot - 0.4, 1.9, count), 19, 35).round(1)
    weeds = np.clip(r.gamma(1.6, 14, count), 0, 140).round().astype(int)
    water = 1 - np.exp(-(rain + 24 * waterings) / 62)
    crop = 5.5 + 9.0 * water
    crop -= np.where(rain > 125, 1.9, 0)
    crop -= 0.115 * np.clip(sown - late, 0, None)
    crop += np.where(waterings >= 3, 1.0, 0.35) * 2.8 * (1 - ((nitrogen - best) / 34) ** 2).clip(-1.6)
    crop -= 1.6 * np.clip(np.abs(seed_rate - 42) / 12, 0, 1.6) ** 2
    crop += 2.6 * np.tanh((carbon - 0.45) / 0.16)
    crop -= 1.7 * np.clip(np.abs(ph - 7.1) - 0.3, 0, 1.6)
    crop -= 0.85 * np.clip(heat - hot, 0, None)
    crop -= 0.42 * np.sqrt(weeds)
    crop = np.clip(base * (crop + 4.5) + r.normal(0, noise, count), 0.6, None).round(1)
    return [(first + i, rain[i], waterings[i], sown[i], nitrogen[i], seed_rate[i], f"{carbon[i]:.2f}", ph[i], heat[i], weeds[i], crop[i]) for i in range(count)]


def write_answers(path, values):
    path.write_bytes(("\n".join(map(str, values)) + "\n").encode())


if __name__ == "__main__":
    for farms, new, answers, seed, count, first, world in (("farms.csv", "new.csv", "answers.csv", 3, 1_600, 1_001, HERE), ("other-farms.csv", "other-new.csv", "answers-other.csv", 8, 1_500, 7_001, THERE)):
        rows = fields(seed, count + 400, first, **world)
        write(OUT / farms, HEAD + ["crop"], rows[:count])
        write(OUT / new, HEAD, [row[:-1] for row in rows[count:]])
        write_answers(OUT / answers, [row[-1] for row in rows[count:]])
        print(farms, count, "rows,", new, len(rows) - count, "rows")
