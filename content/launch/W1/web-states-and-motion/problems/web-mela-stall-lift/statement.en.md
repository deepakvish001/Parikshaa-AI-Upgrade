**Write `lift.css`** so that a stall rises a little when somebody is interested in it, without the page jumping. The HTML and resting look are given. Each `.stall` holds a link `.see`, "See the stall". The four names above the stalls are ready: pressing one puts focus on that stall's link.

**At rest** a stall stands in its place, and its `.see` link is not seen: `opacity: 0`.

**While the mouse is over a stall, or its link has focus:**

- that stall stands `8px` higher, moved by `transform`;
- its `.see` link is seen, with `opacity: 1`;
- the others stay.

**The change is soft**, up and back:

- the stall's `transform` and the link's `opacity` each take `0.3s`, with no delay;
- nothing but `transform` and `opacity` is in a transition.

**Nothing else moves.** The row keeps its height, and the text below stays. The link takes its room also while not seen, and Tab still reaches all four links.

**Example.** Press "Hina's bangles": that stall rises `8px` and its link appears. Press Tab: it sinks back, and "Clay and kiln" rises.
