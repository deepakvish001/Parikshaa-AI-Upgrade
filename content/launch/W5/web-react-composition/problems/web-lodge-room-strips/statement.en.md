Pine Lodge shows its rooms, halls and notes as strips, all drawn by one part, `Strip`. A strip has three places: `start`, the text inside it, and `end`. The page, `lodge.jsx`, fills them with a picture, a number, a price or a button. Right now only the text is drawn. **Write `Strip` in `strip.jsx`.** The other files are fixed.

- **A strip** stays an `li` with the class `strip`. From left to right it holds `strip-start`, `strip-text` and `strip-end`: one element with that class for each filled place.
- **An unfilled place leaves nothing behind:** no element, no empty box, no gap. A place is unfilled when the page gives it nothing, `null` or `false`.
- **The number `0` is something.** A hall on floor `0`, or with `0` free beds, shows it in its box like any other number.
- **What stands in a place still works.** After Book room 5 the page puts `Booked for you` there.
- When Show the prices is off, the price goes away together with its box.

**Example.** Room 3 has the bed picture, its text and `₹700`. Room 8 has the picture and its text, and no box at the end. The Roof hall has `2` at the start and `12` at the end.
