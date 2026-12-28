Joshi Sir takes the roll call of 24 students. Every tap and every letter draws all 24 rows again. The strip on top counts them in `Rows drawn`. **Change `roll-call.tsx` so that only the rows that change are drawn.** The other files are fixed.

- **A tap** on Present, Late or Absent draws one row: that student's.
- **The remark** draws no row while you write it.
- **Rest present** draws only the rows of the students it marks.
- **Find a student** draws no row that is already on the page and stays there.

Everything else goes on as now:

- A tap gives the mark, or changes it. A tap on the same mark again takes it away. The marks of the others stay.
- **Rest present** gives Present to every student without a mark, also to those the search hides.
- `#totals` counts all 24, and `#slip` shows the remark or `No remark yet`.
- The search looks for the letters anywhere in the name, small or capital; spaces at the ends do not count. If nobody is found, `#nobody` says `No student with this name`.

Keep the texts, labels, classes and ids. Submit does not pass with a type error.

**Example.** Press **Count from here**, then Present for Aarti Kale and Late for Kabir Sen. `#totals` says `Present 1, late 1, absent 0, not marked 22`, and the strip says `Rows drawn: 2`.
