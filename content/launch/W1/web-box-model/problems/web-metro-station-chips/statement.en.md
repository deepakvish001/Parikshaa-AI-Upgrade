**Repair the three rules in `style.css`** with one more line each. The sizes are written, but the browser does not use them.

`display` says how a box behaves:

| Value | Place | Size |
|---|---|---|
| `inline` | in the line, like a word | `width` and `height` do nothing; padding above and below takes no room |
| `block` | a row of its own, as wide as its parent | everything counts |
| `inline-block` | in the line, like a word | everything counts |

An `a` and a `span` are `inline` until you say otherwise.

- **`.chip`** (a station): side by side, and on to the next line when full. At least `44px` high, and its padding never lies over other lines.
- **`.exit`** (a gate): the whole row is the link, from left edge to right, at least `44px` high.
- **`.platform`**: a box of exactly `44px` by `44px`, still inside its sentence, also for number 12.
- The links in the help text stay.

**Show the Airport line** adds more of each. Nothing scrolls sideways at 320px.
