**Write `script.js`** so that only one day is open at a time, except pinned days. HTML and CSS are fixed.

Each `.day` has a `.toggle` button with the day's name, a `.dishes` part, and a `.pin` button inside that part. `Monday` is open in the HTML; start from there.

**The day button**

- On a **closed** day: it opens. Every other open day closes, but a **pinned** day stays.
- On an **open** day: only that day closes, also when pinned. Closing removes the pin, so it is not pinned when reopened.

**`Pin`**

- It pins the day; the next click unpins.
- Nothing opens or closes then. An unpinned day closes when another is opened next, like any other.

**What the page says**

| | Yes | No |
|---|---|---|
| Is the day open? `aria-expanded` on `.toggle` | `"true"` | `"false"`, and `.dishes` has `hidden` |
| Is it pinned? `aria-pressed` on `.pin` | `"true"` | `"false"` |

Several days may be pinned, and all works again and again.

**Example.** Pin Monday, open Tuesday: both open. Open Friday: Tuesday closes, Monday and Friday are open.
