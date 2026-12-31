"""The tables of the lab "Rare alerts" (content/labs/rare-alerts): payments of a wallet app we made up, from a fixed seed.

    python3 docs/content/tools/lab_rare_alerts.py     (needs numpy)

Writes payments.csv and new.csv, the learner's, other.csv and other-new.csv, the second set a check also runs on, and
answers.csv and answers-other.csv: which of the new payments were fraud, one a line. About one payment in 150 is fraud, of
three kinds: a large sum to somebody new from a changed phone, a run of quick payments at certain hours, and an account of a few
days that suddenly pays much. Each sign alone is common among honest payments; it is their meeting that is rare. Some fraud
looks like any other payment, and some honest payments look like fraud. On the second set fraud is more common, sums are
larger, people pay more often, and the quick runs come in the afternoon, not at night. Run again, it writes the same bytes.
"""
import numpy as np
from lab_table import folder, write

OUT = folder("rare-alerts")
HEAD = ["day", "hour", "amount", "new_payee", "gap_min", "last_day", "account_days", "new_phone"]
# days and new days, payments in a usual day, fraud in 1,000; the three kinds and the plain one; the usual sum, how often people pay, the hours of the quick runs.
FIRST = {"seed": 36, "days": 30, "more": 8, "each": 1_000, "share": 6.7, "kinds": (0.42, 0.24, 0.2, 0.14), "sum": 320, "often": 0.55, "hours": (22, 23, 0, 1, 2, 3, 4)}
SECOND = {"seed": 4, "days": 28, "more": 8, "each": 1_000, "share": 9.5, "kinds": (0.25, 0.4, 0.2, 0.15), "sum": 950, "often": 1.15, "hours": (13, 14, 15, 16, 17)}
HOURS = np.array([8, 5, 3, 2, 2, 4, 10, 22, 40, 52, 58, 60, 64, 62, 55, 54, 58, 68, 80, 88, 82, 62, 38, 20], float)


def write_answers(path, values):
    path.write_bytes(("\n".join(map(str, values)) + "\n").encode())


def payments(seed, days, more, each, share, kinds, sum, often, hours):
    r = np.random.default_rng(seed)
    n = (days + more) * each
    day = np.sort(r.integers(1, days + more + 1, n))
    hour = r.choice(24, n, p=HOURS / HOURS.sum())
    amount = np.exp(r.normal(np.log(sum), 1.15, n))
    new_payee = r.random(n) < 0.21
    last_day = r.poisson(np.exp(r.normal(often, 0.75, n)))
    gap = np.exp(r.normal(np.log(1_100 / (1 + last_day)), 1.0, n))
    account = np.exp(r.normal(5.9, 1.05, n))
    new_phone = r.random(n) < 0.035
    fraud = r.random(n) < share / 1_000
    kind = np.where(fraud, r.choice(4, n, p=kinds), -1)
    a, b, c = kind == 0, kind == 1, kind == 2
    u = r.random(n)
    amount = np.where(a, np.exp(r.normal(np.log(sum * 9), 0.7, n)), np.where(b, np.exp(r.normal(np.log(sum * 2.2), 0.6, n)), np.where(c, np.exp(r.normal(np.log(sum * 7), 0.7, n)), amount)))
    new_payee = np.where(a, u < 0.93, np.where(b, u < 0.7, np.where(c, u < 0.75, new_payee)))
    new_phone = np.where(a, r.random(n) < 0.72, new_phone)
    busy = r.choice(hours, n)
    hour = np.where(b & (r.random(n) < 0.8), busy, hour)
    last_day = np.where(b, r.poisson(9, n) + 2, last_day)
    gap = np.where(b, np.exp(r.normal(np.log(4), 0.8, n)), gap)
    account = np.where(c, np.exp(r.normal(1.8, 0.7, n)), account)
    rows = np.column_stack([day, hour, np.clip(amount, 1, 99_000).round(), new_payee, np.clip(gap, 0, 20_000).round(), last_day, np.clip(account, 0, 2_400).round(), new_phone, fraud]).astype(int)
    # In a day the payments stand by the hour, as they came.
    rows = rows[np.lexsort((rows[:, 1], rows[:, 0]))]
    return rows[rows[:, 0] <= days].tolist(), rows[rows[:, 0] > days].tolist()


if __name__ == "__main__":
    for name, new_name, answers, plan in (("payments.csv", "new.csv", "answers.csv", FIRST), ("other.csv", "other-new.csv", "answers-other.csv", SECOND)):
        known, new = payments(**plan)
        write(OUT / name, [*HEAD, "fraud"], known)
        write(OUT / new_name, HEAD, [row[:-1] for row in new])
        write_answers(OUT / answers, [row[-1] for row in new])
        print(name, len(known), "rows,", new_name, len(new), "rows")
