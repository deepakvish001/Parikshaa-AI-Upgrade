## What makes two requests the same

Not their words. A hospital may well ask for 4 bags twice in a day. Two sendings are the same when they come from **one filled form**. So the form gets a key when it is opened, and every sending of it carries that key: the double click, the repeat of a phone, the reload. Payment services work the same way, with a header often named `idempotency-key`.

## The key is born with the page

`crypto.randomUUID()` in a page looks right, and on a developer's machine it is, because there every visit draws the page. In the built site a page with nothing dynamic in it is drawn **once**. All hospitals then share one key, and the second one is shown the request of the first. `export const dynamic = "force-dynamic"` has the page drawn for each visit; `await connection()` in the page says the same.

## Let one place decide

"Look for the key, then write" has a gap between the two. Five requests at one moment all look, all find nothing, and all write. Only the store can decide who was first, as a unique index does in a database. So we write at once. If `SameKeyError` comes back, someone was faster, and we give their request. Any other error is thrown on: a full disk is not a repeat.

## The action

`redirect` throws, so it stands outside every `try`. Here `requestBags` has its own `try`, and the action has none.

[[code-tabs]]

## And the disabled button?

It is still good to have, since it tells people that something is going on. But it lives in one browser, and the key holds everywhere.
