A bus depot's server holds one timetable. It has a **tag**, a short text that is new for every version, a time of its last change, and a size in bytes. Someone who has a copy at home can ask with a condition, so that the same bytes are not sent twice.

A tag is written in double quotes: `"v7"`. With `W/` in front, `W/"v7"`, it is **weak**. Inside the quotes there may be any signs except spaces and quotes, also commas.

A request is `GET`, `HEAD`, `PUT` or `DELETE` and may carry these headers:

- `If-Match` or `If-None-Match`: a list of tags with a comma between them, maybe with one space before and one after it, or a single `*` without quotes, which matches every tag.
- `If-Modified-Since`: a time, here a whole number.

There are two ways to compare tags. **Strict:** both are not weak and their quoted parts are equal. **Loose:** the quoted parts are equal, `W/` or not. Capital and small letters differ.

The server decides in this order:

1. `If-Match` is there: if it is not `*` and no tag of the list equals the timetable's tag strictly, the answer is `412`.
2. `If-None-Match` is there: if it is `*`, or a tag of the list equals the timetable's tag loosely, the answer is `304` for `GET` and `HEAD`, and `412` for the others.
3. `If-None-Match` is **not** there, `If-Modified-Since` is, and the method is `GET` or `HEAD`: if the last change is not later than the given time, the answer is `304`.
4. In all other cases the request is done: `200` for `GET` and `HEAD`, `204` for `PUT` and `DELETE`.

Only a `GET` with `200` sends the bytes of the timetable; every other answer sends 0 of them.

**Write `answer(request, table)`** and return `[status, bytes]`. `request` has `method`, `ifMatch`, `ifNoneMatch` (texts) and `since` (a number); a missing header is `null`. `table` has `tag`, `changed` and `size`. Every request meets the timetable as it is given: here nothing really changes it. Real servers write the time as a date.
