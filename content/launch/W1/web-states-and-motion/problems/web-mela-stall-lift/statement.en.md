A stall on the mela's page should come forward a little when somebody is interested in it, and the page must not jump. **Write `lift.css`**; the HTML and the look at rest are given. Each `.stall` holds a link `.see`, "See the stall". The four names above the stalls are ready: pressing one puts the focus on that stall's link.

**At rest** a stall stands in its place, and its `.see` link cannot be seen: `opacity: 0`.

**While the mouse is over a stall, or the link inside it has the focus:**

- that stall stands `8px` higher, moved by `transform`;
- its `.see` link is seen, with `opacity: 1`;
- the other stalls stay as they are.

**The change is soft**, on the way up and on the way back:

- the stall's `transform` and the link's `opacity` each take `0.3s`, with no delay;
- nothing but `transform` and `opacity` is in a transition.

**Nothing else moves.** The row of stalls keeps its height, and the text below stays where it is. The link takes its room also while it is not seen, and Tab still reaches all four links.

**Example.** Press the name "Hina's bangles": that stall rises by `8px` and its link appears. Press Tab: it sinks back, and "Clay and kiln" rises.
