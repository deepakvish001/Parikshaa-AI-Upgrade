## What we saw

No red line anywhere, no error in the log. Every status is `200`. The app is sure that all is well, and the data is wrong. So the status does not help, and we read the bodies.

## What to ask next

First Meenal's save. Is the page wrong, or the server? The network panel shows what went out and what came back:

```
PATCH /api/players/10  {"remark":"b Kulkarni","runs":0}
200  {"id":10,"name":"Rohan Pawar","score":"Yet to bat","remark":"b Kulkarni"}
```

The page sent `0`. The answer has already lost it, so the fault is in the server. With `4` in place of `0` the same way works. Whenever one value works and another does not, ask what is special about the second. `0` and the empty text `""` have one thing in common: JavaScript takes both for "no" in a test.

Now follow the `0`. The route lets it through. `change` in `data/innings.js` says `runs || batter.runs`: a 0 is "no", so the old value stays. Then `toRow` in `lib/row.js` asks `batter.runs ? … : "Yet to bat"`, and falls into the same hole once more. Two places for one report. If you repair one, the page looks the same as before.

Then Vikas. He gave the best clue himself: "for everyone, until we restart". What lasts until a restart lives in memory. `/api/top` only reads, so what does it change? `bestThree` calls `batters.sort(…)`, and `sort` does not make a new list. It moves the elements of the one it is given, and that is the only list we have.

## The repair

Ask the exact question. `??` steps in only for `undefined` and `null`:

```js
batter.runs = runs ?? batter.runs;
batter.remark = remark ?? batter.remark;
```

In the row, `null` alone means yet to bat: `batter.runs === null`. For the top list, `filter` first. It gives a new list, and that one may be sorted. `[...batters].sort(…)` or `batters.toSorted(…)` do the same.

## Repairs that only look right

- **Only the line that is shown.** `"0"` could now be shown, but the 0 never gets into the list.
- **Taking both fields as they come**, `batter.runs = runs`. The 0 is saved. But the next remark is sent without runs, and wipes the score.
- **Repairing the runs and not the remark.** Same fault, next line. Once you know the kind, search for its brothers.
- **Sorting a copy upwards and then `reverse()`.** The highest is first, but two batters with 25 each now stand the wrong way round.

## How to see it sooner

Try every field with its smallest value: `0`, empty text, an empty list. Read `||` and `x ? … : …` near data and say aloud what happens to 0. And call every address that reads twice, with another one in between: a `GET` must leave things as they were.

[[code-tabs]]
