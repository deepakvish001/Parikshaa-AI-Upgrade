The office printer serves the whole hostel and is often busy. Tenzin wants the program to ring it again by itself. **Write `tryAgain` in `retry.js`.** The other files are ready.

```
node print.js notice.txt
```

```
Ring 1: busy, 2 jobs waiting
Ring 2: printing
notice.txt: 4 sheets
```

`print.js` calls `tryAgain(job)`. `job` is a function: each call rings the printer once and gives a promise for the number of sheets. When the printer refuses, that promise fails with an error that has a `code`.

**The rules of `tryAgain`**

- When a try works, give back what `job` gave.
- When the error's `code` is `"BUSY"`, pause for 50 ms and try again, **3 tries at most**. A printer that is rung without the pause logs `called too soon`.
- When the third try is busy too, the error of that **last** try goes on to the caller at once, with no pause after it. `print.js` shows it and ends with exit code 1.
- An error with any other `code`, such as no paper, goes on to the caller at once, whichever try it was.
- `tryAgain` prints nothing.

**For the pause**, Node has a `setTimeout` that gives a promise. It needs only the time:

```js
import { setTimeout } from "node:timers/promises";

await setTimeout(50);
```

When a promise fails, `await` throws its error, so `try` and `catch` work around it as around any other code.
