## The idea

The address stays the same and a header says the version. The program inside knows only the **newest** form. For an older app the finished answer is taken back, one small step for each version, until it looks as it did then.

## Step by step

**1. A step for each change.** Every version knows how to make the one before it:

```js
back: ({ trips, ...rest }) => ({ ...rest, times: trips.map((trip) => trip.leaves) }),
```

For `2025-04-01` two steps run one after the other, for `2025-10-01` one, for the newest none. The next version will need one new step. Nobody has to touch the old ones.

**2. Make new, do not change.** `getTimetable` hands out the object that lives in memory, the same one for everybody. A step that writes into it changes the answer of the next caller. `map` and `{ ...rest }` build new ones.

**3. No header means the oldest.** The first apps were written before there were versions. They cannot send a header now, and they expect the first form. If no header meant the newest, each new version would break them.

**4. Only dates that exist.** `2025-12-01` looks sensible, but nobody ever tested an app against it. An error with the list helps the developer on the same day.

**5. `Vary`.** A cache on the way remembers answers by address, and here one address has three answers. `Vary: Api-Version` tells it to look at this header too. It goes in first, before anything can answer, so errors have it as well.

At work, Stripe and GitHub give versions of their APIs as dates in a header like this.

## Common mistakes

- **Changing the timetable in place.** The first request is right. After it, the newest apps get the old names, until a restart.
- **`date <= asked`.** The caller gets some version, with no word that it is not the one asked for.
- **`Vary` only beside the good answer.** A cache may keep the `404` made for one app and hand it to another, with the wrong `Api-Version`.

## The whole solution

[[code-tabs]]
