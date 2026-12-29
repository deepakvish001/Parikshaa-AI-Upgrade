Students book their meals in a hostel mess. When a meal is full they stand in a waiting line, and it moves up by itself.

The server reads each request and hands it to `{{handle}}` in `{{main}}`. **You change `{{main}}`, and may add files of your own.** Which tables you make is up to you.

## What it must do

| Request | Right answer | Refused |
|---|---|---|
| `POST /meals` with `id`, `seats`, `cutoff` | `201`, the same three | `409` `meal_exists` |
| `POST /meals/:id/bookings` with `student`, `guests` | `201`, `student`, `guests`, `state`: `"booked"` or `"waiting"`, `place`: 1 for the first in the waiting line, 0 when booked | `404` `no_such_meal`, `404` `no_such_student`, `400` `bad_guests`, `410` `too_late`, `409` `already_booked` |
| `DELETE /meals/:id/bookings/:student` | `200`, `moved`: the students who got seats by it, in order | `404` `no_such_meal`, `410` `too_late`, `404` `no_such_booking` |
| `GET /meals/:id` | `200`, `id`, `seats`, `cutoff`, `free`, and the lists `booked` and `waiting`, each entry with `student` and `guests` | `404` `no_such_meal` |
| `GET /meals/:id/cook` | `200`, `plates`, `veg`, `egg`, `jain` | `404` `no_such_meal` |

A refusal is `error` with its word. If several fit, say the one that stands first here.

## Rules

1. A student has one booking for a meal. A party is the student and 0, 1 or 2 `guests`, and takes a seat for each. `guests` may be missing: then it is 0. Another number, or a party larger than the whole meal, is `bad_guests`.
2. The line is strict. The first in it gets seats as soon as there are enough for the whole party. Until then nobody behind moves, and whoever comes new waits too, even if seats are free.
3. Someone in the line may cancel as well. Who cancels and books again stands at the end.
4. `booked` and `waiting` are in the order people came.
5. From the moment `cutoff` nothing is booked, cancelled or moved. It is a text in UTC, like `"2026-11-02T06:30:00Z"`.
6. The cook gets the plates of those who are booked, not of those who wait. Guests eat what their student eats.
7. All this holds when many requests come in one moment, and after a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{now}}` | The time in milliseconds. The checks move it |
| `{{diet}}` | What a student eats, or `{{none}}` for a stranger. It takes a moment |
| `{{run}}`, `{{all}}` | One statement that writes, and says how many rows it changed. One query |
| `{{whole}}` | All the writes in it, or none |
