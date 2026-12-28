In a small guest house, people forget the geyser and the bill climbs. The owner wants one that goes off by itself. **Write `script.js`** so that the two buttons of the trial panel work.

The function `show(isOn)` is given: `show(true)` writes `On` in `#state` and lights the picture, `show(false)` writes `Off`.

- **Switch on** (`#on`): the geyser is `On` at once, and goes `Off` by itself **10 seconds** later.
- **Switch on while it is already on:** it stays `On`, and the 10 seconds are counted again from this press. So it always goes off 10 seconds after the **last** press of this button.
- **Off now** (`#off`): the geyser is `Off` at once, and that turn is over. If it is switched on again right away, the new turn gets its full 10 seconds. Nothing left from an earlier turn may cut it short.
- After it has gone off, in either way, it can be switched on again, as often as people like. **Off now** on a geyser that is off changes nothing.

The button **4 seconds later** (`time.js`, read-only) moves the page's clock on.

**Example.** Someone presses **Switch on**, and presses it again 8 seconds later. At 10 seconds the geyser is still `On`. At 18 seconds it goes `Off`.
