## What I saw first

I let the slow office send its register, and it told me this:

```
POST /ops/send {"guests": 200}   →   {"gaveUpAfter": 1}
```

The first forty guests were sent, and in `registers/` nothing changed. So where were they? Not lost, not refused. They were **in memory**, waiting for the others.

## Where the memory goes

```js
registers.post("/:month", rightSize, express.text({ limit: LARGEST }), async (req, res) => {
  await save(month, req.body);
```

`req.body` is comfortable: the route begins when everything is there. That is also the trouble. Until then `express.text` holds the whole text. One register of 40 MB is no drama. Twenty offices on the 1st, all on slow lines, are twenty whole registers in memory at the same time.

## And the screens that stand still

For the second report I looked at `/ops` before and after "Seen twice" for October. Nine guests, and `looks` went up by almost two hundred. `seenTwice` goes through all guests, and for **each** of them it filters all guests again. Nine times nine is nothing. Ten thousand times ten thousand is a hundred million comparisons, and Node does them in one go. Nobody else gets an answer until they are done.

## The repair

A request is itself a stream of pieces. `save` takes the pieces and writes each one as it comes:

```js
for await (const piece of pieces) await file.writeFile(piece);
await file.close();
await rename(draft, pathOf(month));
```

The draft was a good idea already, and now it is a must: if the line breaks, `for await` throws, the draft goes, and the old register was never touched.

The guests are counted while they pass. Here lies the trap: a piece ends where the network likes, in the middle of a line, or in the middle of the `ë` in Zoë, which has two bytes. So the bytes go to the disk just as they are, and the counter keeps what is not finished:

```js
const lines = (unfinished + text).split("\n");
unfinished = lines.pop();
```

`TextDecoder` with `{ stream: true }` does the same for half a letter.

For the list, one walk is enough. Each guest goes into a `Map`, under a key of digits and tidied name. A `Map` remembers the order in which its keys came, so the list stays as it was.

## Why the quick repairs are not enough

- **`piece.toString()` for each piece.** It works in every test with whole lines. Cut in the middle, two halves of a letter become `��`, and one line is counted as two.
- **Writing straight into `2026-11.txt`.** The old register is gone at the first piece. If the new one breaks off, the police get half a month.
- **A pause between two guests** (`setImmediate`). The other screens move again, but the hundred million comparisons are still there, and the answer comes even later.
- **A `Map` with the name as written.** Fast, and `MARY  KURIAN` has become a new guest.

## How to see it sooner

For every upload ask: how much of it is in memory before my first line runs? And for every loop ask: what stands inside it, and does *that* walk through the same list? With test data of nine guests both faults are invisible. A counter shows them at once.

## The whole solution

[[code-tabs]]
