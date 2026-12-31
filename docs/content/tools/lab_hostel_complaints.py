"""The table of the lab "Hostel complaints" (content/labs/hostel-complaints): complaints we made up, from a fixed seed.

    python3 docs/content/tools/lab_hostel_complaints.py     (needs numpy)

Writes complaints.csv, the learner's, and other.csv, the second one a check also runs on: other complaints, one desk more
and a block B10, whose codes are longer. In both, words come in all sorts of capitals and some with spaces at their ends,
some codes are typed in small letters, some complaints are empty or not closed yet, and those that speak of water and of
wiring at once wait far longer than the rest. Run again, it writes the same bytes.
"""
import datetime

import numpy as np
from lab_table import folder, write

# What is said at each desk, how often, and how many days it takes. "slightly" has "light" in it; "room" fits "r.o." read as a pattern.
DESKS = {
    "ELEC": (26, 3.0, ["Fan not working", "Fan makes a loud noise at night", "2 fans not working", "Switch near the door is loose", "Bulb in the corridor is gone", "3 bulbs in the corridor are gone", "Light in my room goes on and off", "Light not working"]),
    "WATR": (24, 3.6, ["No water in the bathroom", "Tap in the wash room is leaking", "Water tank is empty", "Tap does not close", "Water comes for 10 minutes only", "R.O. near the stairs not working", "R.O. filter needs a change", "Bad taste from the R.O. on our floor"]),
    "WIFI": (20, 4.4, ["WiFi is very slow", "No WiFi in my room after 10 pm", "WiFi drops during class", "WiFi password not accepted", "WiFi works only near the stairs"]),
    "CLEN": (17, 1.9, ["Room not cleaned", "Dustbin in the corridor is full", "Bathroom floor is dirty", "Bad smell near the stairs", "Dead rat behind the kitchen"]),
    "FURN": (13, 6.0, ["Chair leg is broken", "Cupboard door is slightly bent", "Bed is slightly tilted", "Window does not close", "Table drawer is stuck", "Room door lock is stuck"]),
}
LIFT = {"LIFT": (9, 5.0, ["Lift stops between two floors", "Lift door does not open", "Lift not working"])}
BOTH = ["Water is leaking on the switch board", "Water drips on the fan", "Tap gives a shock when the switch is on", "Bulb holder is wet, water comes from the roof", "Leak in the roof just above the fan", "Fan and water pump both not working"]
SHORT = {"ELEC": ["fan", "Light??", "no light", "Bulb"], "WATR": ["No water", "tap leak", "R.O.", "water??"], "WIFI": ["wifi", "WiFi??", "no net"], "CLEN": ["smell", "dirty"], "FURN": ["bed", "Chair"], "LIFT": ["lift", "Lift??"]}
ENDS = ["", "", "", "", ", please check", ", please send someone", ". It happens again and again", ". Same problem again", ". I have told the guard already"]


def complaints(seed, first, days, count, blocks, desks):
    r = np.random.default_rng(seed)
    pick = lambda some: some[r.integers(len(some))]
    names, weight = list(desks), np.array([d[0] for d in desks.values()], float)
    rows = []
    for day in np.sort(r.integers(0, days, count)):
        both = r.random() < 0.075
        desk = names[r.choice(len(names), p=weight / weight.sum())] if not both else pick(["ELEC", "WATR", "WATR"])
        if both:
            words = pick(BOTH)
        elif r.random() < 0.06:
            words = pick(SHORT[desk])
        else:
            words = pick(desks[desk][2])
        if len(words) > 9:
            if r.random() < 0.38:
                n = int(np.clip(r.geometric(0.22), 1, 25))
                words += pick([" since {} day{s}", " for {} day{s} now"]).format(n, s="" if n == 1 else "s")
            words += pick(ENDS)
        style = r.random()
        words = words.upper() if style < 0.1 else words.lower() if style < 0.4 else words
        if r.random() < 0.12:
            words = pick([" ", "  ", ""]) + words + pick([" ", "  ", "   "])
        if r.random() < 0.012:
            words = ""
        block = pick(blocks)
        floor = int(r.integers(1, 13 if block == "B10" else 5))
        code = f"{block}-{floor}{int(r.integers(1, 25)):02d}-{desk}"
        if r.random() < 0.14:
            code = pick([code.lower(), code.lower(), f"{code} ", f" {code}"])
        wait = r.gamma(3, 10.5 / 3) if both else r.gamma(1.8, desks[desk][1] / 1.8)
        rows.append(((first + datetime.timedelta(days=int(day))).isoformat(), code, words, "" if r.random() < 0.04 else round(wait)))
    return [(i + 1, *row) for i, row in enumerate(rows)]


if __name__ == "__main__":
    out = folder("hostel-complaints")
    for name, seed, first, days, count, blocks, desks in (
        ("complaints.csv", 5, datetime.date(2025, 7, 14), 130, 2_400, ["B1", "B2", "B2", "B3", "B4", "B4", "B5", "B6"], DESKS),
        ("other.csv", 72, datetime.date(2025, 12, 1), 100, 1_600, ["B1", "B2", "B3", "B5", "B10", "B10"], {**DESKS, **LIFT}),
    ):
        made = complaints(seed, first, days, count, blocks, desks)
        write(out / name, ["complaint_id", "opened", "code", "words", "days"], made)
        print(name, len(made), "rows")
