Meera Nair writes each fee of Sarayu hostel into a register, `office/fees.json`. One evening the power went, and half the register with it. **Change `addFee(fee)` in `register.js`** so that this cannot happen. With power nothing changes:

```
node fees.js c03 1800
Saved: c03 ₹1800
Payments: 3, together ₹10800
In the folder: fees.json
```

**The disk.** The read-only `disk.js` is your only way to the folder `office`. It takes names, not paths. When a call returns, it is done:

| Call | What a power cut in this step leaves |
|---|---|
| `write(name, text)` | the first half of the text, in place of all that was there |
| `rename(from, to)` | everything as it was; done, it puts `from` in the place of `to` at once |
| `remove(name)` | everything as it was |

`read(name)` and `names()` change nothing and are no steps.

**To try it:** `node fees.js c03 1800 cut 2` loses the power in the second step, with `Power cut` on standard error and exit code 1. A run with fewer steps ends well.

**The rules**

- **Whichever step is cut**, `fees.json` is there, whole, with all payments from before the run.
- In a run cut in step 1 or 2, the new payment does not count. Meera Nair enters it again.
- The next run works, whatever the cut left behind. After it only `fees.json` is in the folder.
