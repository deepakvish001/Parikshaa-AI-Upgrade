On sports day the relay result is announced from the back: third, second, and then the winner. The page has a button and three lanes with a bar each: `.third`, `.second` and `.first`, all with the class `.bar`. The button is ready: it puts the class `shown` on `#podium`, and at the next press ("Hide the result") takes it off. **Write `rise.css`** so that the bars come up one after the other.

- **Without `shown`** no bar is seen.
- **With `shown`** each bar rises once from below into its place, by `transform` and `opacity`, in `0.6s`.
- There is **one** movement, `@keyframes rise`, for all three. Only the delays differ:

| Bar | Starts after |
|---|---|
| `.third` | `0s` |
| `.second` | `1.5s` |
| `.first` | `3s` |

- Until its turn a bar is not seen, not even for a moment.
- After its turn it stays: fully seen, in its place, in full height.
- After "Hide the result" no bar is seen, and "Show the result" starts from the third place again.

**Example.** Press "Show the result": Banyan House comes up at once, Peepal House after 1.5 seconds, Neem House after 3 seconds. A little later all three stand there, and stay.
