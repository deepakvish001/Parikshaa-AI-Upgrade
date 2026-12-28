Tilak Lane Carrom Club keeps its evening on this page. It nearly works, but the club has four complaints. **Repair `club-table.tsx`, and `board-row.tsx` if needed, until all four are gone and the rest is as before.** The other files are fixed. Keep every text, label, class and id.

**What the club says**

1. "I wrote a note. Another board was taken away, and my note stood at the wrong pair."
2. "The keys `+` and `-` go to the wrong board and forget points. The buttons are fine."
3. "After Most points first, As entered does not bring our order back."
4. "The club office says our page never stops asking."

**How it must be**

- A note always stays with its pair.
- Each press of `+` or `-` gives the chosen board one point more or less, never below 0. In a note field these keys change no points.
- Most points first follows the points as they change. Equal boards stand as entered.
- Take away puts the focus on the heading Boards tonight. If the chosen board goes, none is chosen, and the keys do nothing.
- The office is asked once at opening and once for each change of the day. The fee shown is always for the day chosen.

Submit does not pass with a type error.

**Example.** Choose Imran and Lata, who have 7, and press `+` three times: they have 10, Farida and Joy still 12. The last line says `Asked the club office: 1 time`.
