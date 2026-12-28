Guests of a hill homestay choose their stay here, but no day can be chosen. **Write `stay-picker.tsx`.** `homestay.ts` has the booked nights, `dates.ts` date helpers. Keep the starter's roles, names and ids.

**A stay is made of nights**, without the night of the departure day: guests may leave on a day whose night is booked.

**Choosing**, by click, `Enter` or `Space`

- First the arrival: `today` or later, its night not booked.
- Then a later day is the departure, if no night of the stay is booked. The same or an earlier day is a new arrival.
- After a full stay, an arrival again.

A day that cannot be chosen now has `aria-disabled="true"`; choosing it changes nothing.

**The current day**, at first `today`, has `tabindex="0"`, others `-1`. The grid shows its month. A click on any day focuses it and makes it current.

| Key on a day | moves current day and focus |
|---|---|
| arrows | a day or a week on or back, to any day |
| `Home`, `End` | Monday or Sunday of the week |

`Escape` on a day takes back an arrival without a departure.

`Previous month` and `Next month` keep the focus and make the 1st current.

**Marks.** `data-stay` is `arrival`, `departure`, or `between` on the days between. While a departure is awaited, the current day is marked `departure` if it can be one; else only the arrival is marked. `aria-selected` is `"true"` on the chosen arrival and departure, else `"false"`.

Submit does not pass with a type error.

**Example.** `#stay` says `Choose the day you arrive`, after 12 April `From 12 April: choose the day you leave`, after 15 April `12 to 15 April: 3 nights, ₹4,500`. One night is `1 night`.
