"""The table of the lab "Library loans" (content/labs/library-loans): loans we made up, from a fixed seed.

    python3 docs/content/tools/lab_library_loans.py     (needs numpy)

Writes loans.csv, the learner's, and other.csv, the second one a check also runs on: other loans, one course more and one
section more. A copy that is out cannot be lent again: exam books have few copies and are kept for weeks, so their section
has few loans and nearly all of the longest ones. The five longest loans differ from each other and from all the rest.
Run again, it writes the same bytes.
"""
import datetime

import numpy as np
from lab_table import folder, write

# Of each section: its books, how many copies of a book there are, the mean days of a loan, how much it is asked for.
SECTIONS = {
    "Commerce": (["Accounts Made Clear", "A Shop and Its Books", "Tax for Beginners", "How Banks Work", "Costs and Prices", "Letters at Work", "The Small Business"], 9, 11, 30),
    "Computers": (["Python in Small Steps", "Tables and Queries", "Inside a Computer", "Web Pages by Hand", "Networks in Plain Words", "Think Before You Code"], 8, 12, 25),
    "Science": (["Light and Lenses", "Salts and Acids", "The Living Cell", "Maths Without Fear", "Earth and Sky", "Wires and Magnets"], 7, 11, 18),
    "Literature": (["Stories from the Hills", "Twelve Short Plays", "The Ferry at Dusk", "Letters to Leela", "Poems for the Rain", "The Clockmaker of Bhopal"], 5, 9, 16),
    "History": (["Old Roads of the Deccan", "Ports and Traders", "A Village in 1947", "Forts and Farmers"], 5, 10, 8),
    "Exams": (["Bank Exam Practice", "Reasoning in 60 Days", "Rail Exam Papers", "English for Tests"], 5, 27, 14),
}
OTHER = {**SECTIONS, "Law": (["Rights in Daily Life", "Contracts Step by Step", "How a Court Works"], 6, 13, 9)}
COURSES = {"B.Com": 30, "BA": 22, "BSc": 26, "BCA": 22}
# A student asks most for books of their own course.
OWN = {"Commerce": ("B.Com", "BBA"), "Computers": ("BCA",), "Science": ("BSc",), "Literature": ("BA",), "History": ("BA",)}
FIRST = datetime.date(2025, 7, 7)


def loans(seed, asked, sections, courses, longest):
    r = np.random.default_rng(seed)
    books = [(title, name, copies, mean) for name, (titles, copies, mean, _) in sections.items() for title in titles]
    want = np.concatenate([np.full(len(t), w / len(t)) * r.uniform(0.6, 1.5, len(t)) for t, _, _, w in sections.values()])
    free = {title: [0] * copies for title, _, copies, _ in books}
    rows = []
    # Someone asks for a book each time; where every copy is out, there is no loan.
    for day in np.sort(r.integers(0, 126, asked)):
        date = FIRST + datetime.timedelta(days=int(day))
        title, name, _, mean = books[r.choice(len(books), p=want / want.sum())]
        copy = next((i for i, until in enumerate(free[title]) if until <= day), None)
        if date.weekday() == 6 or copy is None:
            continue
        days = int(np.clip(round(r.gamma(4, mean / 4)), 1, 58))
        free[title][copy] = int(day) + days + 1
        likely = np.array([w * (5 if c in OWN.get(name, ()) else 1) for c, w in courses.items()], float)
        rows.append([date.isoformat(), list(courses)[r.choice(len(likely), p=likely / likely.sum())], title, name, days])
    # The five longest are told apart.
    top = sorted(range(len(rows)), key=lambda i: (-rows[i][4], i))
    for i, days in zip(top, longest):
        rows[i][4] = days
    return [(i + 1, *row) for i, row in enumerate(rows)]


if __name__ == "__main__":
    out = folder("library-loans")
    head = ["loan_id", "taken_on", "course", "book", "section", "days"]
    for name, seed, asked, sections, courses, longest in (
        ("loans.csv", 4, 4_600, SECTIONS, COURSES, [83, 76, 71, 67, 64]),
        ("other.csv", 19, 2_300, OTHER, {**COURSES, "BBA": 15}, [91, 80, 78, 63, 60]),
    ):
        made = loans(seed, asked, sections, courses, longest)
        write(out / name, head, made)
        print(name, len(made), "rows")
