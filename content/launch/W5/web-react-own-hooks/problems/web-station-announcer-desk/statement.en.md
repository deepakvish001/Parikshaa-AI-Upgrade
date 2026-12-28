A small station has one loudspeaker, so its announcements wait in a queue. Now the hook `useQueue` does nothing. **Write `useQueue` in `use-queue.ts`.** The other files are fixed.

`const { playing, waiting, add, playNext, clear } = useQueue()`

- `playing` is the text on the loudspeaker, at first `null`. `waiting` is the list of texts that wait, at first empty.
- `add(text)` puts a text at the end of `waiting`.
- `playNext()` takes the first text out of `waiting` and makes it `playing`. When nothing waits, it does nothing: `playing` stays.
- `clear()` empties `waiting`. `playing` stays.

**The three functions are the same ones from the first draw to the last, and they always work on the newest queue.** Several calls in one click all count.

The desk joins the line from the control room in an effect with the list `[add, playNext, clear]`. A new function makes it join again, and the panel counts: `Joined 1 time`, and so it must stay. Its buttons call the functions the line was given.

Submit does not pass with a type error.

**Example.** Write `Tea stall is open` and press Add, then press Send one: two announcements wait, the second is `Katni local, platform 1`. Press Play next: `Tea stall is open` is on the loudspeaker. The panel says `Joined 1 time`.
