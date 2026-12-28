Every visitor of the handloom fair's site gets a lucky thread, such as `NGP-482913`. At the fair they look for it on the big loom. The page has two faults. The number that comes with the page is not the one that people see a moment later: the browser reports an error and changes it. And a buyer read `1:00 pm` for a show that starts at half past six.

**Repair the page.** You may change `app/page.tsx` and `components/lucky-ticket.tsx`.

- The thread is already in the HTML that the server sends. It stays the same when the page wakes in the browser, and nothing throws an error.
- Every visit gets a thread of its own, drawn by `drawThread()`. Two visitors must not get the same page.
- `Draw again` puts a new thread in its place, without loading the page. The line under it counts: `Draws: 1` at first, then `Draws: 2`, and so on.
- The times of the shows are those of India, wherever the server or the buyer may be. Their form stays as it is.
- Do not use `suppressHydrationWarning`: it hides the report, not the fault.

**Example.** `Evening weaving` starts at `2027-01-15T18:30:00+05:30`, so everybody reads `Friday, 15 January at 6:30 pm`.
