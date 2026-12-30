# The meals and their lines. One table holds the line of a meal, in the order people came. Who has a seat is never
# written down: it follows from the line, so a cancelled booking moves the others up without another write.
from datetime import datetime

import clock
import db
import register

db.run("CREATE TABLE IF NOT EXISTS meals (id TEXT PRIMARY KEY, seats INTEGER NOT NULL, cutoff TEXT NOT NULL)")
db.run("""CREATE TABLE IF NOT EXISTS bookings (
  n INTEGER PRIMARY KEY AUTOINCREMENT, meal TEXT NOT NULL REFERENCES meals, student TEXT NOT NULL, guests INTEGER NOT NULL, diet TEXT NOT NULL)""")


class Refused(Exception):
    def __init__(self, word):
        super().__init__(word)
        self.word = word


def find(id):
    rows = db.all("SELECT id, seats, cutoff FROM meals WHERE id = ?", id)
    if not rows:
        raise Refused("no_such_meal")
    return rows[0]


def is_over(meal):
    return clock.now() >= datetime.fromisoformat(meal["cutoff"]).timestamp() * 1000


def people(bookings):
    return sum(1 + b["guests"] for b in bookings)


def named(bookings):
    return [{"student": b["student"], "guests": b["guests"]} for b in bookings]


# Seats go down the line until somebody does not fit. From there on everybody waits, however small their party.
def line_of(meal):
    everybody = db.all("SELECT student, guests, diet FROM bookings WHERE meal = ? ORDER BY n", meal["id"])
    end = next((i for i in range(len(everybody)) if people(everybody[: i + 1]) > meal["seats"]), len(everybody))
    return everybody[:end], everybody[end:]


def add_meal(id, seats, cutoff):
    if db.run("INSERT OR IGNORE INTO meals (id, seats, cutoff) VALUES (?, ?, ?)", id, seats, cutoff) == 0:
        raise Refused("meal_exists")
    return {"id": id, "seats": seats, "cutoff": cutoff}


def meal_of(id):
    meal = find(id)
    booked, waiting = line_of(meal)
    return {**meal, "free": meal["seats"] - people(booked), "booked": named(booked), "waiting": named(waiting)}


def for_cook(id):
    booked, _ = line_of(find(id))
    return {"plates": people(booked), **{diet: people(b for b in booked if b["diet"] == diet) for diet in ("veg", "egg", "jain")}}


def book(id, student, guests):
    meal = find(id)
    has = db.all("SELECT n FROM bookings WHERE meal = ? AND student = ?", id, student)
    diet = register.diet_of(student)
    if diet is None:
        raise Refused("no_such_student")
    if guests not in (0, 1, 2) or 1 + guests > meal["seats"]:
        raise Refused("bad_guests")
    if is_over(meal):
        raise Refused("too_late")
    with db.whole():
        # The table takes a student once for a meal, so writing is the look.
        if has:
            raise Refused("already_booked")
        db.run("INSERT INTO bookings (meal, student, guests, diet) VALUES (?, ?, ?, ?)", id, student, guests, diet)
        waiting = [b["student"] for b in line_of(meal)[1]]
    place = waiting.index(student) + 1 if student in waiting else 0
    return {"student": student, "guests": guests, "state": "waiting" if place else "booked", "place": place}


def cancel(id, student):
    meal = find(id)
    if is_over(meal):
        raise Refused("too_late")
    with db.whole():
        before = [b["student"] for b in line_of(meal)[1]]
        if db.run("DELETE FROM bookings WHERE meal = ? AND student = ?", id, student) == 0:
            raise Refused("no_such_booking")
        after = [b["student"] for b in line_of(meal)[0]]
    return {"moved": [s for s in before if s in after]}
