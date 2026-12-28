In a hill homestay's calendar no day can be chosen yet. **Write `stay-picker.tsx`.** `homestay.ts` has the booked nights, `dates.ts` helpers. Keep the roles, names and ids.

**A stay is made of nights**, without the night of the departure day: guests may leave on a day whose night is booked.

**Choosing**, by click, `Enter` or `Space`

- First the arrival: `today` or later, its night not booked.
- Then a later day is the departure, if no night of the stay is booked. The same or an earlier day is a new arrival.
- After a full stay, an arrival again.

Any day that cannot be chosen now has `aria-disabled="true"`, and choosing it does nothing.

**The current day**, at first `today`, has `tabindex="0"`, others `-1`. The grid shows its month. A click makes any day current, with the focus.

| Key on a day | moves current day and focus |
|---|---|
| arrows | a day or a week, to any day |
| `Home`, `End` | Monday or Sunday of the week |

`Escape` on a day takes back an arrival without a departure.

`Previous month` and `Next month` keep the focus and make the 1st current.

**Marks.** `data-stay` is `arrival`, `departure`, or `between` on the days between. Before the departure is chosen, the current day is marked as `departure` if it can be one; else only the arrival is marked. `aria-selected` is `"true"` only on chosen days, else `"false"`.

Submit does not pass with a type error.

**Example.** `#stay` says `Choose the day you arrive`, after 12 April `From 12 April: choose the day you leave`, after 15 April `12 to 15 April: 3 nights, ₹4,500`. One is `1 night`.
