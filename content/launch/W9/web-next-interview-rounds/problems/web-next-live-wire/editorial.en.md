## Begin on paper

This task looks like a list with a button. The hard part is time: three things can happen in any order, a press, an answer, a new report. A strong candidate draws the wire as a long strip and says: "My page holds one piece of it, without a gap. It grows at its two ends, and nowhere else."

Then write down what must be remembered, and what follows from it.

| Remembered | Read from it |
|---|---|
| the reports on the page | the newest id, the oldest id |
| whether there are older ones | the end |
| the older load: idle, loading, failed | which button, the alert |
| the bell's count, and from which report it was counted | how many wait |

One word for the load, not three booleans: `loading` and `failed` can then never both be true.

## Below: go on from a report, not from a number

`skip=5` means "the sixth from the top", and the top moves. After two new reports, the sixth is one that the reader has already. Hiding doubles by their id saves the look, but after six new reports a press brings five known ones, and nothing seems to happen. `before=` the last report on the page is right whatever comes on top. This is called a cursor.

## The three quick questions

**What if I press twice?** The second press leaves while a load runs. React has drawn the first press before the second arrives, so the state is enough here.

**What if it fails?** `fetch` does not throw at 503. Look at `ok`, or an error page is taken for an empty answer, and the reader is told that this was all. Change the list only when the answer is good; then Try again needs no code of its own.

**What if something else happens meanwhile?** The function that waits still sees the list as it was at the press. `setReports([...reports, ...items])` puts that old list back, and the new reports shown in between are gone. Give React a function: it gets the list as it is now.

## Above: count, then ask

Moving the list under someone's eyes is rude, so new reports are only announced. The status element must be there before its text changes, or many screen readers say nothing. One answer holds five reports; after a busy minute ask on until `more` is false, or a gap opens that nobody sees. And a count goes with the report it was counted from: after the new ones are shown, the old count must not appear again.

`readWire()` in the page gives the first five in the HTML. But without `dynamic = "force-dynamic"` (or `await connection()`) this page is drawn at build time, and every reader starts with the reports of that morning.

[[code-tabs]]

## What comes next

Say what you would test: hold a load, show new reports, let the load go. That order finds more than any other. Then talk about what the brief leaves out: a report that is corrected or taken back, focus when the last button goes away, a very long list, and Back from another page. For that last one, the list would have to live above the page or in the address. Many teams take a library for this, such as TanStack Query with its infinite queries, and send new lines over server-sent events instead of asking again and again.
