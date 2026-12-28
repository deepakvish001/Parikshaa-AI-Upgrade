At night the dam's level goes to two recorders at once, a quick disk and an old paper roll. The feed is quicker than both. **Write `record(feed, recorders)` in `record.js`.** `feed` is a Readable that gives one reading at a time, `recorders` is a list of Writables (`recorder.js`, given).

**Every reading goes to every recorder**, in the feed's order. A recorder has room for **4** waiting readings. Once one of them is full, no recorder gets a new reading until **all** full ones have room again. Do this by hand, without `pipe` or `pipeline`.

**The end.** The promise of `record` is fulfilled when the feed is over and every recorder has finished its work.

**Something breaks.** A recorder or the feed can fail at any moment, also while the feed is silent or the recorders finish. Then, without waiting for anything else,

- the promise is rejected with that first error itself;
- the feed and all recorders are closed (destroyed).

A night may have no readings at all.

**Example.** `node main.js night.json` has 20 readings and prints

```
record(): done
disk: 20 of 20 readings, finished, never more than 4 waiting
paper: 20 of 20 readings, finished, never more than 4 waiting
```

If `record` does not settle, `main.js` prints `record(): gives no answer` after a second.
