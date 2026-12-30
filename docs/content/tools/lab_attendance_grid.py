"""The grid of the lab "Attendance grid" (content/labs/attendance-grid): a register we made up, from a fixed seed.

    python3 docs/content/tools/lab_attendance_grid.py     (needs numpy)

Writes attendance.csv, the learner's, and other.csv, the second one a check also runs on: other students, fewer class
days, and one empty day more. A line is a student, with a 1 or a 0 for each class day and spaces between them. The days
nobody came are holidays that the app saved as class days. The other days are a multiple of four, so that a student can
have exactly 75%, and in both grids somebody has. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("attendance-grid")


def register(seed, students, days, holidays):
    r = np.random.default_rng(seed)
    # Most come nearly always, some come when they like.
    regular = r.random(students) < 0.72
    habit = np.where(regular, r.beta(26, 3.2, students), r.beta(16, 6.4, students))
    day = r.normal(0, 0.035, days)
    # Six class days a week: the Saturdays are thinner, and so is the end of the term.
    day[5::6] -= 0.09
    day[-8:] -= 0.05
    grid = (r.random((students, days)) < np.clip(habit[:, None] + day, 0.05, 0.985)).astype(int)
    grid[:, holidays] = 0
    return grid


if __name__ == "__main__":
    for name, grid in (("attendance.csv", register(41, 180, 91, [22, 47, 70])), ("other.csv", register(8, 132, 84, [13, 14, 39, 66]))):
        write(OUT / name, ["days"], [(" ".join(map(str, row)),) for row in grid])
        print(name, *grid.shape)
