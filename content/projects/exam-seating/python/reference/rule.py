# The rule for one student. It knows nothing of tables or requests: what it is given decides the answer.
from itertools import product


# Ground floor seats are few, so everybody who can climb starts at the top.
def rooms_for(student, rooms):
    fit = [room for room in rooms if room["floor"] == 0 or not student["ground"]]
    return sorted(fit, key=lambda room: (-room["floor"], room["room"]))


def beside(row, column):
    return [(row, column - 1), (row, column + 1), (row - 1, column), (row + 1, column)]


def seat_for(student, rooms, subject_at):
    """
    The first seat that suits a student: (room, seat, None), or (None, None, reason) if there is none.
    `rooms` are the open ones. `subject_at` has the subject of every seat that is taken, by (room, "row-column").
    """
    fit = rooms_for(student, rooms)
    if student["ground"] and not fit:
        return None, None, "no_ground_room"
    reason = "no_free_seat"
    for room in fit:
        for row, column in product(range(1, room["rows"] + 1), range(1, room["columns"] + 1)):
            if (room["room"], f"{row}-{column}") in subject_at:
                continue
            if all(subject_at.get((room["room"], f"{r}-{c}")) != student["subject"] for r, c in beside(row, column)):
                return room["room"], f"{row}-{column}", None
            reason = "same_subject_beside"
    return None, None, reason
