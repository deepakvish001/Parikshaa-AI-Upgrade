## The idea

`write()` never refuses. It takes the reading, puts it into the stream's memory, and answers with a hint: `true`, there is room, or `false`, **please wait**. Whoever does not listen fills the memory with everything the slow side has not done yet. When the stream has worked off what was waiting, it says `drain`.

With one recorder, `pipeline` does all this for you. Here one feed has two, so you do it by hand, and then the failures are yours too.

## Step by step

**1. Write to all, collect the full ones.**

```js
const full = recorders.filter((recorder) => !recorder.write(reading));
```

**2. Wait for all of them together.** Start listening to every `drain` in the same moment, with `Promise.all`. If nobody is full, there is nothing to wait for.

**3. The end has two steps.** `end()` only says that nothing more comes. `finish` says that all is written.

**4. One promise for failure.** A broken recorder sends no `drain` and no `finish`, only `error`. So listen to every recorder from the start, and let each wait be a race against that promise.

**5. A silent feed.** `for await` may wait for hours for the next reading. Destroying the feed ends that wait.

**6. Close everything** in `catch`, then throw the same error.

## Common mistakes

- **Waiting for one `drain` after the other.** While you wait for the paper, the disk says `drain`, and nobody hears it. Then you wait for ever.
- **Going on after the first `drain`.** The slower one fills up.
- **Waiting for `drain` after `true`.** It may never come.
- **No listener for `error`.** The program ends.

## The whole solution

[[code-tabs]]
