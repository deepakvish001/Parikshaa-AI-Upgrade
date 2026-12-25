A mela gate has `n` bulbs in a row, numbered `1` to `n`. Every bulb shows one of `c` colours, written as `0, 1, ..., c-1`. Colour `0` is white.

Below the gate there are `n` buttons. Pressing button `k` once moves **every bulb whose number is a multiple of `k`** to the next colour: `0` becomes `1`, `1` becomes `2`, and `c-1` becomes `0` again. A button can be pressed any number of times, in any order.

**Find the smallest total number of presses that makes every bulb white.** It can always be done.

Write the function `minPresses(n, c, colour)` (in Python and C: `min_presses`) that returns this number.
