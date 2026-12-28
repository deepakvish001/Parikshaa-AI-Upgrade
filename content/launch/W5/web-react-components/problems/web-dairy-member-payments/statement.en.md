A village milk cooperative pays its members once a month. The page is drawn, but nothing works. **Make it work in `payments.tsx`.** The other files are fixed. Keep the table, its classes and texts; `members` must stay as it is.

**Sorting.** The buttons `Name`, `Litres` and `Amount` sort the rows, first ascending; the next press on the same button turns the direction. The sorted `th` has `aria-sort` (`ascending` or `descending`), the others have none. Names sort without regard to capitals. Equal rows stand as in `members`, in both directions.

**Choosing**

- `Village` shows one village or all. Who is chosen stays chosen, also when not shown or when rows move.
- Two members have the same name, so each checkbox is named like `Sunita Patil, Wadi`.
- `Choose all shown` looks at the shown, unpaid rows only. All chosen: checked. Some: neither checked nor empty, the browser's `:indeterminate`. None: unchecked. If all are chosen, a press lets them go; else it chooses all of them.
- `#sum` counts everyone chosen, shown or not: `No one chosen`, `1 member chosen, ₹8,775`, `2 members chosen, ₹60,060`.

**`Pay chosen`** pays everyone chosen, and nobody is chosen then. A paid row says `Paid` and has the class `paid`; its checkbox is `disabled`. If all shown rows are paid, `Choose all shown` is `disabled` and unchecked. With no one chosen, `Pay chosen` has `aria-disabled="true"` and does nothing; it is never `disabled`, so it keeps the focus.

Submit does not pass with a type error.

**Example.** Choose Ramesh Jadhav, show Wadi and press `Choose all shown`: `4 members chosen, ₹95,610`. Show all villages: 4 of 8 are checked, and the top box is indeterminate.
