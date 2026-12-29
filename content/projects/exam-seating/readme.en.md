The seating plan of an exam: rooms, students, and who sits where.

**You change `{{main}}` and add files of your own; nothing else.** Tables and files are your design. Everything outlives a restart.

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /rooms` with `room`, `floor`, `rows`, `columns` | `201`, the same four fields | `409` `room_exists` |
| `POST /students` with `students`: a list, each with `student`, `subject` and, if stairs are a problem, `ground`: `true` | `201`, `added`: how many | `409` `student_exists`: one is known already or stands twice in the list. Then none is added |
| `POST /seating` | `200` and the plan, after everybody without a seat was seated by the rules | |
| `GET /seating` | `200` and the plan | |
| `POST /rooms/:room/close` | `200` and the plan, after the students of this room were seated again | `404` `no_such_room`, `409` `already_closed` |

The plan has two lists, both in the order of `student`. `seats`: each with `student`, `room`, `seat`. `without`: each with `student`, `reason`. A seat is row and column, `"2-3"`. Names are compared as texts, so `S10` comes before `S2`.

## The rules

1. **Who first.** Those who need the ground floor, then all others. In both groups in the order of `student`.
2. **Which room.** Who needs the ground floor sits on floor 0 and nowhere else. All others start on the highest floor and go down. Rooms on one floor go by name, a to z.
3. **Which seat.** Row 1 first, in each row column 1 first. A student gets the first free seat in the first room where it is allowed.
4. **Neighbours** are left, right, in front and behind, in the same room. They never have the same subject. Corner to corner is allowed.
5. Who has a seat keeps it. `POST /seating` seats only those without one, late students too. Nobody moves for another.
6. A closed room is never used again. All who sat there lose their seat, and then everybody without a seat is seated as in rule 1. All others stay.
7. **No seat.** The `reason` is how it looked when it was that student's turn:

| `reason` | When |
|---|---|
| `"no_ground_room"` | The student needs the ground floor, and no open room is there |
| `"no_free_seat"` | No seat is free in the rooms where the student may sit |
| `"same_subject_beside"` | Seats are free there, but each has a neighbour of the same subject |
| `"not_seated_yet"` | Added after the last seating |

8. Each time a student gets a seat, one slip is printed, and only then, also when many people press at the same moment.

## What you are given

| Call | What it does |
|---|---|
| `{{db_run}}`, `{{db_all}}` | Run one statement on a SQLite file. The first returns how many rows it changed, the second the rows |
| `{{print}}` | Prints a slip for each of a list of `student`, `room`, `seat`. It takes a moment, and a slip cannot be called back |
