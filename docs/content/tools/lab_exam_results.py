"""The tables of the lab "Results from three tables" (content/labs/exam-results): a semester we made up, from a fixed seed.

    python3 docs/content/tools/lab_exam_results.py     (needs numpy)

Writes students.csv, papers.csv and marks.csv, the learner's, and the same three with other- before them, the second set
a check also runs on. Each examiner writes roll numbers in another way, a paper with two teachers has two rows, a student
who did not come has no row, and some marks have a roll number that is nobody's. In the second set there is a paper and a
branch more, some rolls have five digits, and two students share a name. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("exam-results")
FIRST = "Aarav Aditi Akash Amrita Ananya Anil Anjali Arjun Asha Bhavna Chetan Deepa Dev Divya Farhan Gauri Gopal Harish Imran Isha Jaya Karan Kavya Kiran Lakshmi Leela Manish Meera Mohan Nadia Naveen Neha Nikhil Nisha Omkar Pallavi Pooja Pranav Priya Rahul Ravi Rekha Rohan Sameer Sana Sanjay Shreya Simran Sneha Suresh Tanvi Tarun Uma Varun Vidya Vikram Yash Zoya".split()
LAST = "Bose Chauhan Das Desai Fernandes Ghosh Gupta Iyer Jain Joshi Kadam Khan Kulkarni Kumar Mehta Mishra Nair Naik Patel Pillai Rao Reddy Roy Sahu Saxena Shaikh Sharma Shinde Singh Thomas Verma Yadav".split()
BRANCHES = [("Computer", 0.34), ("Mechanical", 0.22), ("Electrical", 0.26), ("Civil", 0.18)]
# paper, title, out of, pass mark, teachers; then the middle of the marks in percent and how many of a hundred stay away.
PAPERS = [
    ("MA101", "Mathematics", 100, 40, ["Dr Kelkar", "Ms Thakur"], 50, 3.0), ("PH102", "Physics", 75, 30, ["Dr Banerjee"], 56, 4.0),
    ("CS103", "Programming", 100, 40, ["Mr Dsouza", "Ms Farooqui", "Mr Pawar"], 58, 2.5), ("ME104", "Drawing", 50, 25, ["Mr Gowda"], 62, 17.0),
    ("HS105", "English", 50, 20, ["Ms Rodrigues"], 63, 4.5), ("EE106", "Circuits", 75, 35, ["Dr Menon"], 63, 3.0),
]
OTHER = [(*p[:4], {"MA101": ["Dr Kelkar"], "PH102": ["Dr Banerjee", "Mr Lobo"], "HS105": ["Ms Rodrigues", "Ms Bakshi"]}.get(p[0], p[4]), *p[5:]) for p in PAPERS] + [("CH107", "Chemistry", 100, 45, ["Dr Sethi", "Mr Bhatt"], 60, 6.0)]
# How each examiner writes a roll number.
WAYS = {"PH102": "R{}", "CS103": " {}", "ME104": "R{} ", "EE106": "r{}", "CH107": "R{}"}


def exam(seed, first, count, branches, papers, silent, typed_wrong, gone, twins):
    r = np.random.default_rng(seed)
    rolls = [first + i for i in range(count)]
    pairs = r.permutation(len(FIRST) * len(LAST))[:count]
    names = [f"{FIRST[p // len(LAST)]} {LAST[p % len(LAST)]}" for p in pairs]
    for a, b in twins:
        names[b] = names[a]
    chance = np.array([c for _, c in branches])
    branch = [branches[i][0] for i in r.choice(len(branches), count, p=chance / chance.sum())]
    good = r.normal(0, 1, count)
    away = set(r.choice(count, silent, replace=False).tolist())
    rows = []
    for paper, _, out_of, _, _, middle, absent in papers:
        for i, roll in enumerate(rolls):
            share = middle + 13 * good[i] + r.normal(0, 9)
            if r.random() * 100 < absent or i in away:
                continue
            rows.append([paper, roll, int(np.clip(round(share / 100 * out_of), 0, out_of))])
        # Students who left the college, but sat this paper.
        rows += [[paper, roll, int(round(out_of * r.uniform(0.2, 0.7)))] for roll in gone if r.random() < 0.7]
    # The first two digits typed the wrong way round: nobody has such a roll.
    fit = [i for i, (_, roll, _) in enumerate(rows) if len(str(roll)) == 4 and str(roll)[:2] in ("24", "25", "26", "97", "98") and roll in range(first, first + count)]
    for i in r.choice(fit, typed_wrong, replace=False):
        s = str(rows[i][1])
        rows[i][1] = int(s[1] + s[0] + s[2:])
    marks = [(WAYS.get(p, "{}").format(roll), p, m) for p, roll, m in sorted(rows)]
    return list(zip(rolls, names, branch)), [(p, t, o, k, who) for p, t, o, k, teachers, *_ in papers for who in teachers], marks


if __name__ == "__main__":
    for before, args in (
        ("", (12, 2401, 720, BRANCHES, PAPERS, 13, 11, [2087, 2212, 2350], [])),
        ("other-", (31, 9702, 540, BRANCHES + [("Chemical", 0.15)], OTHER, 9, 8, [9155, 9430], [(20, 301), (77, 412)])),
    ):
        students, papers, marks = exam(*args)
        write(OUT / f"{before}students.csv", ["roll", "name", "branch"], students)
        write(OUT / f"{before}papers.csv", ["paper", "title", "out_of", "pass_mark", "teacher"], papers)
        write(OUT / f"{before}marks.csv", ["roll", "paper", "marks"], marks)
        print(f"{before}marks.csv", len(marks), "rows")
