**Finish `app/page.tsx` so that it reads `lib/register.txt` and shows the winter treks written in it.** The office changes the file by hand.

How the file is written:

- A trek is one line with three parts: its name, the days, and the seats left, with `|` between them.
- There may be spaces around each part. They do not count.
- Empty lines mean nothing.
- A line that starts with `#` is a note of the office, not a trek.

What the page shows:

- The line `5 treks in the register`, with the number of treks in the file.
- One `<li>` for each trek, in the file's order, like `Chandni Pass: 3 days, 6 seats`.
- A trek with `0` seats ends with `full`: `Barfila Lake: 4 days, full`.

The treks must already be in the HTML that the server sends. The notes are for the office alone, so no word of them may reach the browser, not even in the page's source.
