"""The tables of the lab "A score too good" (content/labs/too-good-score): students of a coaching institute we made up, from a fixed seed.

    python3 docs/content/tools/lab_too_good_score.py     (needs numpy)

Writes students.csv and new.csv, the learner's, other.csv and other-new.csv, the second set a check also runs on, and
answers.csv and answers-other.csv: who of the new month really left, one a line. One row is a student in a month. Whoever
leaves may come back some months later. In students.csv: a refund is written only after somebody has left; the sheets of a
few months were pasted twice; each student has a mood that changes slowly, and a distance and school marks that
never change, by which a model knows the student again; batches are small and some lose more students; and some months lose far
more than others. The second institute has more months, other batches, and other reasons to leave. Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("too-good-score")
HEAD = ["student", "batch", "month", "attendance", "test", "late_days", "doubts", "distance", "tenth", "refund"]
# How much each reason counts: attendance, distance, days the fee was late, doubts asked, test marks.
FIRST = {"seed": 64, "students": 800, "batches": 110, "months": 8, "twice": (3, 5), "base": -2.1, "why": (0.4, 0.85, 0.8, 0.35, 0.3)}
SECOND = {"seed": 24, "students": 660, "batches": 95, "months": 9, "twice": (2, 6, 7), "base": -2.0, "why": (0.65, 0.0, 0.0, 0.55, 0.5)}


def write_answers(path, values):
    path.write_bytes(("\n".join(map(str, values)) + "\n").encode())


def institute(seed, students, batches, months, twice, base, why):
    r = np.random.default_rng(seed)
    attends, far, late_fee, asks, marks = why
    batch = r.integers(0, batches, students)
    of_batch = r.normal(0, 0.6, batches)
    distance = np.clip(r.gamma(2.2, 2.4, students), 0.3, 25).round(1)
    tenth = np.clip(r.normal(74, 10, students), 42, 98).round(1)
    usual = np.clip(r.normal(80, 8, students), 40, 98)
    of_month = r.normal(0, 1, months + 1)
    of_month = (of_month - of_month.mean()) * 1.5
    of_month[months] = 0.0
    mood = r.normal(0, 1, students)
    away = np.zeros(students, int)
    joins = np.where(r.random(students) < 0.4, 1, r.integers(1, months + 2, students))
    rows = {}
    for m in range(1, months + 2):
        mood = 0.9 * mood + np.sqrt(1 - 0.9**2) * r.normal(0, 1, students)
        attendance = np.clip(usual - 3 * mood + r.normal(0, 8, students), 10, 100).round().astype(int)
        test = np.clip(tenth - 14 + r.normal(0, 10, students) - 1.5 * mood, 5, 100).round().astype(int)
        late = np.minimum(np.where(r.random(students) < 0.35, r.geometric(0.14, students), 0), 30)
        doubts = r.poisson(np.exp(1.1 - 0.15 * mood))
        z = base + 1.8 * mood - attends * (attendance - 80) / 12 + far * (distance - 5.3) / 3.6 + late_fee * (late - 2.5) / 5 - asks * (doubts - 3) / 2 - marks * (test - 60) / 14 + of_batch[batch] + of_month[m - 1]
        left = r.random(students) < 1 / (1 + np.exp(-z))
        back = r.integers(6, 30, students) * 100
        small = r.integers(2, 9, students) * 200
        chance = r.random(students)
        refund = np.where(left, np.where(chance < 0.92, back, 0), np.where(chance < 0.08, small, 0))
        here = (joins <= m) & (away == 0)
        # On the day of the guess the accounts of the new month are still open: no refund is in them.
        last = m == months + 1
        rows[m] = [[1001 + i, f"B{batch[i] + 1:02d}", m, attendance[i], test[i], late[i], doubts[i], distance[i], tenth[i], 0 if last else refund[i], int(left[i])] for i in np.flatnonzero(here)]
        away = np.where(here & left, r.integers(1, 4, students), np.maximum(away - 1, 0))
    known = [row for m in range(1, months + 1) for _ in range(2 if m in twice else 1) for row in rows[m]]
    return known, rows[months + 1]


if __name__ == "__main__":
    for name, new_name, answers, plan in (("students.csv", "new.csv", "answers.csv", FIRST), ("other.csv", "other-new.csv", "answers-other.csv", SECOND)):
        known, new = institute(**plan)
        write(OUT / name, [*HEAD, "left"], known)
        write(OUT / new_name, HEAD, [row[:-1] for row in new])
        write_answers(OUT / answers, [row[-1] for row in new])
        print(name, len(known), "rows,", new_name, len(new), "rows")
