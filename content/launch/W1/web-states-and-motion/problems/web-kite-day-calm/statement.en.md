Big movement on a page makes some people dizzy. Phones and laptops have a setting for that, "reduce motion", and a page can ask for it. The kite festival's page does not yet. All its movement is in `base.css`, which is given. **Write `calm.css`** for visitors who asked for less motion.

**For them:**

- the kite `.kite`, its tail `.kite::after` and the button `.book` stand still, where they are at rest: no `transform` is left on them;
- the notice `#notice` is in its place at once, fully seen: `opacity: 1`, not pulled in. The same goes for each new notice after "Next notice";
- under the mouse the button still changes its colour, but no longer hops up: `translate` is `none`.

Nothing is taken away: kite, button and notice are all there.

**For everybody else** all moves as before.

**Trying it out.** The two radio buttons at the bottom belong to this exercise only. The read-only `try-motion.js` changes every `@media` rule that asks about `prefers-reduced-motion`, as if the visitor had that setting. So your rule must ask that question; the checks use the radio buttons too.

**Example.** Choose "asked for less motion": the kite hangs straight, its tail too, and `Wind today: 14 km/h from the west` stays readable. Choose "asked for nothing": the kite drifts again.
