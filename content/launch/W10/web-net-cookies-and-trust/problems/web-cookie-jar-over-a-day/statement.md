A hostel mess has a website, `mess.example`. It leaves small notes in the student's browser, called **cookies**: one for today's token, one for the chosen menu. The browser keeps them in a jar. The site sends a cookie as one line of text:

`token=A7; Max-Age=3600; Path=/lunch`

**How to read the line.** Cut it at every `;`. Spaces around a piece, a name or a value do not count.

- The first piece is `name=value`. The name ends at the **first** `=`; everything behind it is the value.
- Every other piece is an attribute, cut at its first `=` too. Capital and small letters are the same in attribute names. Three of them matter here: `Max-Age`, `Expires` and `Path`. Ignore all others, such as `Secure`.
- `Max-Age` is good if it is a whole number: digits, maybe with one `-` in front. `Expires` is good if it has digits only. Treat one that is not good as if it were not written.
- If an attribute comes more than once, the last one counts (for `Max-Age` and `Expires`: the last good one).

**How long a cookie lives.** Times are whole seconds since midnight.

- With a `Max-Age` of `m`, it ends `m` seconds from now. `Expires` is then ignored.
- With only `Expires`, it ends at that time. (Real sites write a date there. We write seconds to keep it small.)
- With neither, it is a **session cookie**: it stays until the browser is closed.

A cookie is gone from the very second it ends.

**What `set` does.** `Path` must start with `/`; if the last one does not, or there is none, the path is `/`. Two cookies are the same cookie if their name **and** path are equal, with case.

- If the end is now or earlier, the line only removes that cookie, if the jar holds it.
- If the jar holds that cookie, the new value and end replace the old ones, and it keeps its place in the row.
- Otherwise the new cookie goes to the end of the row.

**Write the class `CookieJar`** with three methods. `set(now, line)` reads one line. `close(now)` closes the browser and removes all session cookies. `show(now)` returns an array of texts like `token=A7 (/lunch)`, one for each cookie in the jar, in the order of the row.

The program around the class reads the events, calls the methods and prints.
