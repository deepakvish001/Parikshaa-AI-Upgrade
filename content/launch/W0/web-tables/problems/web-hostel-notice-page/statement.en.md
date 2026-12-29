**In `index.html`, give each block the element that fits what it says.** Now two blocks are tables only for looks, and the real table is typed as a list. The styles are ready.

Ask about each block:

1. Do you need **two** words to find a fact, like a day and a part of the day? Then it is a `<table>`.
2. If not, would another order go wrong? Then it is an `<ol>`. If any order is fine, a `<ul>`.

Rules:

- At the end the page has one `<table>`, one `<ol>` and one `<ul>`, each in the `<section>` where its block is now (`ready`, `steps`, `water`). The headings stay.
- In a list, each thing or step is one `<li>` with the same words. Type no dash and no number.
- The table has the `<caption>` `Hours with water`. Its first row is `Day`, `Morning`, `Afternoon`, `Evening`, all `<th>` with `scope="col"`.
- Then one row per day, in the notice's order. The day is a `<th>` with `scope="row"`.
- The nine other cells are `<td>`. They hold only the hours, or `No water`.

Example: Thursday's row reads `Thursday`, `6 to 8`, `1 to 2`, `7 to 9`.
