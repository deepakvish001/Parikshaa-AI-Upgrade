Students tick the days they do not eat in the mess. But phones hold all sorts of things: last year's text, or half a text. **Write `openDays()` and the ticking in `script.js`**, so that the page always opens.

The days are saved under the key `mess-off` as a JSON list, each day once and in week order: `["mon","thu"]`.

**`openDays()` reads the saved text:**

- A JSON list: its known days count (`mon` to `sun`); anything else in it is dropped.
- Last year's shape, day names with commas (`mon,thu`): those days count.
- Anything else (nothing saved, broken text, JSON that is not a list): no day off.

Then it ticks exactly those boxes, writes `#summary`, for example `Days off: 2 · Back: ₹180` (₹90 a day, `0` and `₹0` for none), and saves the clean list, `[]` for none. **Ticking or unticking** a box also updates the summary and saves.

The read-only phone buttons put a phone's text in the storage and call `openDays()`. In Studio's preview, saved things last only until the page is opened again. Submit really leaves through "More phones" and comes back.

**Example.** "Last year's phone" holds `mon,thu`: Mon and Thu are ticked, the summary says `Days off: 2 · Back: ₹180`, and the phone now holds `["mon","thu"]`.
