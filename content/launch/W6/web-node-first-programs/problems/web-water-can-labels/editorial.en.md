## The idea

An error message looks like noise, but it is the shortest way to the fault. It answers two questions: **what** happened, in the line with the error's name, and **where**, in the lines under it. Read those before you read any code.

## Follow the trace

**1. The first run.** Node says `document is not defined`. The top line of the trace already names a file of ours:

```
ReferenceError: document is not defined
    at heading (file:///home/office/heading.js:3:3)
    at file:///home/office/labels.js:5:13
```

Line 3 of `heading.js` puts the text in the browser's tab. A program has no tab, so the line has no work left. Take it out. (Lines with `node:internal` further down are Node's own; pass over them.) The function still returns its text, and that is all `labels.js` needs.

**2. The second run.** The heading is there now, so we have come further. The new error is a `TypeError`: the program tried to read `split` of `null`. The trace names `cards.js`, line 3, then `Array.map`, which called our function for each room. The line is the same for every room, so the difference must be in the data. In `rooms.js`, room D-3 has no student.

**3. Mend what the rule says.** The rule speaks of two cases, `null` and no field at all. One question covers both:

```js
const who = room.student ? room.student.split(" ")[0] : "Empty room";
```

## Common mistakes

- **Believing the message more than the rule.** It spoke of `null`, because that room came first. A room without the field gives `undefined`, and `=== null` misses it.
- **Only making the crash go away.** With `room.student?.split(" ")[0]` the program runs, and prints `undefined` on a label. Quiet and wrong is worse than loud and wrong.
- **Dropping the rooms that cause trouble.** The can still stands there and needs its label.

At work most errors reach you just like this, as a trace in a log, from code you did not write. The habit is the same: the error's name, the first file of your own, then the data.

## The whole solution

[[code-tabs]]
