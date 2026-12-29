**Repair the page**; you may change `app/page.tsx` and `components/lucky-ticket.tsx`. Each visitor gets a lucky thread, such as `NGP-482913`. There are two faults. The number that comes with the page changes a moment later, and the browser reports an error. And a buyer read `1:00 pm` for a show that starts at half past six.

- The thread is already in the HTML that the server sends. It stays the same when the page wakes in the browser, and nothing throws an error.
- Every visit gets a thread of its own, drawn by `drawThread()`. Two visitors must not get the same page.
- `Draw again` puts a new thread in its place, without loading the page. The line under it counts: `Draws: 1` at first, then `Draws: 2`, and so on.
- The times of the shows are those of India, wherever the server or the buyer may be. Their form stays as it is.
- Do not use `suppressHydrationWarning`: it hides the report, not the fault.

**Example.** `Evening weaving` starts at `2027-01-15T18:30:00+05:30`, so everybody reads `Friday, 15 January at 6:30 pm`.
