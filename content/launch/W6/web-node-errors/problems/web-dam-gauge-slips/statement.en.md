Every hour the keeper of the Rohni dam writes the water's level on a slip. Some slips come back wet, half written or empty. `main.js` is given: it reads a file of slips, notes the right levels, prints why a slip was refused, and goes on to the next one.

**Finish `readLevel(slip)` in `gauge.js`.** It gets one slip as a text, with no spaces at its ends.

- **A right slip** is a number, one space and `m`: `412.6 m` or `415 m`. The number may have a decimal point and is from `0` to `450`, both included. Return it as a number.
- **Any other slip is refused.** Nothing is returned; the function throws, and `main.js` must find one of these texts in the caught error's `message`:

| The slip | `message` |
|---|---|
| is empty | `empty slip` |
| is not written like a right slip: `fog`, `412,6 m`, `398 ft`, `405`, `-2 m` | `not a level: fog` |
| is above 450 | `above the dam: 512 m` |

After the colon comes the slip as it was written.

`node main.js monday.txt` prints:

```
noted: 412.6 m
refused: not a level: fog
noted: 415 m
refused: empty slip
refused: above the dam: 512 m
noted: 409.5 m
highest: 415 m
```
