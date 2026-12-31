"""The tables of the lab "Street cricket" (content/labs/street-cricket): a league we made up, from a fixed seed.

    python3 docs/content/tools/lab_street_cricket.py     (needs numpy)

Writes players.csv and scores.csv, the learner's, and other-players.csv and other-scores.csv, the second pair a check
also runs on: other scores and one team more. In both, players of different teams share a name, two players near the top
of the league have the same runs, and in some teams two players share second place. Only in the second pair do two
players of one team have the same name, and does a team have two players in first place. One team leans on one player
far more than the others do; in the first pair it is not the team of the league's best scorer. Run again, it writes the
same bytes.
"""
import datetime

import numpy as np

from lab_table import folder, write

# The team, how well it bats, and how much its first player is above the rest of it.
TEAMS = [
    ("Banyan Street", 1.0, 1.5), ("Blue Gate", 1.1, 1.3), ("Canal Road", 0.8, 1.6), ("Clock Tower", 1.45, 2.0), ("Kite Colony", 0.62, 5.2),
    ("Lantern Lane", 1.2, 1.4), ("Mango Grove", 0.9, 1.5), ("Old Well", 0.75, 1.4), ("Station Side", 1.3, 1.5), ("Tower Square", 1.05, 1.7),
]
FIRST = "Aakash Ajay Aman Amit Anil Arif Deepak Faizan Gaurav Harsh Imran Irfan Jatin Karan Kunal Lokesh Manish Mohit Naveen Nikhil Pankaj Rahul Ravi Rohit Sachin Sahil Sameer Sandeep Sunil Tarun Vikas Yusuf".split()
LAST = "Ansari Chouhan Jain Khan Malviya Patel Qureshi Sharma Solanki Verma Yadav".split()


def league(seed, teams, rounds, second_place, first_place=None, namesake=None):
    """second_place, first_place: teams where two players are made to share that place. namesake: a team with two of one name."""
    r = np.random.default_rng(seed)
    players, skill, squad = [], {}, {}
    for team, bats, star in teams:
        names = []
        while len(names) < 12:
            name = f"{r.choice(FIRST)} {r.choice(LAST)}"
            if name not in names:
                names.append(name)
        if team == namesake:
            names[8] = names[3]
        for k, name in enumerate(names):
            skill[len(players)] = 11 * bats * (star if k == 0 else 1.25 - 0.06 * k)
            squad.setdefault(team, []).append(len(players))
            players.append([name, team])
    ids = [f"P{n}" for n in 100 + r.permutation(len(players))]

    names = [t[0] for t in teams]
    pairs = [(a, b) for i, a in enumerate(names) for b in names[i + 1:]]
    rows, match = [], 0
    for _ in range(rounds):
        for at in r.permutation(len(pairs)):
            match += 1
            day = datetime.date(2025, 1, 4) + datetime.timedelta(days=(match - 1) // 6 * 7 + (match - 1) % 6 // 3)
            for team in pairs[at]:
                usual = np.array([1.6 if k < 6 else 0.8 for k in range(12)])
                for p in sorted(r.choice(squad[team], int(r.integers(7, 11)), replace=False, p=usual / usual.sum())):
                    runs = int(min(r.gamma(1.25, skill[p] / 1.25), 118))
                    balls = max(1, int(round(runs / r.uniform(0.9, 1.9) + r.integers(0, 5))))
                    rows.append([match, day.isoformat(), int(p), runs, balls])

    def total():
        return {p: sum(row[3] for row in rows if row[2] == p) for p in range(len(players))}

    def level(low, high):
        """The lower of the two gets the runs that are missing, one by one over the innings."""
        missing = total()[high] - total()[low]
        own = [row for row in rows if row[2] == low]
        for k in range(missing):
            own[k % len(own)][3] += 1
            own[k % len(own)][4] += 1

    for team in second_place:
        _, second, third = sorted(squad[team], key=lambda p: -total()[p])[:3]
        level(third, second)
    if first_place is not None:
        first, second = sorted(squad[first_place], key=lambda p: -total()[p])[:2]
        level(second, first)
    # In the league the player in sixth place gets the runs of the fifth.
    fifth, sixth = sorted(range(len(players)), key=lambda p: (-total()[p], p))[4:6]
    level(sixth, fifth)
    order = r.permutation(len(players))
    return [(ids[p], *players[p]) for p in order], [(m, day, ids[p], runs, balls) for m, day, p, runs, balls in rows]


if __name__ == "__main__":
    out = folder("street-cricket")
    for before, made in (
        ("", league(61, TEAMS, 3, ["Blue Gate", "Old Well"])),
        ("other-", league(62, TEAMS + [("New Bridge", 0.95, 1.5)], 2, ["Lantern Lane"], "Mango Grove", "Canal Road")),
    ):
        write(out / f"{before}players.csv", ["player_id", "name", "team"], made[0])
        write(out / f"{before}scores.csv", ["match_id", "day", "player_id", "runs", "balls"], made[1])
        print(f"{before}players.csv", len(made[0]), "rows,", f"{before}scores.csv", len(made[1]), "rows")
