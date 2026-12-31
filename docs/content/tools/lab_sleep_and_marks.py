"""The table of the lab "Sleep and marks" (content/labs/sleep-and-marks): students we made up, from a fixed seed.

    python3 docs/content/tools/lab_sleep_and_marks.py     (needs numpy)

Writes students.csv, the learner's, and other.csv, the second table a check also runs on: other students, some of whom live
in a third way, as paying guests. In both, marks are best near 7 hours of sleep and fall on both sides, so their correlation
is near 0; study helps and the phone hurts; tea does nothing, but those who live in the hostel drink more of it and also
study more; and somebody typed the phone in minutes, not hours. Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("sleep-and-marks")
# How many of 100 students live so; and their usual study hours, cups of tea, and marks before the rest is counted.
LIVES = [("home", 58, 2.6, 1.3, 57.0), ("hostel", 42, 4.1, 3.4, 68.0)]
OTHER = [("home", 44, 2.5, 1.2, 56.0), ("hostel", 33, 4.2, 3.3, 68.0), ("pg", 23, 3.4, 2.4, 62.0)]


def students(seed, count, lives, minutes):
    r = np.random.default_rng(seed)
    share = np.array([v[1] for v in lives], float)
    which = r.choice(len(lives), count, p=share / share.sum())
    study0, tea0, marks0 = (np.array([v[i] for v in lives], float)[which] for i in (2, 3, 4))
    sleep = np.clip(r.normal(7, 1.35, count), 3, 11).round(1)
    study = np.clip(r.gamma(9, study0 / 9), 0, 12).round(1)
    phone = np.clip(r.gamma(7, 3.6 / 7, count) - 0.15 * (study - study0), 0.2, 12).round(1)
    tea = np.clip(r.normal(tea0, 0.85, count), 0, 8).round(1)
    marks = marks0 + 3.6 * (study - study0) - 2.6 * (phone - 3.6) - 2.5 * (sleep - 7) ** 2 + 4 + r.normal(0, 7.5, count)
    marks = np.clip(marks.round(), 4, 100).astype(int)
    # Typed in minutes: these belong to students whose marks are ordinary.
    near = np.flatnonzero((abs(marks - marks.mean()) < 3) & (phone > 2.5) & (phone < 5.5))
    for at, m in zip(r.choice(near, len(minutes), replace=False), minutes):
        phone[at] = m
    name = np.array([v[0] for v in lives])[which]
    year = r.choice([1, 2, 3, 4], count, p=[0.3, 0.27, 0.23, 0.2])
    return [(3_001 + i, year[i], name[i], sleep[i], study[i], phone[i], tea[i], marks[i]) for i in range(count)]


if __name__ == "__main__":
    head = ["student", "year", "lives", "sleep", "study", "phone", "tea", "marks"]
    for name, seed, count, lives, minutes in (("students.csv", 64, 2_600, LIVES, [240]), ("other.csv", 19, 2_100, OTHER, [210, 300])):
        write(OUT / name, head, students(seed, count, lives, minutes))
        print(name, count, "rows")
